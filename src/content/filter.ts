import type { PageStats, Settings } from '../shared/types';
import { loadSettings, saveSettings } from '../shared/settings';

const CARD_SELECTOR =
  '.gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime';

const TYPE_KEYS = ['dj', 'manga', 'acg', 'cg', 'imageset', 'anime'];

const SLUG_RE = /\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;

export interface CardInfo {
  el: HTMLElement;
  type: string;
  language: string;
  slugs: string[];
  pages: number;
}

function decode(s: string): string {
  try {
    return decodeURIComponent(s).toLowerCase();
  } catch {
    return s.toLowerCase();
  }
}

/** 一个卡片上所有可用于匹配的标识：裸名 + kind:name */
export function slugsOf(card: HTMLElement): string[] {
  const out = new Set<string>();
  card.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
    const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
    if (!m) return;
    const kind = m[1].toLowerCase();
    const name = decode(m[2]);
    out.add(name);
    out.add(`${kind}:${name}`);
    if (kind === 'tag' && name.includes(':')) out.add(name.slice(name.indexOf(':') + 1));
  });
  return [...out];
}

export function readCard(card: HTMLElement): CardInfo {
  const type = TYPE_KEYS.find((t) => card.classList.contains(t)) ?? '';
  const langLink = card.querySelector<HTMLAnchorElement>('a[href^="/index-"]');
  const language = langLink ? (/\/index-(.+)\.html/.exec(langLink.getAttribute('href') ?? '')?.[1] ?? '') : '';
  const pages = Number(card.dataset.hePages) || 0;
  return { el: card, type, language, slugs: slugsOf(card), pages };
}

function hitList(slug: string, list: string[]): boolean {
  if (list.includes(slug)) return true;
  const bare = slug.includes(':') ? slug.slice(slug.indexOf(':') + 1) : slug;
  return list.includes(bare);
}

/** 单条表达式匹配：支持 a & b | c */
export function exprMatch(expr: string, candidates: string[]): boolean {
  return expr
    .split('|')
    .some((group) =>
      group
        .split('&')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean)
        .every((term) => candidates.some((c) => c === term || c.endsWith(':' + term)))
    );
}

/** 命中屏蔽标签？与筛选开关无关，独立判定 */
function isBlocked(info: CardInfo, blocked: string[]): boolean {
  if (blocked.length === 0) return false;
  // exprMatch 让屏蔽项也支持 `a & b` / `a | b`（与喜好/厌恶同一套语法）；
  // hitList 兜住 `kind:name` 与裸名互相匹配的情况。
  return hitList2(info.slugs, blocked) || blocked.some((e) => exprMatch(e, info.slugs));
}

function hitList2(slugs: string[], list: string[]): boolean {
  return slugs.some((sl) => hitList(sl, list));
}

function keepCard(info: CardInfo, s: Settings['filter']): boolean {
  if (s.types.length > 0 && !s.types.includes(info.type)) return false;
  // 语言识别失败时不过滤，避免误杀
  if (s.languages.length > 0 && info.language && !s.languages.includes(info.language)) return false;
  if (info.pages > 0) {
    if (s.minPages > 0 && info.pages < s.minPages) return false;
    if (s.maxPages > 0 && info.pages > s.maxPages) return false;
  }
  // 旧配置路径（blacklist 已废弃，迁移后恒为空；留着以防外部直接构造 settings）
  if (s.blacklist.length > 0 && info.slugs.some((sl) => hitList(sl, s.blacklist))) return false;
  return true;
}

export interface ApplyResult {
  stats: PageStats;
  hidden: number;
  allHidden: boolean;
}

export function applyFilter(root: ParentNode, settings: Settings): ApplyResult {
  const cards = [...root.querySelectorAll<HTMLElement>(CARD_SELECTOR)];
  const s = settings.filter;
  const blocked = settings.highlight?.blocked ?? [];
  lastFilterSettings = settings;
  const stats: PageStats = { total: cards.length, visible: 0, types: {}, languages: {} };
  let hidden = 0;

  cards.forEach((card) => {
    const info = readCard(card);
    if (info.type) stats.types[info.type] = (stats.types[info.type] ?? 0) + 1;
    if (info.language) stats.languages[info.language] = (stats.languages[info.language] ?? 0) + 1;

    // 屏蔽标签不受「启用筛选」开关影响 —— 它属于高亮体系，用户加进屏蔽就该生效
    // 标题命中屏蔽词也要藏卡：用户填的关键字可能只出现在作品名里（标签里没有）
    const keep =
      !isBlocked(info, blocked) && !titleBlocked(card, blocked) && (!s.enabled || keepCard(info, s));
    const nextDisplay = keep ? '' : 'none';
    if (card.style.display !== nextDisplay) card.style.display = nextDisplay;
    if (keep) stats.visible++;
    else hidden++;
  });

  return { stats, hidden, allHidden: cards.length > 0 && stats.visible === 0 };
}

/**
 * 页数过滤为什么需要这个：`card.dataset.hePages` 是 enhance.ts 的 `setBadge()`
 * 在**异步** `fetch-pages` 回来后才写的，而 `runAll()` 里 `applyFilter()` 先于
 * `applyEnhance()` 跑 —— 首轮过滤时页数全是 0，`keepCard()` 里 `info.pages > 0`
 * 整段跳过，于是「页数区间」形同虚设。这里让 enhance 在写完页数后回调一次，
 * 用节流合并成一批重过滤，避免每来一页就全量扫一遍 DOM。
 */
const REFILTER_MS = 250;
let lastFilterSettings: Settings | null = null;
let refilterTimer = 0;

export function scheduleRefilter(): void {
  const s = lastFilterSettings?.filter;
  // 没设区间就完全不用重扫
  if (!s || (s.minPages <= 0 && s.maxPages <= 0)) return;
  if (refilterTimer) return;
  refilterTimer = window.setTimeout(() => {
    refilterTimer = 0;
    const cur = lastFilterSettings;
    if (!cur) return;
    applyFilter(document, cur);
    // 过滤后可见卡片变了，侧栏统计要跟上
    try {
      document.documentElement.dataset.heRefilter = String(Date.now());
    } catch {
      /* 观测点失败无所谓 */
    }
  }, REFILTER_MS);
}

// ---------- 标签选择器（网页上点标签即收藏/屏蔽） ----------

const TAG_LINK_SELECTOR =
  '.relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a';

/** applyHighlight 每次都会带最新的 highlight 设置，这里留一份给点击处理用 */
let pickSettings: Settings['highlight'] | null = null;
let pickerInstalled = false;
let pickBusy = false;

function tagSlugOf(a: HTMLAnchorElement): { slug: string; kind: string; name: string } | null {
  const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
  if (!m) return null;
  const kind = m[1].toLowerCase();
  const name = decode(m[2]);
  // 收藏/屏蔽列表里存「裸名」，与面板手输的格式一致
  return { slug: name, kind, name };
}

function flashTag(a: HTMLElement): void {
  a.classList.add('he-pick-flash');
  window.setTimeout(() => a.classList.remove('he-pick-flash'), 320);
}

async function onPickClick(e: MouseEvent): Promise<void> {
  const mode = pickSettings?.picking ?? 'off';
  if (mode === 'off' || pickBusy) return;
  const target = e.target as Element | null;
  const a = target?.closest?.<HTMLAnchorElement>(TAG_LINK_SELECTOR);
  if (!a) return;
  const info = tagSlugOf(a);
  if (!info) return;
  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

  pickBusy = true;
  try {
    const cur = await loadSettings();
    const key = mode === 'favorite' ? 'favorite' : mode === 'disliked' ? 'disliked' : 'blocked';
    const list = [...cur.highlight[key]];
    const at = list.indexOf(info.slug);
    if (at >= 0) list.splice(at, 1);
    else list.push(info.slug);
    const next: Settings = {
      ...cur,
      highlight: { ...cur.highlight, [key]: list } as Settings['highlight'],
    };
    await saveSettings(next);
    pickSettings = next.highlight;
    applyHighlight(document, next.highlight);
    flashTag(a);
  } catch (err) {
    console.warn('[hitomi-enhancer] 标签拾取失败', err);
  } finally {
    pickBusy = false;
  }
}

export function installTagPicker(): void {
  if (pickerInstalled) return;
  pickerInstalled = true;
  // 捕获阶段：必须抢在站点自己的跳转处理之前
  document.addEventListener('click', (e) => void onPickClick(e), true);
}

export function markPicking(mode: Settings['highlight']['picking']): void {
  document.documentElement.dataset.hePicking = mode;
  const on = mode !== 'off';
  document.querySelectorAll<HTMLElement>(TAG_LINK_SELECTOR).forEach((a) => {
    a.classList.toggle('he-pick', on);
    a.classList.toggle('he-pick-fav', mode === 'favorite');
    a.classList.toggle('he-pick-dis', mode === 'disliked');
    a.classList.toggle('he-pick-blk', mode === 'blocked');
    // 桌面端拖拽：`<a>` 本来就原生可拖（拖出来的是它的 href），
    // 面板按 URL 解析 slug 即可，这里不需要额外挂 draggable/dragstart。
  });
}

const HL_CLASS = ['he-fav', 'he-dis', 'he-blk'];

/**
 * 标签锚点的作用域选择器（高亮着色与「页面标签栏」统计共用一份，避免两边漂移）。
 *
 * 为什么按「容器」而不按 `.gallery-content` 划：
 *  - 列表页标签在卡片内 `.relatedtags`；
 *  - 详情页「相关作品」是 `TABLE.dj-desc > TD.relatedtags`（在 `.dj-content` 之下）；
 *  - 详情页「主信息表」`DIV.gallery-info > TABLE > TR > TD` 里的标签**不在**
 *    `#related-content` 里（实测 `giInsideRc:false`），而且 `ul` 的 class 是
 *    `tags` / `comma-list` 而不是 `relatedtags`。
 * 以前圈 `.gallery-content` 前缀时详情页整片标签被排除；只写 `.relatedtags` 时
 * 主信息表的 Tags 行与系列行又被漏掉 —— 这就是「详情页标签不高亮」的真正原因。
 *
 * 用 `ul.tags` / `ul.comma-list` 限定，天然排掉同表里的 `#type`（类型）与
 * `#language`（语言）两行 —— 那两个是导航链接，不该按喜好上色。
 */
const TAG_SCOPE_CONTAINERS =
  '.relatedtags, .artist-list, .series-list, #related-content, ' +
  '.gallery-info ul.tags, .gallery-info ul.comma-list, ' +
  // 角色行（ul#characters）也是 ul.tags，已被上一条覆盖；这里补列表页扩展插进来的角色行
  '.dj-desc .he-chars';

const TAG_SCOPE = TAG_SCOPE_CONTAINERS.split(', ')
  .map((c) => `${c} a`)
  .join(', ');

/**
 * 作品标题的锚点（用户指定：`作品/html/body/div[1]/div[5]/div[1]/h1/a`）。
 *
 * 列表卡片是 `.gallery-content > div > h1.lillie > a`；详情页标题是 `#gallery-brand > a`。
 * 两处都是「作品名」，都该参与高亮。**不含译文 span**（`.he-tr-title` 在 h1 里、不在 a 里，
 * 所以按 a 取 textContent 只会拿到原文，正合适 —— 用户填的关键字多半是原文）。
 */
const TITLE_SCOPE = '.gallery-content > div > h1.lillie > a, #gallery-brand > a';

export function applyHighlight(root: ParentNode, s: Settings['highlight']): void {
  pickSettings = s;
  const nodes = root.querySelectorAll<HTMLAnchorElement>(TAG_SCOPE);

  // 拾取模式的视觉提示每轮都要重挂（MutationObserver 会重建卡片）
  markPicking(s.picking ?? 'off');

  const blocked = s.blocked ?? [];
  if (s.favorite.length === 0 && s.disliked.length === 0 && blocked.length === 0) {
    nodes.forEach((a) => a.classList.remove(...HL_CLASS));
    root.querySelectorAll<HTMLElement>(TITLE_SCOPE).forEach((a) => a.classList.remove(...HL_CLASS));
    return;
  }

  nodes.forEach((a) => {
    const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
    if (!m) return;
    const kind = m[1].toLowerCase();
    const name = decode(m[2]);
    const cands = [name, kind === 'tag' && name.includes(':') ? name.slice(name.indexOf(':') + 1) : name];

    const blk = blocked.some((e) => exprMatch(e, cands));
    const dis = s.disliked.some((e) => exprMatch(e, cands));
    const fav = s.favorite.some((e) => exprMatch(e, cands));

    // 优先级：屏蔽 > 厌恶 > 收藏（同一标签命中多个时只呈现最高优先级那个）
    a.classList.toggle('he-blk', blk);
    a.classList.toggle('he-dis', !blk && dis);
    a.classList.toggle('he-fav', !blk && !dis && fav);
    if (blk || dis || fav) a.title = a.title || a.textContent?.trim() || '';
  });

  applyTitleHighlight(root, s);
}

/**
 * 作品标题也参与高亮 / 屏蔽（用户要求把 `.visual-title > h1 > a` 纳入可高亮范围）。
 *
 * 标题不是标签：它是一整串自由文本（`Dekapai Megane Chin Ochi Hon (Heaven Burns Red) [Digital]`）。
 * 所以不能用 `exprMatch` 的「等值 / 后缀」语义，改成**子串包含**：
 * 用户填 `heaven burns red` 就命中所有标题里含这串字的作品。
 *
 * 三档语义与标签一致：屏蔽 = 划线灰底并且**隐藏整张卡**（由 `applyFilter` 用 `slugs` 单独判，
 * 这里只管上色；标题里的关键字命中屏蔽时也要藏卡，见 `titleBlocked()`）。
 */
function applyTitleHighlight(root: ParentNode, s: Settings['highlight']): void {
  const titles = root.querySelectorAll<HTMLElement>(TITLE_SCOPE);
  if (titles.length === 0) return;
  const fav = s.favorite ?? [];
  const dis = s.disliked ?? [];
  const blk = s.blocked ?? [];
  titles.forEach((a) => {
    const text = (a.textContent ?? '').toLowerCase();
    if (!text) return;
    const hit = (list: string[]): boolean =>
      list.some((e) => {
        // 表达式（`a & b`）在标题上没有意义：拆成单词逐个包含判断，等价于「全都要出现」
        const parts = e
          .toLowerCase()
          .split('|')
          .map((g) => g.split('&').map((t) => t.trim()).filter(Boolean));
        return parts.some((group) => group.length > 0 && group.every((t) => text.includes(t)));
      });
    const isBlk = hit(blk);
    const isDis = !isBlk && hit(dis);
    const isFav = !isBlk && !isDis && hit(fav);
    a.classList.toggle('he-blk', isBlk);
    a.classList.toggle('he-dis', isDis);
    a.classList.toggle('he-fav', isFav);
  });
}

/** 标题里命中屏蔽词 → 整张卡隐藏（由 applyFilter 调用） */
export function titleBlocked(card: HTMLElement, blocked: string[]): boolean {
  if (blocked.length === 0) return false;
  const a = card.querySelector<HTMLElement>(TITLE_SCOPE);
  const text = (a?.textContent ?? '').toLowerCase();
  if (!text) return false;
  return blocked.some((e) =>
    e
      .toLowerCase()
      .split('|')
      .map((g) => g.split('&').map((t) => t.trim()).filter(Boolean))
      .some((group) => group.length > 0 && group.every((t) => text.includes(t)))
  );
}

/**
 * 扫出当前页面出现的所有标签，供面板「页面标签栏」渲染。
 *
 * 列表页取全部已渲染卡片（含无缝加载追加的）的标签链接并集并计次；
 * 详情页取该作品自己的标签（`#related-content` / `.artist-list` / `.series-list`）。
 * 面板不碰 DOM，只吃这份数据，所以这里统一把 `kind` 与出现次数算好。
 *
 * 译名不在这里查表 —— content 侧拿不到词库时不该拖慢面板渲染，
 * 由调用方（index.tsx）用已经在内存里的 `ehtagLookup` 补齐 `label`。
 */
export function collectPageTags(root: ParentNode = document): Array<{ slug: string; kind: string; count: number }> {
  const out = new Map<string, { slug: string; kind: string; count: number }>();
  root.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
    const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
    if (!m) return;
    const kind = m[1].toLowerCase();
    const name = decode(m[2]);
    if (!name) return;
    // 只收真正展示标签的容器，避免把顶栏导航 / 分页链接也算进来。
    // 与 applyHighlight 共用 TAG_SCOPE：否则会出现「页面上色了、面板里没有」的错位。
    if (!a.closest(TAG_SCOPE_CONTAINERS)) return;
    const cur = out.get(name);
    if (cur) cur.count += 1;
    else out.set(name, { slug: name, kind, count: 1 });
  });
  return [...out.values()].sort((x, y) => y.count - x.count || x.slug.localeCompare(y.slug));
}

export const PAGE_CSS = `
/* 高亮/屏蔽配色与站点保持同一基调：站点的按钮是 #53617b / #29313e 这类低饱和深色，
   所以这里不用 GitHub 那种亮绿亮红（#3fb950 / #f85149 太刺眼），改成同明度的墨绿与暗红。 */
.he-fav{background-color:#4a7c59 !important;color:#fff !important}
.he-fav:hover{background-color:#3d6849 !important}
.he-dis{background-color:#8f3a3a !important;color:#fff !important}
.he-dis:hover{background-color:#7a2f2f !important}
/* 屏蔽：比厌恶更沉，深灰底 + 删除线，一眼能区分「只是不喜欢」和「直接不看」 */
.he-blk{background-color:#5b6472 !important;color:#dfe4ea !important;text-decoration:line-through !important}
.he-blk:hover{background-color:#4a5260 !important}
/* 标题高亮：标题是细长一行，整块铺色太重，改成「左侧色条 + 轻微底色」。
   用 box-shadow 画内嵌色条而不是 border-left —— 后者会把文字往右挤，标题会跟缩略图错位。 */
.gallery-content h1.lillie > a.he-fav,
#gallery-brand > a.he-fav{box-shadow:inset 3px 0 0 #4a7c59;background-color:rgba(74,124,89,.22) !important;color:#fff !important}
.gallery-content h1.lillie > a.he-dis,
#gallery-brand > a.he-dis{box-shadow:inset 3px 0 0 #8f3a3a;background-color:rgba(143,58,58,.22) !important;color:#fff !important}
.gallery-content h1.lillie > a.he-blk,
#gallery-brand > a.he-blk{box-shadow:inset 3px 0 0 #5b6472;background-color:rgba(91,100,114,.28) !important;color:#dfe4ea !important;text-decoration:line-through !important}
/* 标签拾取模式：标签变成可点状态，墨绿=收藏、暗红=厌恶、深灰=屏蔽 */
.he-pick{cursor:crosshair;outline:1px dashed #9aa4b2;outline-offset:2px;border-radius:3px}
.he-pick-fav{outline-color:#4a7c59}
.he-pick-dis{outline-color:#8f3a3a}
.he-pick-blk{outline-color:#5b6472}
.he-pick:hover{outline-width:2px}
.he-pick-flash{animation:he-pick-flash .32s ease-out}
@keyframes he-pick-flash{from{transform:scale(1.12)}to{transform:scale(1)}}
/* 页数徽章：列表页与详情页统一成「(N)」前缀、统一放在标题文字之前，
   视觉上并入标题，不再用蓝色胶囊（蓝色块会让标题行显得突兀） */
.he-pages,.he-detail-pages{display:inline;margin-right:6px;font-style:normal;font-weight:400;opacity:.72;font-variant-numeric:tabular-nums;vertical-align:baseline}
.he-jump{width:62px;margin-left:8px;padding:2px 6px;border:1px solid #d0d7de;border-radius:5px;font-size:12px}
/* 列表标题自动换行（对齐 430203 的行为） */
.gallery-content > div > h1.lillie{white-space:normal}
#gallery-brand{white-space:normal;word-break:break-word}
/* 标签折叠切换器 */
.he-tag-toggle a{cursor:pointer;font-weight:600;color:#30425f}
.he-tag-toggle a:hover{text-decoration:underline}
/* #progressbar 的外观完全由 content/index.tsx 的 injectPageStyle() 负责（jQuery-UI 同构 + 原站配色），
   这里不要再写任何 #progressbar / .he-track / .he-fill / .he-text 规则，避免两处 CSS 互相覆盖。 */
/* 注意：这里曾经有一条 .gallery-content .dj-img1{display:flex} 想给封面做垂直居中，
   但站点的 .dj-img1 是 position:absolute 的层叠封面（.dj-img2 做书页错位效果），
   改成 flex 会重新布局其绝对定位子元素，导致封面被顶起、跨卡片溢出。
   封面渲染一律交回站点自己负责，扩展不再干预。 */
/* ---------- 列表卡封面几何加固（v0.6.3） ----------
   为什么加这一段：用户环境里出现过「封面铺开约 694px、跨 3 张卡、后面卡片的标题色带
   整体右移 460px」的错位（截图取证见 需求-三缺陷修复-v0.6.3.md）。扩展自身在干净
   profile 下 22 个宽度 + 无缝加载 200 张卡都复现不出来，判读是外部样式把封面的定位
   上下文打掉了 —— 站点的封面集群全靠「.dj-img-cont 是 300×220 的绝对定位盒、
   .dj-img1/2/back 绝对定位锚在它上面」这一条链条，任何一环被改成 static/auto，
   封面就会按图片原始尺寸铺开并压住 h1 与信息表。

   所以这里只钉「定位方式 + 容器宽高 + 取消浮动」三件事：
   - 不钉 left/right/top 的具体值 —— 站点用它们做层叠错位，写死会破坏视觉效果；
   - 绝不加 overflow:hidden —— 站点有 .dj-img-cont:has(.dj-img2:hover) > .dj-img1{right:-100px}
     的悬停滑出效果，裁掉就不是原站行为了。
   实测（干净环境）：加这三条前后，前 3 张卡的 h1 位置/卡片高度/封面包围盒逐字段一致，
   即不改变正常渲染；人为把封面改成 static / 把容器改成 auto 的四种破坏都能被还原。 */
.gallery-content > div{position:relative !important}
.gallery-content .dj-img-cont{position:absolute !important;width:300px !important;height:220px !important;float:none !important;display:block !important}
.gallery-content .dj-img1,.gallery-content .cg-img1,.gallery-content .anime-img1,.gallery-content .imageset-img1,.gallery-content .dj-img2,.gallery-content .cg-img2,.gallery-content .imageset-img2,.gallery-content .anime-img2,.gallery-content .dj-img-back{position:absolute !important;display:block !important;float:none !important}
/* 阅读页：图片宽度自适应并居中，修掉站点 calc(100% - 41px) 造成的横向裁切 */
#comicImages img{max-width:100%;height:auto;display:block;margin:0 auto}
/* ---------- 在线阅读浮层 ---------- */
.he-reader{position:fixed;inset:0;z-index:2147483646;background:#111;display:none;flex-direction:column}
.he-reader.on{display:flex}
.he-reading{overflow:hidden !important}
.he-reader-bar{display:flex;align-items:center;gap:12px;padding:8px 14px;background:rgba(20,26,36,.96);color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif;flex:0 0 auto}
.he-reader-title{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.he-reader-count{opacity:.75;font-variant-numeric:tabular-nums}
.he-reader-x{background:none;border:0;color:#e6ebf2;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}
.he-reader-stage{flex:1;display:flex;align-items:center;justify-content:center;overflow:auto;cursor:pointer}
.he-reader-img{max-width:100%;max-height:100%;object-fit:contain;user-select:none}
.he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s}
.he-reader:hover .he-reader-nav{opacity:1}
.he-reader-nav:hover{background:rgba(0,0,0,.6)}
.he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.he-reader-nav:disabled{opacity:0 !important;pointer-events:none}
@media (max-width:768px){
  .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.5}
}
`;

export function injectPageCss(): void {
  if (document.getElementById('hitomi-enhancer-css')) return;
  const style = document.createElement('style');
  style.id = 'hitomi-enhancer-css';
  style.textContent = PAGE_CSS;
  document.head.appendChild(style);
}

/** 判定「标题被挤走」的阈值：h1 盒左边界比卡片左边界多出这么多像素就算异常 */
const LAYOUT_TOLERANCE_PX = 40;

/**
 * 布局自检（v0.6.3 加的）。
 *
 * 为什么需要：列表页出现过「封面铺开、标题色带被推到右边」的错位，但扩展自身在干净
 * profile 下复现不出来 —— 真凶是环境里的别的东西。用户不会开 F12，发现问题时也只能
 * 说「排版乱了」，没法定位。这里在每轮 runAll 后量一次前几张卡，把诊断写进
 * documentElement.dataset.heLayoutWarn（只在 F12 可见，不打扰界面），用户下次一句话
 * 反馈就能拿到具体数字。
 *
 * 只量前 3 张：错位一旦发生是全局性的（同一套样式影响所有卡），量更多没有额外信息，
 * 反而在 200 张卡的无缝列表里白跑循环。
 */
export function checkCardLayout(): void {
  try {
    const html = document.documentElement;
    const cards = [...document.querySelectorAll<HTMLElement>(CARD_SELECTOR)].slice(0, 3);
    if (cards.length === 0) {
      delete html.dataset.heLayoutWarn;
      return;
    }
    const warns: string[] = [];
    cards.forEach((card, i) => {
      const h1 = card.querySelector<HTMLElement>('h1.lillie');
      if (!h1) return;
      const cardRect = card.getBoundingClientRect();
      const h1Rect = h1.getBoundingClientRect();
      const offset = Math.round(h1Rect.left - cardRect.left);
      // h1 正常是整卡宽、与卡片左边界齐平（padding-left 只是内缩文字，盒子本身不缩）
      if (offset > LAYOUT_TOLERANCE_PX) warns.push(`#${i} h1偏移${offset}px`);
      // 站点只有 .dj-img-cont 这一个封面包（cg/anime/imageset 复用它，靠子元素的类区分形态）
      const conts = card.querySelectorAll('.dj-img-cont').length;
      if (conts > 1) warns.push(`#${i} 封面容器${conts}个`);
    });
    if (warns.length > 0) html.dataset.heLayoutWarn = warns.join(' | ');
    else delete html.dataset.heLayoutWarn;
  } catch {
    /* 观测点失败不影响主流程 */
  }
}
