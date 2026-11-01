import { render } from 'preact';
import { App } from '../panel/App';
import css from '../panel/panel.css';
import {
  applyFilter,
  applyHighlight,
  checkCardLayout,
  clearHighlight,
  collectPageTags,
  injectPageCss,
  installTagPicker,
  removePageCss,
} from './filter';
import { applyEnhance, applyDetailPages, resetEnhance, resetPages, setCharsRefresh } from './enhance';
import { applyTranslations, restoreTranslations, tagKindOf, tagLabelOf, tagPathOf } from './translate';
import { setSeamless } from './seamless';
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

const SIDEBAR_ID = 'hitomi-enhancer-sidebar';
const BTN_ID = 'hitomi-enh-btn';
const PAGE_STYLE_ID = 'hitomi-enhancer-page-css';
const DESKTOP_MIN = 1460; // 站点内容固定 1060px，加上侧栏 360 与左右留白，低于此宽度会挤压布局
const SIDEBAR_WIDTH = 360;
// 顶栏收拢阈值：站点把 .navbar 写死 1060px，但 logo(≈114) + nav(≈470，含本扩展的「增强」项)
// + 搜索区(≈320) 需要 ~904px 才排得下。窄于这个宽度站点不会收拢（它自己的断点是 768px），
// 结果 nav 与搜索区互相挤压、页面还会出横向滚动条 —— 这里自己补一个断点。
const NAV_COMPACT_MAX = 960;

let settings: Settings = structuredClone(DEFAULT_SETTINGS);
let gallery: GalleryData | null = null;
let progress: DownloadProgress | null = null;
let stats: PageStats = { total: 0, visible: 0, types: {}, languages: {} };
let lastAllHidden = false;

let sidebarEl: HTMLElement | null = null;
let mountEl: HTMLElement | null = null;
let drawerOpen = false;
let anchorPos = { top: 0, left: 0 };
let cachedWindowId: number | null = null;
/** 面板「页面标签栏」的数据源：每轮 runAll 从 DOM 重算，面板只读 */
let pageTags: PageTag[] = [];
/**
 * 顶栏导航项（languages / tags / artists / series / characters…）。
 *
 * 收拢态（< NAV_COMPACT_MAX）站点把整个 nav 藏进 ☰ 下拉。开了 ui.navMerge 就把这些
 * 链接搬进侧栏面板，☰ 则改当我们面板的开关（见 hijackDropButton）—— 顶栏只留
 * logo + ☰ + 搜索框，窄屏不再有「点 ☰ 才看到 tags/artists」这一层。
 *
 * 存 {label, href} 而不是直接搬 DOM 节点：面板是 Shadow DOM 里的 Preact 树，
 * 搬真实节点会让站点自己的事件绑定与 :hover 规则一起失效，而且面板每次 render
 * 会重新挂载子节点。这里只复制「文字 + 地址」这两个语义字段。
 */
let siteNav: { label: string; href: string }[] = [];
const galleryWaiters: ((g: GalleryData) => void)[] = [];

const isDesktop = (): boolean => window.innerWidth >= DESKTOP_MIN;
const isReaderPage = (): boolean => /\/(reader|vreader)\//.test(location.pathname) || !!document.querySelector('#comicImages');

// ---------- 探针通信 ----------

window.addEventListener('message', (e) => {
  if (e.source !== window) return;
  const d = e.data;
  if (d?.channel !== CHANNEL || d?.type !== 'hitomi-enhancer:gallery') return;
  gallery = d as GalleryData;
  (window as unknown as { __heGallery?: GalleryData }).__heGallery = gallery;
  galleryWaiters.splice(0).forEach((fn) => fn(gallery!));
  applyDetailPages(document, gallery);
  hookReadOnline(settings.enhance.readerOverlay);
  // 详情页就开始预热头部几页，点封面进浮层时不用等网络
  if (settings.enabled) warmGallery(gallery, Math.min(12, settings.reader.preload + 3));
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
html.he-compact-nav .navbar{max-width:none;width:auto;background-size:auto 100%;background-repeat:repeat-x}
/* 收拢态还必须解掉站点「@media (min-width:768px){.container{width:1060px}}」那把锁，
   否则 769–1060 之间容器仍是 1060，页面继续出横向滚动条。 */
html.he-compact-nav .container{width:auto;max-width:none;margin:0}
html.he-compact-nav body.he-sticky .navbar{position:sticky;top:0}
html.he-compact-nav .navbar nav{display:none}
html.he-compact-nav .navbar nav.active{display:block;position:absolute;top:100%;left:0;right:0;margin:0;padding:6px 12px;z-index:99999;background:#29313d;border-radius:0 0 3px 3px}
html.he-compact-nav .navbar nav.active ul li{display:block}
/* ☰ 在 769–960 之间站点自己是藏起来的（它只在 768 以下显示），这里补上。
   保持站点的 float:right —— 正是它让搜索区被挤到色块外的第二行，见上面那段说明。 */
html.he-compact-nav .navbar .drop-button{display:block;float:right}
/* 搜索区换行：float:none + clear:both 让它落到两个 float（logo / ☰）之下、整宽铺开。
   关键在于**它仍然留在 .navbar 内部并溢出**（.navbar 写死 40px、overflow 可见），
   所以深蓝色块只画第一行，搜索行落在色块外面 —— 与用户要的「原版顶栏不包搜索框」一致。
   千万别改成给 .navbar 加 flex：那会把色块撑成两行高，整块深蓝压住搜索框（v0.7.0 的错）。 */
html.he-compact-nav .navbar .header-table{float:none;clear:both;display:block;width:auto;margin:0;padding:0 8px 4px;box-sizing:border-box}
/* 父级不再是 table，table-cell 会按内容宽度塌缩；改回 block + 100% 让它吃满一行。 */
html.he-compact-nav .navbar .header-table .search-input{display:block;width:100%;box-sizing:border-box}
html.he-compact-nav .navbar .header-table #query-input{width:100%;box-sizing:border-box}
html.he-compact-nav .navbar .header-table #search-button{display:inline-block;margin-left:0}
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
/* 译文放进标题内部，跟随标题的字色与内边距，只缩小字号 */
.he-tr-title{display:block;margin:1px 0 0;font-size:.72em;line-height:1.45;font-weight:400;opacity:.92;text-transform:none;letter-spacing:0;white-space:normal;word-break:break-word}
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

/**
 * 同一页面里是否已经有「另一个实例」注入的侧栏。
 *
 * 为什么会发生：解压加载的扩展在没有 `key` 字段时，Chromium 用「绝对路径的哈希」当扩展 ID。
 * 于是 `release/hitomi-enhancer-0.6.3` 与 `-0.6.4` 是两个不同 ID 的扩展，两份 content script
 * 同时跑，页面上出现两个侧栏、两个顶栏按钮，点的还是不同的那一份 —— 用户看到的就是
 * 「新旧两个版本同时加载」。manifest 里已经加了固定的 `key`（ID 恒为
 * `bmgllbgdcpldpfiodneegaldgbfbaacb`），但用户机器上可能还残留着旧的那一份，
 * 所以运行期也要拦住：检测到别人的侧栏就不再重复注入，并在 dataset 里留痕。
 */
function foreignSidebar(): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>(`#${SIDEBAR_ID}`)) {
    if (el !== sidebarEl) return el;
  }
  return null;
}

function ensureSidebar(): void {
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

/**
 * 顶栏收拢 / 画廊宽度自适应。
 * 站点自己只在 768px 以下收拢，769–1060 是死区（导航与搜索区互相挤压、还出横向滚动条）；
 * 这里用两个根级 class 打补丁，返回是否发生了变化，便于调用方决定要不要重排按钮。
 */
/**
 * 把顶栏导航读成 {label, href} 列表。
 *
 * 只取一级 li 里的主链接（`li > a` 或 `li#lang > a`），跳过下拉里的子项 ——
 * 语言下拉是 `#lang-list` 动态填的 30 多个语种，搬进面板会把面板撑爆。
 * 这就是「并入面板」而不是「镜像整棵导航树」的原因。
 */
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
  // 宽屏或用户关掉这一项时要清空：否则面板会一直挂着一份过期的「站内导航」，
  // 而顶栏的 nav 明明已经可见了（重复入口，用户会以为面板里的才是新的）。
  siteNav = compact && settings.ui.navMerge ? collectSiteNav() : [];
  // 宽屏才放开 1060px 上限：窄屏站点自己就是整条视口，加了也没区别，但会让 sticky 计算更抖
  html.classList.toggle('he-fluid', window.innerWidth >= NAV_COMPACT_MAX);
  return changed;
}

function paint(): void {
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
      stats={stats}
      gallery={gallery}
      pageTags={pageTags}
      siteNav={siteNav}
      labelTag={(slug) => tagLabelOf(slug, 'tag', settings.translate)}
      tagPath={(slug) => tagPathOf(slug, settings.translate)}
      kindOf={(slug) => tagKindOf(slug, settings.translate)}
      progress={progress}
      mode={desktop ? 'embedded' : 'drawer'}
      position={anchorPos}
      onPatch={(fn) => {
        settings = fn(settings);
        void saveSettings(settings);
        applySidebarLayout();
        runAll();
        paint();
      }}
      onReplace={(next) => {
        settings = next;
        void saveSettings(settings);
        applySidebarLayout();
        runAll();
        paint();
      }}
      onDownload={() => void startDownload()}
      onCancel={() => void chrome.runtime.sendMessage({ type: 'hitomi-enhancer:cancel-download' }).catch(() => undefined)}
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

  if (!gallery && isDetailPage()) {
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
    // 收拢态下按钮不插了：站点原版的 ☰ 已经被接管成面板入口（hijackDropButton），
    // 顶栏 40px 高、右侧还有搜索按钮，再塞一个中文字条会挤成一团。
    hijackDropButton(drop!);
    return;
  }
  // 宽屏：恢复站点原版 ☰ 的行为，别让上一轮收拢时装的接管函数留在上面
  releaseDropButton();
  navUl!.appendChild(li);
  li.style.cssText = 'display:inline-block;';
  a.style.cssText = 'padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;';
}

/**
 * 收拢态把站点原版的 ☰（三条横杠）接管成面板入口。
 *
 * 为什么不用自己那枚「增强」文字按钮：手机上顶栏只有 40px 高、右侧还要留搜索按钮，
 * 再塞一个中文字条会挤成一团；而且用户的原话是「要原版那三条横杠的按钮展开」——
 * ☰ 是站点自己的视觉语言，38×28 也天然适合手指点。
 *
 * 接管必须抢在站点自己的 click 之前：站点在 .drop-button 上绑了「展开 nav」的处理，
 * 而收拢 + navMerge 时 nav 已经搬进面板，展开它只会得到一条空下拉。用捕获阶段
 * + stopPropagation 把原生行为掐掉，只留我们的 togglePanel。
 */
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

/**
 * 隐藏 iframe 加载扩展 worker 页面（完整 chrome API，含 downloads）：
 * 取图、ZIP 打包、落盘、翻译请求都在这里执行。
 */
function ensureWorker(): void {
  if (document.getElementById('hitomi-enhancer-worker')) return;
  const iframe = document.createElement('iframe');
  iframe.id = 'hitomi-enhancer-worker';
  iframe.src = chrome.runtime.getURL('worker.html');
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

/**
 * 按钮文案必须写进 `#dl-button > h1`。
 * 直接改 `#dl-button.textContent` 会把 h1 抹掉，字号、行高、间距随站点样式一起失效。
 */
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

/**
 * 维护 jQuery UI 的 indeterminate 表现（原站起手 `progressbar({value:false})`）：
 * 根节点 toggleClass('ui-progressbar-indeterminate')，value div 内 append/remove `.ui-progressbar-overlay`。
 * 幂等：节点已存在就不再插第二个。
 */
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

/**
 * 是否处于 indeterminate：原站「开始即 indeterminate，拿到第一个百分比后转 determinate」。
 * 打包阶段（phase==='zipping'）没有页级进度，也算 indeterminate；出错/取消后不再流动。
 */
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

/**
 * 按钮什么时候该让位：运行中，以及结束后的 3 秒结果闪现期。
 * 闪现期也让位是为了不出现「进度条一行 + 按钮一行」两段一样的文案；
 * 闪现收尾后按钮回来，正好接上原站「隐藏进度条、显示 Download」的收尾顺序。
 */
function dlButtonShouldHide(): boolean {
  return !!progress?.active || dlFlashing;
}

/**
 * 把 #dl-button 藏起来，让位给同位置的 #progressbar（用户要的「按钮变成进度条」）。
 * 用 class 控制而不是写内联 display，结束删掉 class 就能还原站点原本的 display。
 */
function syncDlButtonVisibility(hide: boolean): void {
  const btn = document.querySelector<HTMLElement>('#dl-button');
  if (!btn) return;
  if (btn.classList.contains('he-dl-hidden') !== hide) {
    btn.classList.toggle('he-dl-hidden', hide);
  }
}

/**
 * 进度条上的「取消下载」入口，只在运行中存在（非 active 连节点都不留，保证空闲态干净）。
 * 桌面靠 `#progressbar.he-dl-active:hover .he-dl-cancel{display:block}` 出按钮，鼠标移出即消失；
 * 触屏没有 hover，由 hookProgressBar 的「点条即取消」兜底。
 */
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

/**
 * 触屏判定：真机优先看 pointerType，拿不到时回落到 `(hover: none)` 媒体查询。
 * 桌面点击进度条**不**取消（避免误触），只有触屏点条本体才取消。
 */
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
    ? progress.phase === 'zipping'
      ? `${count} 打包中…`
      : count
    : progress.cancelled
      ? '已取消'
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

/**
 * 下载按钮的点击处理器。
 *
 * 为什么放在模块级而不是 hookDlButton 里的闭包：总开关关了再开时
 * hookDlButton 会重新挂一次，闭包版每次都是新函数 → 同一个按钮上叠两个监听，
 * 点一下开始两次下载。函数身份固定后 addEventListener 自己去重。
 *
 * 开关判定也必须在处理器里：teardown 保留了监听（站点不会重建按钮，删了监听
 * 将来没机会重挂），全靠这一行让 OFF 之后点击直通原站。
 */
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
    // 原站是 <a href="…zip">，我们把 href 摘掉改走自己的下载器。
    // 必须有备份：总开关关闭时要把这个链接原样还回去，否则「下载」按钮彻底变成死点击。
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

/**
 * DOM 层清广告残留（DNR 负责拦下载，见 src/shared/ads.ts）。
 * 每轮 runAll 都跑一次：站点会在滚动/交互后继续插广告位，幂等调用开销可忽略。
 */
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

/**
 * 把下载相关注入物还原成站点原样：按钮回来、进度条隐藏、取消按钮/斜条纹/标题提示都清掉。
 * 总开关关闭时调用，保证「关掉扩展 = 页面回到原站」。
 */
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

/**
 * 总开关（settings.enabled）关闭时，把页面上所有注入物撤掉。
 *
 * 用户报的「OFF 关不掉」不是单个开关没生效，而是**撤不干净**：
 * 老版本只删了顶栏按钮和侧栏，其余九类注入物（样式表、根级 class、高亮色、
 * 页数徽章、折叠状态、译文、追加的卡片、下载按钮 href、worker iframe）全都留在页面上。
 * 这里按「谁注入、谁撤」逐项列全，顺序上先撤样式后撤 DOM —— 反过来的话
 * 撤 DOM 的过程中样式还在生效，用户会看到一闪的错位。
 *
 * 每个模块各自可能抛错，所以逐块 try：一处失败不能让后面的还原被跳过，
 * 否则又回到「关了一半」的老问题上。
 */
function teardownExtension(): void {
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

  // 4) 下载按钮：href 还回去、去掉我们挂的 hook 标记与内联样式，
  //    否则「下载」在关闭后依然点了没反应（被 preventDefault 吃掉）。
  const dl = document.querySelector<HTMLElement>('#dl-button');
  if (dl) {
    // href 只还一次：dataset 里有备份就写回并清标记；没有就说明本来就没 href，
    // 此时删标记会让站点自己重画按钮时重新接管（比留着钩子更接近原站）。
    if (dl.dataset.heHref) {
      dl.setAttribute('href', dl.dataset.heHref);
      delete dl.dataset.heHref;
    }
    delete dl.dataset.heHooked;
    dl.style.cursor = '';
    dl.style.userSelect = '';
  }

  // 5) 筛选留下的内联 display：被屏蔽/被筛掉的卡片是 display:none，不清就「关了还在藏」
  document.querySelectorAll<HTMLElement>('.gallery-content > div').forEach((card) => {
    if (card.style.display) card.style.display = '';
  });

  // 6) 根级 class 与调试观测点
  // ☰ 的接管也要还回去：否则关掉扩展后三条横杠点了没反应（站点自己的下拉打不开）
  releaseDropButton();
  html.classList.remove('he-reading', 'he-compact-nav', 'he-fluid', 'he-nav-merged');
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
      // 重新打开时必须把 teardownExtension() 撤掉的那一整套重新装回去，
      // 不能只补侧栏和按钮 —— 少了 worker iframe 就没法下载，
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
    // 顶栏收拢 / 画廊宽度自适应：必须在 injectButton 之前跑，
    // 否则按钮会先按旧的断点挂进（可能隐藏的）nav 里。
    // 返回值只表示「收拢态变了」，但 siteNav 与 navMerge 都可能让面板要重绘，
    // 所以这里无条件 paint() 一次（代价可忽略，面板是 Preact diff）。
    if (applyResponsiveLayout()) injectButton();
    applyAdblock();
    const res = applyFilter(document, settings);
    stats = res.stats;
    lastAllHidden = res.allHidden;

    applyHighlight(document, settings.highlight);
    applyEnhance(document, settings.enhance);
    // 页面标签栏的数据源：必须在 applyEnhance 之后扫（标签折叠/展开都会改 DOM），
    // 且要排在 paint 之前，否则面板拿到的还是上一轮的标签。
    pageTags = collectPageTags(document).map((t) => ({
      ...t,
      label: tagLabelOf(t.slug, t.kind, settings.translate),
    }));
    // 无缝加载：滚到列表底部自动抓下一页并追加（取代旧的滚轮快滑翻页）
    setSeamless(settings.enhance.seamless, settings.enhance.seamlessPages);
    hookReadOnline(settings.enhance.readerOverlay);

    void applyTranslations(document, settings.translate).then(() => {
      // 自动翻译标签表是异步读出来的（`loadAuto()` 在首轮 runAll 之后才落地），
      // 上面算 pageTags 时它可能还是空的 → chip 会停在原始 slug 上。
      // 翻译流程跑完后再补一次文案，词库没收录的标签也能显示机翻译名。
      pageTags = pageTags.map((t) => ({
        ...t,
        label: tagLabelOf(t.slug, t.kind, settings.translate),
      }));
      if (isDesktop() ? settings.ui.sidebarOpen : drawerOpen) paint();
    });

    // 布局自检：放在所有 DOM 改动之后，量到的才是最终几何
    checkCardLayout();

    if ((isDesktop() ? settings.ui.sidebarOpen : drawerOpen)) paint();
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

async function startDownload(): Promise<void> {
  if (!gallery) gallery = await requestGallery(2000);
  if (!gallery) return;

  const useAvif = settings.download.format === 'avif' && gallery.filesAvif.some((f) => f.url);
  const files = (useAvif ? gallery.filesAvif : gallery.files).filter((f) => f.url);
  if (files.length === 0) return;

  await chrome.runtime
    .sendMessage({
      type: 'hitomi-enhancer:start-download',
      title: gallery.title,
      files,
      concurrency: settings.download.concurrency,
      archive: settings.download.archive,
    })
    .catch(() => undefined);
}

// ---------- 消息 / 存储 ----------

chrome.runtime.onMessage.addListener((msg: { type?: string }, _sender, sendResponse) => {
  if (msg?.type === 'hitomi-enhancer:query-gallery') {
    void (async () => {
      if (isDetailPage() && !gallery) gallery = await requestGallery(2000);
      sendResponse({ gallery, stats, isDetail: isDetailPage() });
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

/**
 * 右键菜单的目标 URL。
 *
 * 优先用右键点到的那个标签链接；点空白处时退化成「当前页的代表标签」——
 * 列表页取第一张卡片的第一个标签，详情页优先取系列（parody），没有就取第一个标签。
 */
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
  if (changes.downloadProgress) {
    progress = (changes.downloadProgress.newValue as DownloadProgress | undefined) ?? null;
    syncDlButtonLabel();
    syncPageProgress();
  }
  if (changes.settings) {
    settings = normalizeSettings(changes.settings.newValue);
    runAll();
    applySidebarLayout();
  }
  // 工具栏面板（popup）里的「在页面上打开设置面板」：popup 没有权限直接操作我们的
  // Shadow DOM，只能写一个时间戳键，由这条监听负责真正 toggle。
  // 用时间戳而不是布尔：连点两次要都能生效，布尔第二次就变成「没变化」了。
  if (changes['ui:openPanelAt']) {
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
  const cfg = await chrome.storage.local.get('downloadProgress');
  progress = (cfg.downloadProgress as DownloadProgress | undefined) ?? null;
  // 上次会话残留的完成态不该在页面打开时闪一遍「已取消 / 下载完成 ✓」
  dlLastSig = progressSignature();

  void chrome.runtime
    .sendMessage({ type: 'hitomi-enhancer:window-id' })
    .then((r) => {
      cachedWindowId = (r as { windowId?: number } | undefined)?.windowId ?? null;
    })
    .catch(() => undefined);

  // 总开关关着时不要注入任何东西。
  // 老版本 main() 是无条件 inject 一串再跑 runAll() 的，runAll() 里那句
  // 「if (!settings.enabled) teardown」只能删掉它自己知道的那几样，
  // 于是页面上永远留着顶栏按钮、侧栏与两张样式表 —— 这就是「OFF 关不掉」。
  // 顺带把 installTagPicker 也放到开关之后：拾取器是常驻捕获监听，
  // 关着还装上去，用户点标签仍会被它拦下来（pickSettings 为 null 时会直通，
  // 但白挂一个 capture 监听没有意义）。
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
  const mo = new MutationObserver(() => {
    if (scheduled) return;
    // 关着时不要排定时器：站点在列表页一直在改 DOM，
    // 排了也不会做事，只是白白每秒被唤醒几十次。
    if (!settings.enabled) return;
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
      if (!gc) return;
      const count = gc.children.length;
      if (count === lastCardCount) return;
      lastCardCount = count;
      resetPages();
      runAll();
    }, 250);
  });
  mo.observe(document.body, { childList: true, subtree: true });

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
      // ☰ 是收拢态的入口，点它属于「开/关」而不是「点到外面」——
      // 不排除的话 togglePanel 先开、这条再关，表现为点了没反应。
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
// `loadSettings()` 又要等一次 chrome.storage.local.get（实测 200ms 上下）——
// 这 200ms 里旧代码一条监听都没有，点下去就是一次原生 reader 跳转，
// 用户看到的就是「有时会加载到原生阅读」。这里先按默认配置注册 capture 监听，
// 等 settings 到位后 runAll() 里的 hookReadOnline() 再用真实配置覆盖。
// 顺序要紧：取数函数必须先接上，否则 primeReaderHook() 里消费 guard 留下的那次 pending 点击时
// 会拿到 null 而直接退回原生 reader（这正是「有时加载到原生阅读」的第二条路径）。
setGalleryGetter(() => requestGallery(1500));
primeReaderHook();

/**
 * 列表页的「角色」行是异步插进来的（站点自己不渲染，靠 galleries/<id>.js 里的 characters）。
 * 插完必须补一次上色 + 翻译，否则新链接既没颜色也是英文原文。
 */
setCharsRefresh(() => {
  try {
    applyHighlight(document, settings.highlight);
    void applyTranslations(document, settings.translate).then(() => {
      if (isDesktop() ? settings.ui.sidebarOpen : drawerOpen) paint();
    });
  } catch (e) {
    console.warn('[hitomi-enhancer] 角色行补色失败', e);
  }
});

void main();
