import { render } from 'preact';
import { App } from '../panel/App';
import css from '../panel/panel.css';
import darkPageCss from './dark.css';
import galleryAppearanceCss from './gallery-appearance.css';
import { configureGalleryPreview } from './gallery-preview';
import { configureSearchSuggestions } from './search-suggest';
import { previewParentWorkerId } from './preview-frame';
import { watchTheme, type ThemeWatcher } from '../shared/theme';
import {
  applyFilter,
  applyHighlight,
  checkCardLayout,
  setRefilterListener,
  clearHighlight,
  collectPageTags,
  injectPageCss,
  installTagPicker,
  removePageCss,
} from './filter';
import { applyEnhance, applyDetailPages, resetEnhance, resetPages, setCharsRefresh } from './enhance';
import { applyTranslations, restoreTranslations, setTagRefreshListener, tagKindOf, tagLabelOf, tagPathOf } from './translate';
import { setSearchIds, setSeamless } from './seamless';
import { hookReadOnline, primeReaderHook, setGalleryGetter } from './reader';
import { warmGallery } from './preload';
import { cleanAds, markAdblockState } from './ads';
import { loadSettings, normalizeSettings, saveSettings } from '../shared/settings';
import {
  CHANNEL,
  DEFAULT_SETTINGS,
  type DownloadProgress,
  type GalleryData,
  type PageStats,
  type PageTag,
  type Settings,
} from '../shared/types';

const PREVIEW_PARENT_WORKER_ID = previewParentWorkerId();
const SIDEBAR_ID = 'hitomi-enhancer-sidebar';
const BTN_ID = 'hitomi-enh-btn';
const PAGE_STYLE_ID = 'hitomi-enhancer-page-css';
const DESKTOP_MIN = 1460; // 站点内容固定 1060px，加上侧栏 360 与左右留白，低于此宽度会挤压布局
const SIDEBAR_WIDTH = 360;
// 顶栏收拢阈值：站点把 .navbar 写死 1060px，但 logo(≈114) + nav(≈470，含本扩展的「增强」项) + 搜索区(≈320) 需要 ~904px 才排得下。
// 窄于这个宽度站点不会收拢（它自己的断点是 768px），结果 nav 与搜索区互相挤压、页面还会出横向滚动条 —— 这里自己补一个断点。
const NAV_COMPACT_MAX = 960;

let settings: Settings = structuredClone(DEFAULT_SETTINGS);
let gallery: GalleryData | null = null;
let progress: DownloadProgress | null = null;
let progressRevision = 0;
let stats: PageStats = { total: 0, visible: 0, types: {}, languages: {} };
let lastAllHidden = false;

let sidebarEl: HTMLElement | null = null;
let mountEl: HTMLElement | null = null;
let drawerOpen = false;
let anchorPos = { top: 0, left: 0 };
let cachedWindowId: number | null = null;
/** 面板「页面标签栏」的数据源：每轮 runAll 从 DOM 重算，面板只读 */
let pageTags: PageTag[] = [];

interface PreviewContext {
  gallery: GalleryData | null;
  stats: PageStats;
  pageTags: PageTag[];
}
let previewFrame: HTMLIFrameElement | null = null;
let previewContext: PreviewContext | null = null;
let previewViewRevision = 0;
let previewPublishPending = false;

/** The original page keeps the single panel; the preview reports its own active page data. */
function publishPreviewContext(): void {
  if (!PREVIEW_PARENT_WORKER_ID || previewPublishPending) return;
  previewPublishPending = true;
  queueMicrotask(() => {
    previewPublishPending = false;
    if (!previewParentWorkerId()) return; // The iframe may already have been removed.
    window.parent.postMessage({
      channel: CHANNEL,
      type: 'hitomi-enhancer:preview-context',
      context: { gallery, stats, pageTags },
    }, location.origin);
  });
}

function requestPreviewAction(type: 'hitomi-enhancer:preview-query' | 'hitomi-enhancer:preview-download'): void {
  previewFrame?.contentWindow?.postMessage({ channel: CHANNEL, type }, location.origin);
}

function setActivePreviewFrame(frame: HTMLIFrameElement | null, reloaded = false): void {
  if (frame !== previewFrame || reloaded) {
    previewFrame = frame;
    previewContext = null; // Never show a previous gallery while this frame loads or fails.
    previewViewRevision++;
    paint();
  }
  if (frame && reloaded) requestPreviewAction('hitomi-enhancer:preview-query');
}
/** 顶栏导航项（languages / tags / artists / series / characters…）。收拢态（< NAV_COMPACT_MAX）站点把整个 nav 藏进 ☰ 下拉。 */
let siteNav: { label: string; href: string }[] = [];
const galleryWaiters: ((g: GalleryData) => void)[] = [];

function refreshPageTagLabels(): void {
  if (!settings.enabled) return;
  pageTags = pageTags.map((t) => ({ ...t, label: tagLabelOf(t.slug, t.kind, settings.translate) }));
  if (PREVIEW_PARENT_WORKER_ID || (isDesktop() ? settings.ui.sidebarOpen : drawerOpen)) paint();
}
setTagRefreshListener(refreshPageTagLabels);

const isDesktop = (): boolean => window.innerWidth >= DESKTOP_MIN;
const isReaderPage = (): boolean => /\/(reader|vreader)\//.test(location.pathname) || !!document.querySelector('#comicImages');

let themeWatcher: ThemeWatcher | null = null;
let darkActive = false;
let themeInitialized = false;
let themeTransitionTimer = 0;

function syncTheme(): void {
  const theme = settings.enabled ? settings.ui.theme : { ...settings.ui.theme, mode: 'light' as const };
  const apply = (dark: boolean): void => {
    const changed = darkActive !== dark;
    const html = document.documentElement;
    const animate = changed && themeInitialized && settings.enabled && !!document.getElementById(PAGE_STYLE_ID) &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (changed) {
      window.clearTimeout(themeTransitionTimer);
      html.classList.toggle('he-theme-transition', animate);
      // Commit the previous computed colors before changing the theme class.
      if (animate) void html.offsetWidth;
    }
    darkActive = dark;
    html.classList.toggle('he-dark', dark);
    if (animate) themeTransitionTimer = window.setTimeout(() => html.classList.remove('he-theme-transition'), 220);
    themeInitialized = true;
    if (sidebarEl) sidebarEl.dataset.heTheme = dark ? 'dark' : 'light';
    if (changed) paint();
  };
  if (themeWatcher) themeWatcher.update(theme);
  else themeWatcher = watchTheme(theme, apply);
}

// ---------- 探针通信 ----------

window.addEventListener('message', (e) => {
  const d = e.data;
  if (PREVIEW_PARENT_WORKER_ID && e.source === window.parent && e.origin === location.origin &&
      d?.channel === CHANNEL && previewParentWorkerId()) {
    if (d.type === 'hitomi-enhancer:preview-query') publishPreviewContext();
    if (d.type === 'hitomi-enhancer:preview-download') void startDownload();
    return;
  }
  if (!PREVIEW_PARENT_WORKER_ID && previewFrame && e.source === previewFrame.contentWindow &&
      e.origin === location.origin && d?.channel === CHANNEL && d.type === 'hitomi-enhancer:preview-context') {
    const context = d.context as PreviewContext | undefined;
    if (!context || !context.stats || !Array.isArray(context.pageTags)) return;
    try {
      const id = /-(\d+)\.html$/i.exec(previewFrame.contentWindow?.location.pathname ?? '')?.[1];
      if (context.gallery && Number(id) !== context.gallery.galleryid) return;
    } catch {
      return;
    }
    previewContext = context;
    paint();
    return;
  }
  if (e.source !== window) return;
  // 搜索页的完整结果 id 列表（probe 从 MAIN world 的 window.results 转发）
  if (d?.channel === CHANNEL && d?.type === 'hitomi-enhancer:searchids') {
    setSearchIds(Array.isArray(d.ids) ? (d.ids as string[]) : []);
    return;
  }
  if (d?.channel !== CHANNEL || d?.type !== 'hitomi-enhancer:gallery') return;
  gallery = d as GalleryData;
  (window as unknown as { __heGallery?: GalleryData }).__heGallery = gallery;
  galleryWaiters.splice(0).forEach((fn) => fn(gallery!));
  applyDetailPages(document, gallery);
  hookReadOnline(settings.enhance.readerOverlay);
  // 详情页就开始预热头部几页，点封面进浮层时不用等网络
  if (settings.enabled) warmGallery(gallery, Math.min(12, settings.reader.preload + 3));
  paint();
});

function requestGallery(timeout = 1500): Promise<GalleryData | null> {
  if (gallery && gallery.fileCount > 0) return Promise.resolve(gallery);
  window.postMessage({ channel: CHANNEL, type: 'hitomi-enhancer:query' }, '*');
  return new Promise((resolve) => {
    const t = window.setTimeout(() => resolve(gallery), timeout);
    galleryWaiters.push((g) => {
      window.clearTimeout(t);
      resolve(g);
    });
  });
}

// ---------- 页面级样式（侧栏布局 / sticky / 翻译块） ----------

function injectPageStyle(): void {
  if (document.getElementById(PAGE_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = PAGE_STYLE_ID;
  style.textContent = `
#${SIDEBAR_ID}{position:fixed;z-index:1000;display:none;background:#fff}
#${SIDEBAR_ID}.he-embedded{display:block;top:0;right:0;width:${SIDEBAR_WIDTH}px;height:100vh}
#${SIDEBAR_ID}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${SIDEBAR_WIDTH}px}
@media (max-width:${DESKTOP_MIN - 1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* 画廊宽度自适应：站点把 .navbar/.container 都写死 max-width:1060px，且
   「@media (min-width:768px){.container{width:1060px}}」把宽度锁死，宽屏两侧永远留白。
   这里放开上限、让它们跟着可用宽度走 —— body.he-sidebar-on 已经用 padding-right 让出侧栏，
   所以 width:auto 天然就是「视口 - 侧栏」，窄屏（无侧栏）就是整条视口。 */
html.he-fluid .navbar,html.he-fluid .container{max-width:none;width:auto}
/* 顶栏收拢：站点只在 768px 以下收拢，769–1060 是死区（nav 与搜索区互相挤压 + 出横向滚动条）。
   这里补一个 960px 断点，行为对齐站点自己的窄屏方案：nav 藏起来、.drop-button 露出来、
   搜索区换到第二行。

   ⚠️ 关键：**不能**把 .navbar 改成 flex 容器去排第二行。原站里 .navbar 是写死 height:40px
   的色块（背景 #30425f + 一张 repeat-x 图块），而搜索区 .header-table 虽然 DOM 上是它的子节点，
   却因为 float:right + 40px 的自身高度**溢出到色块外面**（实测 .navbar rect 高 40、
   scrollHeight 80，.header-table 的 y=40）。也就是说「原版顶栏本来就没有包裹搜索框」。
   v0.7.0 用 flex 把它拉了进来，色块随之被撑到 82px，手机上一整块深蓝压住搜索框 —— 这是错的。
   所以这里保持 .navbar 的 block/40px 不动，只把 .header-table 显式 float 到下一行。 */
/* Only change layout here; the site's navbar image, size and repeat remain intact. */
html.he-compact-nav .navbar{max-width:none;width:auto}
/* 收拢态还必须解掉站点「@media (min-width:768px){.container{width:1060px}}」那把锁，
   否则 769–1060 之间容器仍是 1060，页面继续出横向滚动条。 */
html.he-compact-nav .container{width:auto;max-width:none;margin:0}
html.he-compact-nav body.he-sticky .navbar{position:sticky;top:0}
html.he-compact-nav .navbar nav{display:none}
html.he-compact-nav .navbar nav.active{display:block;position:absolute;top:100%;left:0;right:0;margin:0;padding:6px 12px;z-index:99999;background:#29313d;border-radius:0 0 3px 3px}
html.he-compact-nav .navbar nav.active ul li{display:block}
/* ☰ 在 769–960 之间站点自己是藏起来的（它只在 768 以下显示），这里补上。
   布局位置由下面 flex 段的 order:3 决定（最右），与站点原版一致。 */
html.he-compact-nav .navbar .drop-button{display:block;float:right}
/* 搜索区**嵌入顶栏第一行**（v0.9.0，用户要求）：logo — ☰ — 输入框 — 按钮 排成一行，
   搜索行不再掉到色块外面。

   为什么以前是「掉到第二行」：v0.7.0 曾把 .navbar 改成 flex，色块被撑成两行高、整块深蓝压住
   搜索框，于是 v0.7.6 退回「float 到下一行」。现在改回来是安全的，因为当时那半个原因已经不成立：
   那时 #query-input 完全没有 background（站点 search.css 只给了尺寸），白字浮在深蓝上像没有边框；
   现在下面那条规则给了白底 + 1px 边框，压在色块上也是清楚的输入框。

   尺寸约束（实测 390px）：logo 80 + ☰ 38 + 输入框 + 按钮 65 + 间距，输入框落在 125px 时就刚好
   贴满 390；不设 min-width:0 时 flex 子项会被内容撑开，实测会挤出 439px 的横向滚动条。
   所以三个子项都必须允许收缩，容器再加 overflow:hidden 兜底。 */
/* 收拢态顶栏布局 = **站点原版顺序**（v0.9.2 修正）：
      [logo 左] ─ [搜索输入框] [搜索按钮 右] ─ [☰ 最右]
   与用户提供的原版截图一致：logo 居左、☰ 居右，**唯一改动是把搜索区从第二行并进第一行**。
   （v0.9.0/v0.9.1 曾把 ☰ 挪到最左并隐藏 logo，那是错的，已撤销。）

   实现要点：.navbar 保持站点原 height:40px，只把它变成 flex 行；
   色块不会被撑高，因为三个子项都固定在 28px 内、且 flex-wrap:nowrap。 */
/* 统一间距：v0.9.4 起顶栏所有横向间隙固定为 8px（--he-gap）。
   改前实测：logo→搜索区 10、输入框→按钮 6、按钮→☰ 6、☰→右边框 13，四个值互不相同。
   改后：左边框→logo 8、logo→搜索区 8、输入框→按钮 8、按钮→☰ 8、☰→右边框 8。 */
html.he-compact-nav .navbar{--he-gap:10px;display:flex !important;flex-wrap:nowrap;align-items:center;height:40px !important;padding:0 var(--he-gap);box-sizing:border-box;gap:var(--he-gap)}
/* logo 居左：站点自带 margin:6px 17px，收拢态清掉左右 margin 让间距完全由 flex gap 决定。 */
html.he-compact-nav .navbar #logo{flex:0 0 auto;float:none !important;display:flex !important;align-items:center;order:1;margin:0 !important}
/* 搜索区排第二：吃掉 logo 与 ☰ 之间的全部剩余宽度。
   v0.9.4：它现在不只是布局容器，而是搜索框与按钮**共用的那个深色胶囊** ——
   输入框和按钮都去掉自己的背景/边框，由它统一提供深底与圆角，两者之间 0 间隙，
   视觉上就是一个整体（用户要求「融入到一个容器」）。 */
/* 胶囊容器：深底 + 圆角，输入框与按钮都透明地待在里面。
   用 outline 而不是 border 描边 —— border 会让盒子比 ☰ 宽 2px，
   实测胶囊→☰ 的间隙变成 17 而不是 16（多出来的正是这 1px 边框）。
   这里改 box-shadow 内描边，盒模型宽度与 ☰ 完全一致，gap 才是精确的 16。 */
html.he-compact-nav .navbar .header-table{flex:1 1 auto;order:2;float:none !important;clear:none !important;display:flex !important;align-items:stretch;gap:0;width:auto;min-width:0;height:28px;margin:0;padding:0;box-sizing:border-box;background:#29313d;border:0;border-radius:3px;overflow:hidden;box-shadow:inset 0 0 0 1px #29313d}
/* 搜索区占满 logo 与 ☰ 之间的**全部**宽度（用户要求：给输入框尽可能大的显示区）。
   实现：.header-table 已经是 flex:1 吃掉剩余空间，输入框在它内部再 flex:1，
   按钮 flex:none 按自身最小宽度贴右 —— 这样按钮越紧凑，输入框自动越宽，
   不需要再算 vw 或百分比（之前用 60vw 固定宽度，缩按钮不会让输入框变宽）。 */
html.he-compact-nav .navbar .header-table .search-input{display:block;flex:1 1 auto;min-width:0;width:auto;box-sizing:border-box}
/* The native suggestions extend below the 28px capsule; only unclamp when a list is actually open. */
html.he-compact-nav .navbar .header-table:has(.search-input.active #search-suggestions:not(:empty)){overflow:visible!important}
/* 输入框与按钮的高度都钉成 28px，与 ☰ 的盒子同高（用户要求三者高度一致）。
   line-height 同步成 26px（28 − 上下边框各 1px），否则站点原 line-height 会让文字偏上。 */
/* 输入框在容器内：去掉自己的背景与边框，只留文字，融进外层深色胶囊。 */
/* 站点的 search.css 给 #query-input 钉了固定 height 与 line-height，普通声明压不住，
   这里必须 !important；align-self:stretch + height:auto 让它填满胶囊内部。 */
html.he-compact-nav .navbar .header-table #query-input{display:block !important;flex:1 1 auto;min-width:0;width:100% !important;height:auto !important;min-height:0 !important;max-height:none !important;align-self:stretch;line-height:26px !important;box-sizing:border-box;background:transparent !important;border:0 !important;border-radius:0;padding:0 0 0 10px !important;margin:0 !important;box-shadow:none !important}
/* ☰ 定位到最右（order:3），**完全不改它的尺寸与内部画法**。
   实测教训（v0.9.0/v0.9.1 两次踩坑）：
   1) 给 .icon-bar 设 height → 三条线各自撑成实心方块，整个按钮变成白块；
   2) 给 .icon-bar 设 margin:0 → 三条线叠成一条；
   3) 给容器设 display:flex + column + gap → 容器宽度从原版 38px 塌成 18px。
   所以这里只动 flex/order/margin-left:auto，其余交给站点原版 CSS。 */
/* ☰ 定位到最右（order:3）。只改定位，尺寸与画法全交回站点。
   ⚠️ 但它自带 margin:5px 5px 0 0（上 5、右 5、下 0、左 0）—— 底部没有 margin 平衡，
   放进 flex 居中的顶栏后，盒子在 40px 色块里就是「上 9 / 下 4」，视觉上明显偏下
   （实测 dropTop=9、dropBot=4，相差 5px，正是这个 margin-bottom:0）。
   站点原本是 float 布局不需要让它垂直居中，所以这条 margin 在那边不出问题。
   这里把 bottom 补成 5px，与 margin-top 对称，盒子才在色块里真正居中。 */
/* margin-right 归零：否则它自带的 margin-right:5px 会和 navbar 的 padding-right 叠加，
   实测 ☰→右边框变成 13px，而输入框→按钮只有 6px，四个间隙互不相同。
   margin-bottom 仍补 5px 与 margin-top 对称，保证垂直居中。 */
html.he-compact-nav .navbar .drop-button{flex:0 0 auto;float:none !important;order:3;margin:5px 0 5px auto}
/* 保留原站按钮及其 click/Enter 搜索：仅隐藏站点写回的 Search 文本。
   原站搜索时会临时写入 <em> 加载动画，空闲时再写回文字；不要再用 JS 覆盖按钮内容，
   否则 MutationObserver 会把加载动画抢换成图标，或留下被截断的文字。 */
html.he-compact-nav .navbar .header-table #search-button{position:relative;flex:0 0 auto;display:flex;align-items:center;justify-content:center;align-self:stretch;margin:0;height:auto;width:32px;min-width:32px;padding:0;box-sizing:border-box;border:0 !important;background:transparent !important;border-radius:0;letter-spacing:0;border-left:1px solid rgba(255,255,255,.16) !important;font-size:0 !important;color:#fff !important}
/* 仅在原站没有显示加载动画时绘制放大镜；动画期间由原站 <em> 接管。 */
html.he-compact-nav .navbar .header-table #search-button:not(:has(em))::before{content:'';display:block;width:12px;height:12px;box-sizing:border-box;border:2px solid currentColor;border-radius:50%;transform:translate(-1px,-1px)}
html.he-compact-nav .navbar .header-table #search-button:not(:has(em))::after{content:'';position:absolute;left:calc(50% + 3px);top:calc(50% + 3px);width:6px;height:2px;background:currentColor;transform:rotate(45deg);transform-origin:left center}
html.he-compact-nav .navbar .header-table #search-button>em{flex:0 0 auto;filter:brightness(0) invert(1)}
/* 收拢态 nav 仍要能下拉（点 ☰ 展开），但不能把顶栏挤成两行 —— 定位到色块下方浮动。 */
html.he-compact-nav .navbar nav.active{position:absolute !important;top:100% !important;left:0 !important;right:0 !important}
/* 导航并入面板（ui.navMerge）：收拢态 nav 整块隐掉 —— 四个导航链接已经搬到侧栏，
   顶栏只留 logo + ☰ + 搜索框，窄屏不再有「点 ☰ 才看到 tags/artists」这一层。
   ☰ 本身**不能**压掉：它被接管成面板入口（见 hijackDropButton），
   是收拢态唯一够大的点击目标，也是用户明确要求的「原版三条横杠」。 */
html.he-nav-merged .navbar nav{display:none !important}
html.he-nav-merged .navbar .drop-button{cursor:pointer}
/* 搜索框背景：站点的 search.css 里 #query-input 只有 line-height/padding/width/height/box-sizing，
   **完全没有 background / color / border 声明**。桌面下它继承站点 body 的浅色底看不出问题，
   而收拢态它正好压在 .navbar 的 #30425f 色块边缘上，白字浮在深蓝上就像「没有背景」。
   这里补最小的一套：白底 + 深色字 + 1px 边框 + 圆角。 */
.navbar .header-table #query-input,.navbar .header-table #search-button{background:#fff;border:1px solid #cfd6e2;border-radius:2px;color:#30425f}
.navbar .header-table #query-input::placeholder{color:#8a94a6}
.navbar .header-table #query-input:focus{outline:none;border-color:#53617b}
/* 收拢态（手机）改成**深色块**（v0.9.4，用户选定）：输入框与搜索按钮跟 ☰ 用同一个深底，
   三者都是 28px 高、同色实心，视觉高度才真正一致。
   之前是白底细边框，虽然高度同为 28px，但深色实心块在白框旁边会显得更矮。 */
/* 深色胶囊里只调文字色与 placeholder；背景由 .header-table 统一提供，
   输入框/按钮自身保持 transparent（上面已设），否则会在胶囊里叠出两块色差。 */
html.he-compact-nav .navbar .header-table #query-input{color:#eef2f7}
html.he-compact-nav .navbar .header-table #query-input::placeholder{color:#9aa7b8}
/* 聚焦时不换背景，只把胶囊描边提亮 —— 输入框自身没有边框可改。 */
html.he-compact-nav .navbar .header-table:focus-within{box-shadow:inset 0 0 0 1px #7b8aa0}
/* 下载按钮：原站是 <a id="dl-button"><h1>Download</h1></a>，只改文案不动结构 */
#dl-button{cursor:pointer;-webkit-user-select:none;user-select:none}
/* 进度条：复刻原站 jQuery UI progressbar（#progressbar.progressbar({value:N})）的外观。
   原站 gallery.css 的覆盖值：#progressbar{margin-top:5px;height:21px;background:#fff}、
   #progressbar>div{background:#50d08a;border:#40c070} —— 白底 + 21px + 绿色填充。 */
#progressbar{position:relative;margin-top:5px;height:21px;line-height:21px;font-size:12px;background:#fff;text-align:center;overflow:hidden}
/* 关键：站点 gallery.css 有一条「#progressbar > div」规则（背景 #50d08a、边框 #40c070），
   它会命中 #progressbar 的「任何」直接子 div —— 包括下面这个进度条容器本身，
   结果整条底子都被染绿，看起来「全绿」。这里显式把容器刷回白底、去掉边框，
   让绿色只留在 .ui-progressbar-value（宽度跟随 done/total）。 */
#progressbar .ui-progressbar,#progressbar.ui-progressbar{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;background:#fff;border:0}
#progressbar .ui-progressbar-value{position:relative;height:100%;width:0;background:#50d08a;border:1px solid #40c070;box-sizing:border-box;transition:width .18s linear}
/* indeterminate（原站起手 progressbar({value:false})）：jQuery UI 在 value div 内塞 .ui-progressbar-overlay 做斜条纹流动。
   原版用 base64 的 animated GIF，这里用等价的斜条纹 CSS + 平移 keyframes 代替（不加 GIF，省体积）。
   background-size 与 keyframes 的平移量都取 32px，正好一个图块，循环处看不出接缝。 */
#progressbar .ui-progressbar-overlay{position:absolute;top:0;right:0;bottom:0;left:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.35) 0 8px,transparent 8px 16px);background-size:32px 32px;animation:he-dlt-stripes 1s linear infinite}
#progressbar .ui-progressbar-indeterminate .ui-progressbar-value,#progressbar.ui-progressbar-indeterminate .ui-progressbar-value{background-image:none;transition:none}
#progressbar .he-dlt{position:absolute;top:0;right:0;left:0;height:21px;line-height:21px;color:#333;pointer-events:none}
@keyframes he-dlt-stripes{from{background-position:0 0}to{background-position:32px 0}}
@media (prefers-reduced-motion:reduce){#progressbar .ui-progressbar-overlay{animation:none}}
/* 运行中让下载按钮让位给进度条（用户要的「点击后按钮变成进度条」）。
   用 class 而不是内联 display，结束后删掉 class 即可还原站点原本的 display。 */
#dl-button.he-dl-hidden{display:none !important}
/* 进度条上的取消入口：整条覆盖掉进度条本体（不是右侧小角），桌面 hover 才浮出，触屏直接点条（见 hookProgressBar）。
   配色沿用站点自己的深色按钮基调（.cover-column h1 的 #53617b / #29313e）与面板 danger 色 #a03030 之间的暗红，
   不用亮红 #f85149 —— 用户反馈「颜色不要太鲜艳」。
   .he-dl-active 只在 progress.active 时由 JS 挂上，非 active 时按钮节点根本不存在。 */
#progressbar .he-dl-cancel{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;display:none;width:100%;height:100%;margin:0;padding:0;border:0;background:#8f3a3a;color:#f2e9e9;font:12px/21px Arial,Helvetica,"Microsoft YaHei",sans-serif;text-align:center;cursor:pointer;-webkit-appearance:none;appearance:none}
#progressbar.he-dl-active:hover .he-dl-cancel{display:block}
#progressbar .he-dl-cancel:hover{background:#7a2f2f;color:#fff}
/* 进度占比居中：条内文字不随填充宽度移动，也不给取消按钮留边（按钮整条覆盖） */
#progressbar.he-dl-active .he-dlt{color:#4a5563}
@media (hover:none){#progressbar.he-dl-active{cursor:pointer}}
/* 无缝加载末页的「加载下一页」块：插在 .gallery-content 之后、底部页码条之前。
   外观跟着站点走 —— 白底、1px #cfd6e2 边框（与 .page-container 同色系）、
   文字 #30425f（顶栏导航色），hover 反过来用 #29313e 白字（与 .cover-column h1:hover 同款）。 */
.he-more{margin:0 auto 16px;padding:14px 10px;border:1px solid #cfd6e2;border-radius:3px;background:#fff;text-align:center;clear:both}
.he-more-btn{display:inline-block;margin:0;padding:7px 22px;border:1px solid #29313e;background:#53617b;color:#fff;font:14px Arial,Helvetica,"Microsoft YaHei",sans-serif;border-radius:2px;cursor:pointer;-webkit-appearance:none;appearance:none}
.he-more-btn:hover:not(:disabled){background:#29313e}
.he-more-btn:disabled{background:#e8e8e8;border-color:#cfd6e2;color:#8a8a8a;cursor:default}
.he-more-meta{display:block;margin-top:6px;color:#696969;font-size:12px;font-variant-numeric:tabular-nums}
${darkPageCss}
${galleryAppearanceCss}
`;
  document.head.appendChild(style);
}

/** 从站点元素读取真实字体，避免侧栏和页面字形不一致 */
function adoptSiteFont(shadow: ShadowRoot): void {
  const font = getComputedStyle(document.body).fontFamily || 'Arial, Helvetica, sans-serif';
  const style = document.createElement('style');
  style.textContent = `:host{--he-font:${font}}`;
  shadow.appendChild(style);
}

// ---------- 侧栏 ----------

/** 同一页面里是否已经有「另一个实例」注入的侧栏。为什么会发生：解压加载的扩展在没有 `key` 字段时，Chromium 用「绝对路径的哈希」当扩展 ID。 */
function foreignSidebar(): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>(`#${SIDEBAR_ID}`)) {
    if (el !== sidebarEl) return el;
  }
  return null;
}

function ensureSidebar(): void {
  if (PREVIEW_PARENT_WORKER_ID) return;
  if (sidebarEl?.isConnected && mountEl) return;

  // 旧版本已经注入了同 id 的宿主：它的 Shadow DOM 是闭合给别人的，我们插进去只会变成
  // 第二个 aside，叠在一起谁也点不准。这里直接让位，只留一个标记给面板/排查用。
  const dup = foreignSidebar();
  if (dup) {
    document.documentElement.dataset.heDup = 'sidebar';
    console.warn('[hitomi-enhancer] 检测到同一页面还有另一份本扩展在运行（多半是旧版本没卸掉）');
    return;
  }

  sidebarEl = document.createElement('aside');
  sidebarEl.id = SIDEBAR_ID;
  sidebarEl.dataset.heTheme = darkActive ? 'dark' : 'light';
  document.body.appendChild(sidebarEl);

  const shadow = sidebarEl.attachShadow({ mode: 'open' });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  shadow.adoptedStyleSheets = [sheet];
  adoptSiteFont(shadow);

  mountEl = document.createElement('div');
  mountEl.style.height = '100%';
  shadow.appendChild(mountEl);
}

function applySidebarLayout(): void {
  if (!sidebarEl) return;
  const desktop = isDesktop();
  const visible = desktop ? settings.ui.sidebarOpen : drawerOpen;

  sidebarEl.className = visible ? (desktop ? 'he-embedded' : 'he-drawer') : '';
  document.body.classList.toggle('he-sidebar-on', visible && desktop);
  document.body.classList.toggle('he-sticky', !isReaderPage());
}

/** 顶栏收拢 / 画廊宽度自适应。这里用两个根级 class 打补丁，返回是否发生了变化，便于调用方决定要不要重排按钮。 */
/** 把顶栏导航读成 {label, href} 列表。这就是「并入面板」而不是「镜像整棵导航树」的原因。 */
function collectSiteNav(): { label: string; href: string }[] {
  const out: { label: string; href: string }[] = [];
  for (const li of document.querySelectorAll<HTMLLIElement>('.navbar nav > ul > li')) {
    const a = li.querySelector<HTMLAnchorElement>(':scope > a');
    if (!a) continue;
    const label = (a.textContent ?? '').trim();
    if (!label) continue;
    // #lang 那个 a 没有 href（点它只是展开语种下拉），保留为不可点条目
    out.push({ label, href: a.getAttribute('href') ?? '' });
  }
  return out;
}

function applyResponsiveLayout(): boolean {
  const html = document.documentElement;
  const compact = window.innerWidth < NAV_COMPACT_MAX;
  const changed = html.classList.contains('he-compact-nav') !== compact;
  html.classList.toggle('he-compact-nav', compact);
  // 收拢 + 用户开了 navMerge：顶栏 nav 整块隐掉（连 .active 下拉也不给），链接改从面板进。
  // 两个条件都写在 class 上，CSS 只认 class，不需要在 content 里反复改内联样式。
  html.classList.toggle('he-nav-merged', compact && settings.ui.navMerge);
  // 宽屏或用户关掉这一项时要清空：否则面板会一直挂着一份过期的「站内导航」，而顶栏的 nav 明明已经可见了（重复入口，用户会以为面板里的才是新的）。
  siteNav = compact && settings.ui.navMerge ? collectSiteNav() : [];
  // 宽屏才放开 1060px 上限：窄屏站点自己就是整条视口，加了也没区别，但会让 sticky 计算更抖
  html.classList.toggle('he-fluid', window.innerWidth >= NAV_COMPACT_MAX);
  return changed;
}

function paint(): void {
  if (PREVIEW_PARENT_WORKER_ID) {
    publishPreviewContext();
    return;
  }
  if (!mountEl) return;
  const desktop = isDesktop();
  const visible = desktop ? settings.ui.sidebarOpen : drawerOpen;
  if (!visible) {
    render(null, mountEl);
    return;
  }

  render(
    <App
      settings={settings}
      stats={previewFrame ? (previewContext?.stats ?? { total: 0, visible: 0, types: {}, languages: {} }) : stats}
      gallery={previewFrame ? (previewContext?.gallery ?? null) : gallery}
      pageTags={previewFrame ? (previewContext?.pageTags ?? []) : pageTags}
      isDetail={!!previewFrame || isDetailPage()}
      pageContextRevision={previewViewRevision}
      siteNav={siteNav}
      labelTag={(slug) => tagLabelOf(slug, 'tag', settings.translate)}
      tagPath={(slug) => tagPathOf(slug, settings.translate)}
      kindOf={(slug) => tagKindOf(slug, settings.translate)}
      progress={progress}
      mode={desktop ? 'embedded' : 'drawer'}
      position={anchorPos}
      onPatch={(fn) => {
        settings = fn(settings);
        syncTheme();
        void saveSettings(settings);
        applySidebarLayout();
        runAll();
        paint();
      }}
      onReplace={(next) => {
        settings = next;
        syncTheme();
        void saveSettings(settings);
        applySidebarLayout();
        runAll();
        paint();
      }}
      onDownload={() => {
        if (previewFrame) requestPreviewAction('hitomi-enhancer:preview-download');
        else void startDownload();
      }}
      onCancel={requestCancelDownload}
      downloadWorkerId={DOWNLOAD_WORKER_ID}
      onClose={() => {
        if (desktop) {
          settings = { ...settings, ui: { ...settings.ui, sidebarOpen: false } };
          void saveSettings(settings);
        } else {
          drawerOpen = false;
        }
        applySidebarLayout();
        paint();
      }}
    />,
    mountEl
  );
}

/** 顶栏按钮：桌面切换常驻侧栏，移动端开关抽屉 */
function togglePanel(anchor: HTMLElement): void {
  ensureSidebar();

  if (isDesktop()) {
    settings = { ...settings, ui: { ...settings.ui, sidebarOpen: !settings.ui.sidebarOpen } };
    void saveSettings(settings);
  } else {
    const r = anchor.getBoundingClientRect();
    anchorPos = {
      top: Math.round(r.bottom + 6),
      left: Math.round(Math.min(Math.max(8, r.right - SIDEBAR_WIDTH), window.innerWidth - SIDEBAR_WIDTH - 8)),
    };
    drawerOpen = !drawerOpen;
  }

  applySidebarLayout();
  paint();

  if (previewFrame) requestPreviewAction('hitomi-enhancer:preview-query');
  else if (!gallery && isDetailPage()) {
    void requestGallery().then(() => paint());
  }
}

// ---------- 顶栏按钮 ----------

function isZhSite(): boolean {
  const cur = document.querySelector('#lang > a')?.textContent ?? '';
  if (/中文|简体|繁體|语言|言語/i.test(cur)) return true;
  return /^zh/i.test(navigator.language);
}

function isDetailPage(): boolean {
  return /-\d+\.html$/.test(location.pathname);
}

function injectButton(): void {
  if (PREVIEW_PARENT_WORKER_ID) return;
  // 收拢态（< NAV_COMPACT_MAX）nav 是隐藏的，按钮必须挂在 .drop-button 后面才不会跟着消失；
  // 用同一个断点判断，避免 900px 时按钮被塞进 display:none 的 nav 里。
  const mobile = window.innerWidth < NAV_COMPACT_MAX;
  const navUl = document.querySelector('.navbar nav > ul');
  const drop = document.querySelector<HTMLElement>('.navbar .drop-button');

  if (mobile && !drop) return;
  if (!mobile && !navUl) return;
  // 侧栏被让位了就不要再插按钮：一个「点了没面板」的按钮比没有更糟
  if (document.documentElement.dataset.heDup === 'sidebar') return;

  const existing = document.getElementById(BTN_ID);
  if (existing) {
    const placedRight = mobile ? existing.previousElementSibling === drop : existing.parentElement === navUl;
    if (placedRight) {
      // 位置对但仍可能是另一份扩展插的（重复加载时先到的那份已经占住 id）
      if (existing.dataset.heMine !== '1') document.documentElement.dataset.heDup = 'button';
      return;
    }
    existing.remove();
  }

  const li = document.createElement('li');
  li.id = BTN_ID;
  // 标记归属：重复加载时靠它分辨「这枚按钮是谁插的」
  li.dataset.heMine = '1';

  const a = document.createElement('a');
  a.textContent = isZhSite() ? '增强' : 'enhance';
  a.setAttribute('role', 'button');
  a.tabIndex = 0;
  a.style.cursor = 'pointer';
  a.addEventListener('click', (e) => {
    e.preventDefault();
    togglePanel(a);
  });
  li.appendChild(a);

  if (mobile) {
    // 收拢态下按钮不插了：站点原版的 ☰ 已经被接管成面板入口（hijackDropButton），顶栏 40px 高、右侧还有搜索按钮，再塞一个中文字条会挤成一团。
    hijackDropButton(drop!);
    return;
  }
  // 宽屏：恢复站点原版 ☰ 的行为，别让上一轮收拢时装的接管函数留在上面
  releaseDropButton();
  navUl!.appendChild(li);
  li.style.cssText = 'display:inline-block;';
  a.style.cssText = 'padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;';
}

// 收拢态把站点原版的 ☰（三条横杠）接管成面板入口。
// 为什么不用自己那枚「增强」文字按钮：手机上顶栏只有 40px 高、右侧还要留搜索按钮，再塞一个中文字条会挤成一团
let hijackedDrop: HTMLElement | null = null;
let hijackHandler: ((e: MouseEvent) => void) | null = null;

/** 宽屏 / 关总开关时把 ☰ 还给站点 */
function releaseDropButton(): void {
  if (hijackedDrop && hijackHandler) {
    hijackedDrop.removeEventListener('click', hijackHandler, true);
    hijackedDrop.style.cursor = '';
    delete hijackedDrop.dataset.hePanel;
  }
  hijackedDrop = null;
  hijackHandler = null;
}

function hijackDropButton(drop: HTMLElement): void {
  if (hijackedDrop === drop) return;
  releaseDropButton();
  hijackedDrop = drop;
  hijackHandler = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    togglePanel(drop);
  };
  drop.dataset.hePanel = '1';
  drop.style.cursor = 'pointer';
  // 捕获阶段：站点的冒泡监听还没轮到就被拦下
  drop.addEventListener('click', hijackHandler, true);
}

// ---------- 下载按钮接管 / 进度 ----------

/** 每个页面有自己的 iframe；广播型 runtime 消息必须明确指定下载接收者。 */
const DOWNLOAD_WORKER_ID = PREVIEW_PARENT_WORKER_ID ?? Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
function ensureWorker(): void {
  if (PREVIEW_PARENT_WORKER_ID) return; // The top-level page owns the durable worker.
  if (document.getElementById('hitomi-enhancer-worker')) return;
  const iframe = document.createElement('iframe');
  iframe.id = 'hitomi-enhancer-worker';
  iframe.src = chrome.runtime.getURL('worker.html') + '#' + DOWNLOAD_WORKER_ID;
  iframe.style.cssText = 'display:none;width:0;height:0;border:0;';
  (document.body ?? document.documentElement).appendChild(iframe);
}

/** 空闲态按钮文案：站点中文环境用「下载」，否则沿用原站的 Download */
function dlIdleLabel(): string {
  return isZhSite() ? '下载' : 'Download';
}

/** 内容没变就不写 DOM：避免 MutationObserver → 写 DOM → MutationObserver 的自激循环 */
function setTextIfChanged(el: Element, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}

/** 按钮文案必须写进 `#dl-button > h1`。直接改 `#dl-button.textContent` 会把 h1 抹掉，字号、行高、间距随站点样式一起失效。 */
function setDlLabel(text: string): void {
  const btn = document.querySelector<HTMLElement>('#dl-button');
  if (!btn) return;
  setTextIfChanged(btn.querySelector('h1') ?? btn, text);
}

/** 结束后短暂显示结果，3 秒后回到空闲文案 */
let dlFlashTimer = 0;
let dlFlashing = false;
/** 上一次处理过的进度签名，保证「刚结束」只闪一次（含闪现定时器收尾后的重入） */
let dlLastSig = '';

function progressSignature(): string {
  if (!progress) return '';
  return `${progress.active ? 1 : 0}|${progress.cancelled ? 1 : 0}|${progress.total}|${progress.done}|${progress.failed}|${progress.phase ?? ''}`;
}

function flashDlResult(text: string): void {
  window.clearTimeout(dlFlashTimer);
  dlFlashing = true;
  setDlLabel(text);
  dlFlashTimer = window.setTimeout(() => {
    dlFlashing = false;
    dlLastSig = progressSignature(); // 收尾时不重复闪同一次结果
    syncDlButtonLabel();
    syncPageProgress();
  }, 3000);
}

/** 按钮三态：运行中「取消下载」/ 刚结束「下载完成 ✓」「已取消」/ 其余 idle 文案 */
function syncDlButtonLabel(): void {
  const btn = document.querySelector<HTMLElement>('#dl-button');
  if (!btn?.dataset.heHooked) return;

  const sig = progressSignature();

  if (progress?.active) {
    dlLastSig = sig;
    setDlLabel('取消下载');
    return;
  }
  if (dlFlashing) return; // 闪现期间交给 flashDlResult 的定时器收尾

  if (progress && progress.total > 0 && sig !== dlLastSig) {
    dlLastSig = sig;
    flashDlResult(
      progress.cancelled
        ? '已取消'
        : progress.archiveSaveFailed
          ? 'ZIP 未保存'
          : progress.failed > 0
          ? `失败 ${progress.failed} 页`
          : '下载完成 ✓'
    );
    return;
  }

  dlLastSig = sig;
  setDlLabel(dlIdleLabel());
}

interface ProgressDom {
  /** 带 .ui-progressbar 的那一层（站点自己初始化过时就是 #progressbar 本身） */
  wrap: HTMLElement;
  fill: HTMLElement;
  text: HTMLElement;
}

/**
 * 复刻原站 jQuery UI progressbar 的 DOM：
 * <div id="progressbar">
 *   <div class="ui-progressbar ui-widget ui-widget-content ui-corner-all">
 *     <div class="ui-progressbar-value ui-corner-left ui-widget-header" style="width:N%">
 *       <div class="ui-progressbar-overlay"></div>   <!-- 仅 indeterminate 时存在 -->
 *     </div>
 *   </div>
 *   <span class="he-dlt">3/20</span>
 *   <button class="he-dl-cancel">取消下载</button>   <!-- 仅 active 时存在 -->
 * </div>
 */
function ensureProgressDom(bar: HTMLElement): ProgressDom | null {
  // 站点若自己初始化过 jQuery UI（#progressbar 本身带 ui-progressbar），复用它的节点，不要套两层
  const ownBySite = bar.classList.contains('ui-progressbar');
  let wrap = ownBySite ? bar : bar.querySelector<HTMLElement>(':scope > .ui-progressbar');
  if (!wrap) {
    // 清掉旧版本残留的自定义轨道，避免叠加出第二条进度条
    bar.querySelectorAll(':scope > .he-track, :scope > .he-fill, :scope > .he-text').forEach((n) => n.remove());
    wrap = document.createElement('div');
    wrap.className = 'ui-progressbar ui-widget ui-widget-content ui-corner-all';
    bar.prepend(wrap);
  }

  let fill = wrap.querySelector<HTMLElement>(':scope > .ui-progressbar-value');
  if (!fill) {
    fill = document.createElement('div');
    fill.className = 'ui-progressbar-value ui-corner-left ui-widget-header';
    wrap.appendChild(fill);
  }

  let text = bar.querySelector<HTMLElement>(':scope > .he-dlt');
  if (!text) {
    text = document.createElement('span');
    text.className = 'he-dlt';
    bar.appendChild(text);
  }

  return { wrap, fill, text };
}

// 维护 jQuery UI 的 indeterminate 表现（原站起手 `progressbar({value:false})`）：根节点 toggleClass('ui-progressbar-indeterminate')，
// value div 内 append/remove `.ui-progressbar-overlay`。
// 幂等：节点已存在就不再插第二个。
function syncIndeterminate(wrap: HTMLElement, fill: HTMLElement, on: boolean): void {
  if (wrap.classList.contains('ui-progressbar-indeterminate') !== on) {
    wrap.classList.toggle('ui-progressbar-indeterminate', on);
  }
  const overlay = fill.querySelector<HTMLElement>(':scope > .ui-progressbar-overlay');
  if (on) {
    if (!overlay) {
      const node = document.createElement('div');
      node.className = 'ui-progressbar-overlay';
      fill.appendChild(node);
    }
  } else if (overlay) {
    overlay.remove();
  }
}

// 是否处于 indeterminate：原站「开始即 indeterminate，拿到第一个百分比后转 determinate」。
// 打包阶段（phase==='zipping'）没有页级进度，也算 indeterminate
function isIndeterminate(p: DownloadProgress): boolean {
  if (!p.active || p.cancelled) return false;
  if (p.phase === 'zipping') return true;
  return p.done === 0;
}

/** 取消下载：统一走 worker 已有的 `${CHANNEL}:cancel-download`，不新增消息类型 */
function requestCancelDownload(): void {
  if (!progress?.active) return;
  void chrome.runtime.sendMessage({ type: `${CHANNEL}:cancel-download` }).catch(() => undefined);
}

/** 按钮什么时候该让位：运行中，以及结束后的 3 秒结果闪现期。闪现期也让位是为了不出现「进度条一行 + 按钮一行」两段一样的文案 */
function dlButtonShouldHide(): boolean {
  return !!progress?.active || dlFlashing;
}

// 把 #dl-button 藏起来，让位给同位置的 #progressbar（用户要的「按钮变成进度条」）。
// 用 class 控制而不是写内联 display，结束删掉 class 就能还原站点原本的 display。
function syncDlButtonVisibility(hide: boolean): void {
  const btn = document.querySelector<HTMLElement>('#dl-button');
  if (!btn) return;
  if (btn.classList.contains('he-dl-hidden') !== hide) {
    btn.classList.toggle('he-dl-hidden', hide);
  }
}

// 进度条上的「取消下载」入口，只在运行中存在（非 active 连节点都不留，保证空闲态干净）。
// 桌面靠 `#progressbar.he-dl-active:hover .he-dl-cancel{display:block}` 出按钮，鼠标移出即消失
function syncCancelButton(bar: HTMLElement, active: boolean): void {
  let btn = bar.querySelector<HTMLButtonElement>(':scope > .he-dl-cancel');
  if (active) {
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'he-dl-cancel';
      btn.textContent = '取消下载';
      // 阻止冒泡到 #progressbar 的触屏取消，避免同一次点击取消两遍
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        requestCancelDownload();
      });
      bar.appendChild(btn);
    }
  } else if (btn) {
    btn.remove();
  }
  if (bar.classList.contains('he-dl-active') !== active) {
    bar.classList.toggle('he-dl-active', active);
  }
}

/** 触屏判定：真机优先看 pointerType，拿不到时回落到 `(hover: none)` 媒体查询。桌面点击进度条**不**取消（避免误触），只有触屏点条本体才取消。 */
function isTouchLike(e: PointerEvent): boolean {
  if (e.pointerType) return e.pointerType === 'touch';
  return !window.matchMedia('(hover: hover)').matches;
}

/** 手机端：点进度条本身即取消（桌面交给 hover 出来的红按钮） */
function hookProgressBar(): void {
  const bar = document.querySelector<HTMLElement>('#progressbar');
  if (!bar || bar.dataset.heHooked === '1') return;
  bar.dataset.heHooked = '1';
  bar.addEventListener(
    'click',
    (e) => {
      if (!progress?.active) return;
      // 红按钮自己处理点击（它已 stopPropagation，这里再兜一层）
      if ((e.target as Element | null)?.closest?.('.he-dl-cancel')) return;
      if (!isTouchLike(e as PointerEvent)) return;
      e.preventDefault();
      requestCancelDownload();
    },
    true
  );
}

function syncPageProgress(): void {
  const bar = document.querySelector<HTMLElement>('#progressbar');
  if (!bar) return;
  hookProgressBar();

  // 运行中常显；刚结束的 3 秒里继续显示结果（原站是完成后直接 hide）
  const active = !!progress?.active;
  // 用户要的「点击下载后按钮变成进度条」：按钮与进度条互斥占位，同一时刻只出现一个
  syncDlButtonVisibility(dlButtonShouldHide());
  const show = !!progress && (active || dlFlashing);
  if (!show) {
    if (bar.style.display !== 'none') bar.style.display = 'none';
    syncCancelButton(bar, false);
    return;
  }

  if (bar.style.display !== 'block') bar.style.display = 'block';
  const dom = ensureProgressDom(bar);
  if (!dom || !progress) return;

  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  const indeterminate = isIndeterminate(progress);
  // 正常完成后拉满 100%；取消则停在真实进度；indeterminate 时 jQuery UI 的 _percentage() 返回 100
  const width =
    indeterminate || (!progress.active && !progress.cancelled) ? '100%' : `${pct}%`;
  // 文案只报「已下载/总数」（形如 15/40），不显示百分比 —— 用户要求占比居中、只留这一种信息
  const count = `${progress.done}/${progress.total}`;
  const label = progress.active
    ? progress.phase === 'awaiting-save'
      ? '等待浏览器保存 ZIP…'
      : progress.phase === 'zipping'
      ? `${count} 打包中…`
      : count
    : progress.cancelled
      ? '已取消'
      : progress.archiveSaveFailed
        ? 'ZIP 未保存'
        : progress.failed > 0
        ? `失败 ${progress.failed} 页`
        : '下载完成 ✓';

  if (dom.fill.style.width !== width) dom.fill.style.width = width;
  syncIndeterminate(dom.wrap, dom.fill, indeterminate);
  syncCancelButton(bar, active);
  setTextIfChanged(dom.text, label);
  // 浏览器拒绝保存这类错误只在面板里出现太隐蔽，这里把它挂到进度条上，鼠标悬停即可读全文
  if (progress.lastError) {
    if (bar.title !== progress.lastError) bar.title = progress.lastError;
  } else if (bar.title) {
    bar.removeAttribute('title');
  }
}

// 下载按钮的点击处理器。为什么放在模块级而不是 hookDlButton 里的闭包：总开关关了再开时 hookDlButton 会重新挂一次，
// 闭包版每次都是新函数 → 同一个按钮上叠两个监听，点一下开始两次下载。
// 开关判定也必须在处理器里：teardown 保留了监听（站点不会重建按钮，删了监听将来没机会重挂），全靠这一行让 OFF 之后点击直通原站。
function onDlClick(e: MouseEvent): void {
  if (!settings.enabled) return;
  const btn = document.querySelector<HTMLElement>('#dl-button');
  // 只有真正被我们接管过（href 已摘）的按钮才拦；否则交给站点
  if (!btn?.dataset.heHooked) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  // 原站行为：运行中点击 = 取消（不再重复入队）；空闲点击 = 开始
  if (progress?.active) {
    requestCancelDownload();
    return;
  }
  void startDownload();
}

function hookDlButton(): void {
  const btn = document.querySelector<HTMLElement>('#dl-button');
  if (!btn || !settings.enabled) return;

  if (btn.dataset.heHooked !== '1') {
    btn.dataset.heHooked = '1';
    // 原站是 <a href="…zip">，我们把 href 摘掉改走自己的下载器。必须有备份：总开关关闭时要把这个链接原样还回去，否则「下载」按钮彻底变成死点击。
    const href = btn.getAttribute('href');
    if (href) btn.dataset.heHref = href;
    btn.removeAttribute('href');
    btn.style.cursor = 'pointer';
    btn.style.userSelect = 'none';
    btn.addEventListener('click', onDlClick, true);
  }

  // 幂等：站点重建按钮/抹掉 h1 后重新接上文案，写 DOM 前已做等值检查
  syncDlButtonLabel();
  // 站点重建 #dl-button 时可能丢掉 he-dl-hidden，这里按当前状态补回来
  syncDlButtonVisibility(dlButtonShouldHide());
}

// ---------- 广告拦截 ----------

/** DOM 层清广告残留（DNR 负责拦下载，见 src/shared/ads.ts）。每轮 runAll 都跑一次：站点会在滚动/交互后继续插广告位，幂等调用开销可忽略。 */
function applyAdblock(): void {
  const on = settings.adblock.enabled;
  if (!on) {
    markAdblockState(false, 0);
    return;
  }
  try {
    const res = cleanAds(document);
    markAdblockState(true, res.removed);
  } catch (e) {
    console.error('[hitomi-enhancer] 广告清理失败', e);
  }
}

// ---------- 过滤 / 增强 / 翻译 ----------

/** 把下载相关注入物还原成站点原样：按钮回来、进度条隐藏、取消按钮/斜条纹/标题提示都清掉。总开关关闭时调用，保证「关掉扩展 = 页面回到原站」。 */
function resetDownloadUi(): void {
  const btn = document.querySelector<HTMLElement>('#dl-button');
  btn?.classList.remove('he-dl-hidden');
  const bar = document.querySelector<HTMLElement>('#progressbar');
  if (!bar) return;
  bar.classList.remove('he-dl-active');
  bar.querySelectorAll(':scope > .he-dl-cancel').forEach((n) => n.remove());
  const wrap = bar.querySelector<HTMLElement>('.ui-progressbar');
  if (wrap) syncIndeterminate(wrap, wrap.querySelector<HTMLElement>('.ui-progressbar-value') ?? wrap, false);
  if (bar.style.display !== 'none') bar.style.display = 'none';
  if (bar.title) bar.removeAttribute('title');
}

// 总开关（settings.enabled）关闭时，把页面上所有注入物撤掉。
// 每个模块各自可能抛错，所以逐块 try：一处失败不能让后面的还原被跳过，否则又回到「关了一半」的老问题上。
function teardownExtension(): void {
  configureSearchSuggestions(false);
  configureGalleryPreview(false);
  const html = document.documentElement;

  // 1) 样式表：页面加固（PAGE_CSS）与侧栏布局（PAGE_STYLE_ID）两张
  try {
    removePageCss();
    document.getElementById(PAGE_STYLE_ID)?.remove();
  } catch {
    /* 样式已不在也无所谓 */
  }

  // 2) 我们的 DOM：顶栏按钮、侧栏、后台 worker iframe
  document.getElementById(BTN_ID)?.remove();
  sidebarEl?.remove();
  sidebarEl = null;
  mountEl = null;
  document.getElementById('hitomi-enhancer-worker')?.remove();

  // 3) 各模块自己的注入物
  try {
    hookReadOnline(false);
  } catch {
    /* 阅读器可能压根没装 */
  }
  try {
    // off 分支内部会删掉追加的卡片、还原页码条、摘掉末页按钮
    setSeamless(false);
  } catch {
    /* 无缝加载未初始化 */
  }
  try {
    resetEnhance();
  } catch {
    /* 同上 */
  }
  try {
    clearHighlight(document);
  } catch {
    /* 同上 */
  }
  try {
    restoreTranslations(document);
  } catch {
    /* 同上 */
  }
  try {
    resetDownloadUi();
  } catch {
    /* 同上 */
  }

  // 4) 下载按钮：href 还回去、去掉我们挂的 hook 标记与内联样式，否则「下载」在关闭后依然点了没反应（被 preventDefault 吃掉）。
  const dl = document.querySelector<HTMLElement>('#dl-button');
  if (dl) {
    // href 只还一次：dataset 里有备份就写回并清标记；没有就说明本来就没 href，此时删标记会让站点自己重画按钮时重新接管（比留着钩子更接近原站）。
    if (dl.dataset.heHref) {
      dl.setAttribute('href', dl.dataset.heHref);
      delete dl.dataset.heHref;
    }
    delete dl.dataset.heHooked;
    dl.style.cursor = '';
    dl.style.userSelect = '';
  }

  // 5) 筛选留下的隐藏标记：被屏蔽/被筛掉的卡片既有内联 display:none 也有 .he-filtered 类，
  //    两者都要清，否则「关了扩展卡片还在藏」。
  document.querySelectorAll<HTMLElement>('.gallery-content > div').forEach((card) => {
    if (card.style.display) card.style.display = '';
    card.classList.remove('he-filtered');
  });

  // 6) 根级 class 与调试观测点 ☰ 的接管也要还回去：否则关掉扩展后三条横杠点了没反应（站点自己的下拉打不开）
  releaseDropButton();
  window.clearTimeout(themeTransitionTimer);
  html.classList.remove('he-reading', 'he-compact-nav', 'he-fluid', 'he-nav-merged', 'he-dark', 'he-theme-transition');
  document.body.classList.remove('he-sidebar-on', 'he-sticky');
  pageTags = [];
  siteNav = [];
  drawerOpen = false;
  [
    'heOff',
    'heDup',
    'heLayoutWarn',
    'hePicking',
    'heTr',
    'heTrLog',
    'heMt',
    'heReaderHooked',
    'heReaderPending',
    'heSeamlessAdded',
    'heSeamlessImg',
    'heError',
  ].forEach((k) => delete html.dataset[k]);

  html.dataset.heOff = '1';
}

let masterOn = true;

function runAll(): void {
  try {
    if (!settings.enabled) {
      if (masterOn) {
        masterOn = false;
        teardownExtension();
      }
      return;
    }
    if (!masterOn) {
      masterOn = true;
      delete document.documentElement.dataset.heOff;
      // 重新打开时必须把 teardownExtension() 撤掉的那一整套重新装回去，不能只补侧栏和按钮 —— 少了 worker iframe 就没法下载，
      // 少了 installTagPicker 拾取就失效，少了 hookDlButton 下载按钮回到原站直链。
      injectPageCss();
      injectPageStyle();
      installTagPicker();
      ensureWorker();
      ensureSidebar();
      applyResponsiveLayout();
      injectButton();
      hookDlButton();
      applySidebarLayout();
    }

    injectPageCss();
    injectPageStyle();
    configureGalleryPreview(settings.enhance.openGalleryInNewTab, DOWNLOAD_WORKER_ID, setActivePreviewFrame);
    configureSearchSuggestions(!PREVIEW_PARENT_WORKER_ID);
    // 顶栏收拢 / 画廊宽度自适应：必须在 injectButton 之前跑，否则按钮会先按旧的断点挂进（可能隐藏的）nav 里。
    // 返回值只表示「收拢态变了」，但 siteNav 与 navMerge 都可能让面板要重绘，所以这里无条件 paint() 一次（代价可忽略，面板是 Preact diff）。
    if (applyResponsiveLayout()) injectButton();
    applyAdblock();
    const res = applyFilter(document, settings);
    stats = res.stats;
    lastAllHidden = res.allHidden;
    // 页数回填后会再触发一次重过滤（filter.scheduleRefilter）。那次的结果必须回写到
    // 面板统计里，否则「卡片已经按区间藏了、面板还写着 显示 25 / 25」，
    // 用户看到的就是「页数筛选没生效」。
    setRefilterListener((r) => {
      stats = r.stats;
      lastAllHidden = r.allHidden;
      if (PREVIEW_PARENT_WORKER_ID || (isDesktop() ? settings.ui.sidebarOpen : drawerOpen)) paint();
      maybeAutoNext();
    });

    applyHighlight(document, settings.highlight);
    // needPages：页数区间过滤要靠 `card.dataset.hePages`，与「显示页数」开关无关（关了徽章也得抓）
    // 按类型区间（pagesByType）同样要用页数，任一类型设了区间就抓
    const typedRange = Object.values(settings.filter.pagesByType ?? {}).some((v) => v && (v.min > 0 || v.max > 0));
    applyEnhance(document, settings.enhance, settings.filter.minPages > 0 || settings.filter.maxPages > 0 || typedRange);
    // 页面标签栏的数据源：必须在 applyEnhance 之后扫（标签折叠/展开都会改 DOM），且要排在 paint 之前，否则面板拿到的还是上一轮的标签。
    pageTags = collectPageTags(document).map((t) => ({
      ...t,
      label: tagLabelOf(t.slug, t.kind, settings.translate),
    }));
    // 无缝加载：滚到列表底部自动抓下一页并追加（取代旧的滚轮快滑翻页）
    setSeamless(!PREVIEW_PARENT_WORKER_ID && settings.enhance.seamless, settings.enhance.seamlessPages);
    hookReadOnline(settings.enhance.readerOverlay);

    void applyTranslations(document, settings.translate).then(() => {
      // 自动翻译标签表是异步读出来的（`loadAuto()` 在首轮 runAll 之后才落地），上面算 pageTags 时它可能还是空的 → chip 会停在原始 slug 上。
      // 翻译流程跑完后再补一次文案，词库没收录的标签也能显示机翻译名。
      refreshPageTagLabels();
    });

    // 布局自检：放在所有 DOM 改动之后，量到的才是最终几何
    checkCardLayout();

    if (PREVIEW_PARENT_WORKER_ID || (isDesktop() ? settings.ui.sidebarOpen : drawerOpen)) paint();
    maybeAutoNext();
  } catch (e) {
    const msg = e instanceof Error ? `${e.message} | ${(e.stack ?? '').split('\n').slice(0, 2).join(' ')}` : String(e);
    document.documentElement.dataset.heError = msg;
    console.error('[hitomi-enhancer] runAll failed', e);
  }
}

function findNextPage(): boolean {
  const items = [...document.querySelectorAll<HTMLElement>('.page-container:not(.page-top) li')];
  const active = items.find((li) => !li.querySelector('a'));
  const next = active?.nextElementSibling;
  return !!next?.querySelector('a');
}

function maybeAutoNext(): void {
  if (PREVIEW_PARENT_WORKER_ID) return;
  if (!settings.filter.enabled || !settings.filter.autoNext || !lastAllHidden) return;
  if (!findNextPage()) return;

  const current = Number(new URL(location.href).searchParams.get('page') ?? '1');
  const guardKey = 'hitomi-enhancer:auto-next';
  if (Number(sessionStorage.getItem(guardKey) ?? '0') === current) return;
  sessionStorage.setItem(guardKey, String(current + 1));

  const url = new URL(location.href);
  url.searchParams.set('page', String(current + 1));
  location.href = url.toString();
}

// ---------- 下载 ----------

function downloadTitle(data: GalleryData): string {
  // 详情主标题可能用原文，而 galleryinfo.title 是罗马字。仅取当前作品的主标题，不取相关作品或译文行。
  const pageId = /-(\d+)\.html$/i.exec(location.pathname)?.[1];
  const brand = Number(pageId) === data.galleryid ? document.querySelector('#gallery-brand') : null;
  const source = brand?.querySelector(':scope > a') ?? brand;
  if (source) {
    const copy = source.cloneNode(true) as Element;
    copy.querySelectorAll('.he-detail-pages, .he-pages, .he-tr-title, .he-tr-row, [hidden], script, style').forEach((node) => node.remove());
    const title = copy.textContent?.trim();
    if (title) return title;
  }
  return data.originalTitle?.trim() || data.title;
}

function downloadAuthor(data: GalleryData): { name: string; multiple: boolean } {
  const pageId = /-(\d+)\.html$/i.exec(location.pathname)?.[1];
  const info = Number(pageId) === data.galleryid ? document.querySelector('.gallery-info') : null;
  const displayed = (selector: string) => Array.from(info?.querySelectorAll(selector) ?? [], (link) =>
    link.textContent?.trim() ?? ''
  ).filter(Boolean);
  const headerArtists = Number(pageId) === data.galleryid
    ? Array.from(document.querySelectorAll('#artists a[href*="/artist/"]'), (link) => link.textContent?.trim() ?? '').filter(Boolean)
    : [];
  const artists = headerArtists.length ? headerArtists : displayed('a[href*="/artist/"]');
  const groups = displayed('a[href*="/group/"], a[href*="/circle/"]');
  const unique = (names: string[]) => [...new Set(names.map((name) => name.trim()).filter(Boolean))];
  const visibleArtists = unique(artists);
  const listedArtists = unique(data.artists ?? []);
  const artist = visibleArtists[0] ?? listedArtists[0];
  if (artist) return { name: artist, multiple: Math.max(visibleArtists.length, listedArtists.length) > 1 };

  const visibleGroups = unique(groups);
  const listedGroups = unique(data.groups ?? []);
  const candidates = visibleGroups.length ? visibleGroups : listedGroups;
  candidates.sort((a, b) => a.localeCompare(b, 'zh-Hans', { numeric: true }));
  return { name: candidates[0] ?? '', multiple: Math.max(visibleGroups.length, listedGroups.length) > 1 };
}

async function startDownload(): Promise<void> {
  if (!gallery) gallery = await requestGallery(2000);
  if (!gallery) return;

  const useAvif = settings.download.format === 'avif' && gallery.filesAvif.some((f) => f.url);
  const files = (useAvif ? gallery.filesAvif : gallery.files).filter((f) => f.url);
  if (files.length === 0) return;
  const author = downloadAuthor(gallery);

  await chrome.runtime
    .sendMessage({
      type: 'hitomi-enhancer:start-download',
      workerId: DOWNLOAD_WORKER_ID,
      title: downloadTitle(gallery),
      author: author.name,
      multipleAuthors: author.multiple,
      language: gallery.language,
      pageCount: gallery.fileCount,
      files,
      concurrency: settings.download.concurrency,
      archive: settings.download.archive,
      volumeMB: settings.download.volumeMB,
      galleryid: gallery.galleryid,
      format: useAvif ? 'avif' : 'webp',
    })
    .catch(() => undefined);
}

// ---------- 消息 / 存储 ----------

chrome.runtime.onMessage.addListener((msg: { type?: string }, _sender, sendResponse) => {
  if (PREVIEW_PARENT_WORKER_ID) return false; // Tab-wide queries belong to the original page.
  if (msg?.type === 'hitomi-enhancer:query-gallery') {
    void (async () => {
      if (!previewFrame && isDetailPage() && !gallery) gallery = await requestGallery(2000);
      sendResponse({
        gallery: previewFrame ? (previewContext?.gallery ?? null) : gallery,
        stats: previewFrame ? (previewContext?.stats ?? { total: 0, visible: 0, types: {}, languages: {} }) : stats,
        isDetail: !!previewFrame || isDetailPage(),
      });
    })();
    return true;
  }

  /**
   * 浏览器原生右键菜单 →「打开这个标签的画廊列表」。
   *
   * 菜单在 SW 里注册，但「用哪个 slug」只有 content 知道（它手里有 DOM 与词库）。
   * 两种来源：
   *  - `linkUrl` 命中标签链接（/tag/ /artist/ /series/ /character/ /group/）→ 直接用它的 slug；
   *  - 否则用当前页：列表页取第一张卡片的标签，详情页取系列名（没有就取第一个标签）。
   */
  if (msg?.type === 'hitomi-enhancer:menu-open-tag') {
    const linkUrl = String((msg as { linkUrl?: string }).linkUrl ?? '');
    const target = menuTagTarget(linkUrl);
    if (target) window.open(target, '_blank', 'noopener');
    sendResponse({ ok: !!target, url: target });
    return false;
  }

  return false;
});

// 右键菜单的目标 URL。优先用右键点到的那个标签链接
// 点空白处时退化成「当前页的代表标签」—— 列表页取第一张卡片的第一个标签，详情页优先取系列（parody），没有就取第一个标签。
function menuTagTarget(linkUrl: string): string | null {
  const slugOf = (href: string): string | null => {
    const m = /\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(href);
    if (!m) return null;
    try {
      return decodeURIComponent(m[2]);
    } catch {
      return m[2];
    }
  };

  const direct = linkUrl ? slugOf(linkUrl) : null;
  if (direct) return tagPathOf(direct, settings.translate);

  // 点的是页面空白：找一个「代表标签」
  const scope =
    document.querySelector<HTMLAnchorElement>('.gallery-info ul.comma-list a[href*="-all.html"]') ??
    document.querySelector<HTMLAnchorElement>('.gallery-info a[href*="/series/"]') ??
    document.querySelector<HTMLAnchorElement>('.gallery-info ul.tags a[href*="-all.html"]') ??
    document.querySelector<HTMLAnchorElement>('.gallery-content .relatedtags a[href*="-all.html"]');
  const fallback = scope ? slugOf(scope.getAttribute('href') ?? '') : null;
  return fallback ? tagPathOf(fallback, settings.translate) : null;
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.settings) {
    settings = normalizeSettings(changes.settings.newValue);
    syncTheme();
    runAll();
    applySidebarLayout();
  }
  if (changes.downloadProgress) {
    progressRevision++;
    progress = (changes.downloadProgress.newValue as DownloadProgress | undefined) ?? null;
    syncDlButtonLabel();
    syncPageProgress();
    paint();
  }
  // 工具栏面板（popup）里的「在页面上打开设置面板」：popup 没有权限直接操作我们的 Shadow DOM，只能写一个时间戳键，由这条监听负责真正 toggle。
  // 用时间戳而不是布尔：连点两次要都能生效，布尔第二次就变成「没变化」了。
  if (!PREVIEW_PARENT_WORKER_ID && changes['ui:openPanelAt']) {
    const btn = document.getElementById(BTN_ID);
    if (btn) togglePanel(btn);
    else if (settings.enabled) {
      // 页面当时还没插按钮（例如刚从后台恢复），先补一次注入再开
      injectButton();
      const again = document.getElementById(BTN_ID);
      if (again) togglePanel(again);
    }
  }
});

// ---------- 启动 ----------

async function main(): Promise<void> {
  settings = await loadSettings();
  syncTheme();
  const revision = progressRevision;
  const cfg = await chrome.storage.local.get('downloadProgress');
  if (revision === progressRevision) {
    progress = (cfg.downloadProgress as DownloadProgress | undefined) ?? null;
  }
  // 上次会话残留的完成态不该在页面打开时闪一遍「已取消 / 下载完成 ✓」
  dlLastSig = progressSignature();

  void chrome.runtime
    .sendMessage({ type: 'hitomi-enhancer:window-id' })
    .then((r) => {
      cachedWindowId = (r as { windowId?: number } | undefined)?.windowId ?? null;
    })
    .catch(() => undefined);

  // 总开关关着时不要注入任何东西。
  // 老版本 main() 是无条件 inject 一串再跑 runAll() 的，runAll() 里那句「if (!settings.enabled) teardown」只能删掉它自己知道的那几样，
  // 于是页面上永远留着顶栏按钮、侧栏与两张样式表 —— 这就是「OFF 关不掉」。
  const on = settings.enabled;
  hookReadOnline(on && settings.enhance.readerOverlay);
  if (on) {
    injectPageCss();
    injectPageStyle();
    installTagPicker();
    ensureWorker();
    ensureSidebar();
    applyResponsiveLayout();
    injectButton();
    hookDlButton();
    // 页面打开时可能正有下载在跑：先把进度条按当前状态画出来
    syncPageProgress();
    applySidebarLayout();
    paint();
  } else {
    masterOn = false;
    teardownExtension();
  }
  runAll();

  let scheduled = 0;
  let lastCardCount = -1;
  let detailLinksChanged = false;
  const mo = new MutationObserver((records) => {
    if (!settings.enabled) return;
    // 只关注实际增加/删除的链接；翻译时改 textContent 不应再次触发全页扫描。
    for (const record of records) {
      const target = record.target instanceof Element ? record.target : record.target.parentElement;
      if (record.type === 'attributes' && target?.matches('a') && target.closest('#artists, .gallery-info')) {
        detailLinksChanged = true;
      } else if (record.type === 'childList') {
        const inDetail = !!target?.closest('#artists, .gallery-info');
        const nodes = [...record.addedNodes, ...record.removedNodes];
        if (nodes.some((node) => node instanceof Element && (inDetail
          ? node.matches('a[href]') || !!node.querySelector('a[href]')
          : node.matches('#artists, .gallery-info') || !!node.querySelector('#artists a[href], .gallery-info a[href]')))) {
          detailLinksChanged = true;
        }
      }
    }
    if (scheduled) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      // 总开关关着时什么都不做：这里原本无条件 injectButton()，会把
      // teardownExtension() 刚摘掉的顶栏按钮重新插回去 —— 这正是「开关点了没反应」的原因。
      if (!settings.enabled) return;
      injectButton();
      hookDlButton();
      // 站点会在滚动 / 交互后继续插广告位，跟着每次 DOM 变更清一遍
      applyAdblock();
      const gc = document.querySelector('.gallery-content');
      const count = gc?.children.length ?? -1;
      const cardsChanged = count !== lastCardCount;
      const detailChanged = detailLinksChanged;
      detailLinksChanged = false;
      if (!cardsChanged && !detailChanged) return;
      if (cardsChanged) {
        lastCardCount = count;
        resetPages();
      }
      runAll();
    }, 250);
  });
  mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });

  let resizeTimer = 0;
  let wasDesktop = isDesktop();
  let wasCompact = window.innerWidth < NAV_COMPACT_MAX;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      // 关着时布局 class 已经撤掉，再跑 applyResponsiveLayout 会把它们加回去
      if (!settings.enabled) return;
      const nowDesktop = isDesktop();
      const nowCompact = window.innerWidth < NAV_COMPACT_MAX;
      if (nowDesktop !== wasDesktop) {
        wasDesktop = nowDesktop;
        drawerOpen = false;
      }
      if (nowCompact !== wasCompact || nowDesktop !== wasCompact) {
        wasCompact = nowCompact;
        applyResponsiveLayout();
        // injectButton 同时负责「按钮 ↔ ☰ 接管」的换手：跨过断点时必须重跑一次，
        // 否则从收拢拉宽后 ☰ 还挂着我们的捕获监听，站点自己的下拉就永远打不开。
        injectButton();
      }
      applyResponsiveLayout();
      applySidebarLayout();
      paint();
    }, 200);
  });

  document.addEventListener(
    'click',
    (e) => {
      if (isDesktop() || !drawerOpen) return;
      const path = e.composedPath();
      if (sidebarEl && path.includes(sidebarEl)) return;
      const btn = document.getElementById(BTN_ID);
      if (btn && path.includes(btn)) return;
      // ☰ 是收拢态的入口，点它属于「开/关」而不是「点到外面」—— 不排除的话 togglePanel 先开、这条再关，表现为点了没反应。
      if (hijackedDrop && path.includes(hijackedDrop)) return;
      drawerOpen = false;
      applySidebarLayout();
      paint();
    },
    true
  );
}

// 阅读入口的拦截必须在**第一次 await 之前**就挂上。
// 内容脚本是 document_end 注入，而站点在 85ms 就把「在线阅读」按钮塞进 DOM、
// `loadSettings()` 又要等一次 chrome.storage.local.get（实测 200ms 上下）—— 这 200ms 里旧代码一条监听都没有，点下去就是一次原生 reader 跳转，
// 用户看到的就是「有时会加载到原生阅读」。
setGalleryGetter(() => requestGallery(1500));
primeReaderHook();

// 列表页的「角色」行是异步插进来的（站点自己不渲染，靠 galleries/<id>.js 里的 characters）。
// 插完必须补一次上色 + 翻译，否则新链接既没颜色也是英文原文。
setCharsRefresh(() => {
  try {
    applyHighlight(document, settings.highlight);
    void applyTranslations(document, settings.translate).then(() => {
      if (PREVIEW_PARENT_WORKER_ID || (isDesktop() ? settings.ui.sidebarOpen : drawerOpen)) paint();
    });
  } catch (e) {
    console.warn('[hitomi-enhancer] 角色行补色失败', e);
  }
});

void main();
