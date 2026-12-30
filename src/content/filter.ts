import type { PageStats, Settings } from '../shared/types';
import { loadSettings, saveSettings } from '../shared/settings';
import { isTitleEntry, titleEntryOf, titleTextOf } from '../shared/titlekey';
import { titleKeywordVariants } from './translate';

const CARD_SELECTOR =
  '.gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime';

const TYPE_KEYS = ['dj', 'manga', 'acg', 'cg', 'imageset', 'anime'];

/** 被筛选/屏蔽隐藏的卡片类名。必须与 PAGE_CSS 里的 .gallery-content > .he-filtered 一致：
 *  手机端卡片样式带 display:flex !important，只写内联 display:none 会被盖掉。 */
const FILTERED_CLASS = 'he-filtered';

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

/** 单条表达式匹配：a & b | c；忽略空分支，避免单独的 | 意外匹配全部卡片。 */
export function exprMatch(expr: string, candidates: string[]): boolean {
  const groups = expr
    .split('|')
    .map((group) => group.split('&').map((term) => term.trim()))
    .filter((group) => group.length > 0 && group.every(Boolean))
    .map((group) => group.map((term) => term.toLowerCase()));
  return groups.some((group) => group.every((term) => candidates.some((c) => c === term || c.endsWith(':' + term))));
}

function currentTagSearchSlug(): string | null {
  const match = /^\/tag\/(.+?)-all\.html$/i.exec(location.pathname);
  if (!match) return null;
  return decode(match[1]);
}

function isTagSearchRule(rule: string, slug: string): boolean {
  return !isTitleEntry(rule) && !/[&|]/.test(rule) && exprMatch(rule, [slug, 'tag:' + slug]);
}

/** 命中屏蔽标签？专门搜索被屏蔽标签时保留结果，便于继续查看和拾取作者/关联标签。 */
function isBlocked(info: CardInfo, blocked: string[], searchSlug: string | null): boolean {
  if (blocked.length === 0) return false;
  const active = searchSlug ? blocked.filter((rule) => !isTagSearchRule(rule, searchSlug)) : blocked;
  return hitList2(info.slugs, active) || active.some((e) => exprMatch(e, info.slugs));
}


function hitList2(slugs: string[], list: string[]): boolean {
  return slugs.some((sl) => hitList(sl, list));
}

/** 这张卡实际适用的页数区间：类型有单独设置就用它，否则用全局。 */
export function pageRangeOf(s: Settings['filter'], type: string): { min: number; max: number } {
  const own = type ? s.pagesByType?.[type] : undefined;
  if (own && (own.min > 0 || own.max > 0)) return own;
  return { min: s.minPages, max: s.maxPages };
}

function keepCard(info: CardInfo, s: Settings['filter']): boolean {
  if (s.types.length > 0 && !s.types.includes(info.type)) return false;
  // 语言识别失败时不过滤，避免误杀
  if (s.languages.length > 0 && info.language && !s.languages.includes(info.language)) return false;
  if (info.pages > 0) {
    const { min, max } = pageRangeOf(s, info.type);
    if (min > 0 && info.pages < min) return false;
    if (max > 0 && info.pages > max) return false;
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
  const searchSlug = currentTagSearchSlug();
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
      !isBlocked(info, blocked, searchSlug) && !titleBlocked(card, blocked) && (!s.enabled || keepCard(info, s));
    // 用 class 承载「隐藏」而不是只写内联 display：手机端卡片样式里有
    // 「.gallery-content > div{display:flex !important}」，作者样式表的 !important 会盖掉内联声明，
    // 只看内联会以为筛掉了、页面其实照样显示（见 PAGE_CSS 里 .he-filtered 的注释）。
    // 内联仍写一份：总开关关闭 / 别的脚本读 style.display 时行为不变。
    if (keep) card.classList.remove(FILTERED_CLASS);
    else card.classList.add(FILTERED_CLASS);
    const nextDisplay = keep ? '' : 'none';
    if (card.style.display !== nextDisplay) card.style.display = nextDisplay;
    if (keep) stats.visible++;
    else hidden++;
  });

  return { stats, hidden, allHidden: cards.length > 0 && stats.visible === 0 };
}

// 页数过滤为什么需要这个：`card.dataset.hePages` 是 enhance.ts 的 `setBadge()` 在**异步** `fetch-pages` 回来后才写的，
// 而 `runAll()` 里 `applyFilter()` 先于 `applyEnhance()` 跑 —— 首轮过滤时页数全是 0，`keepCard()` 里 `info.pages > 0` 整段跳过，
// 于是「页数区间」形同虚设。
// 这里让 enhance 在写完页数后回调一次，用节流合并成一批重过滤，避免每来一页就全量扫一遍 DOM。
const REFILTER_MS = 250;
let lastFilterSettings: Settings | null = null;
let refilterTimer = 0;
/** 重过滤后的回调：由 index.tsx 注入，用来同步侧栏统计并重绘面板 */
let onRefilter: ((res: ApplyResult) => void) | null = null;

/** 让 index.tsx 接住「页数回填后重过滤」的结果，否则面板上的「显示 N / M」永远是首轮那个数 */
export function setRefilterListener(fn: (res: ApplyResult) => void): void {
  onRefilter = fn;
}

export function scheduleRefilter(): void {
  const s = lastFilterSettings?.filter;
  // 没设任何区间（全局 + 类型覆盖都为空）就完全不用重扫
  if (!s) return;
  const anyTyped = Object.values(s.pagesByType ?? {}).some((v) => v && (v.min > 0 || v.max > 0));
  if (s.minPages <= 0 && s.maxPages <= 0 && !anyTyped) return;
  if (refilterTimer) return;
  refilterTimer = window.setTimeout(() => {
    refilterTimer = 0;
    const cur = lastFilterSettings;
    if (!cur) return;
    const res = applyFilter(document, cur);
    // 过滤后可见卡片变了，侧栏统计要跟上
    try {
      // 回写结果：不回写时「页数一到位就隐藏了卡片，但面板还写着 显示 25 / 25」，
      // 用户看到的就是「页数筛选没生效」——实际过滤是对的，只是数字没更新。
      onRefilter?.(res);
      document.documentElement.dataset.heRefilter = String(Date.now());
    } catch {
      /* 观测点失败无所谓 */
    }
  }, REFILTER_MS);
}

// ---------- 标签选择器（网页上点标签即收藏/屏蔽） ----------

const TAG_LINK_SELECTOR =
  '.relatedtags a, .artist-list a, .series-list a, #related-content a, #artists a, ' +
  '.gallery-info ul.tags a, .gallery-info ul.comma-list a, .gallery-info #groups a';

// 可拾取的「作品标题」锚点（拾取模式与拖拽源都用它）。
// 用户要求「指定画廊（高亮或屏蔽标题）也能加入/拖入收藏或厌恶栏」：之前 `markPicking()` 只给标签链接加 `.he-pick`，
// 标题在网页上完全没有拾取入口 —— 点了没反应，看上去就是「功能没生效」。
const TITLE_PICK_SELECTOR = '.gallery-content > div > h1.lillie > a, #gallery-brand > a';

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
  // 标签链接优先；不是标签就看是不是作品标题（两条语义不同的条目，见 titlekey.ts）
  const titleA = a ? null : target?.closest?.<HTMLAnchorElement>(TITLE_PICK_SELECTOR);
  if (!a && !titleA) return;

  let slug: string | null = null;
  if (a) {
    const info = tagSlugOf(a);
    if (info) slug = info.slug;
  } else if (titleA) {
    // 标题的「slug」= `title:` + 去空白后的完整标题文本。先取 clone 再剔掉译文 span 与页数徽章，否则会把中文译文也一起存进去。
    const clone = titleA.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.he-tr-title, .he-pages, .he-detail-pages').forEach((n) => n.remove());
    const entry = titleEntryOf(clone.textContent ?? '');
    if (entry) slug = entry;
  }
  if (!slug) return;

  // 真的拦下跳转：标题锚点就是作品链接，不 preventDefault 会直接进详情页
  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

  const picked: string = slug;
  pickBusy = true;
  try {
    const cur = await loadSettings();
    const key = mode === 'favorite' ? 'favorite' : mode === 'disliked' ? 'disliked' : 'blocked';
    const list = [...cur.highlight[key]];
    const at = list.indexOf(picked);
    if (at >= 0) list.splice(at, 1);
    else list.push(picked);
    const next: Settings = {
      ...cur,
      highlight: { ...cur.highlight, [key]: list } as Settings['highlight'],
    };
    await saveSettings(next);
    pickSettings = next.highlight;
    applyHighlight(document, next.highlight);
    flashTag(a ?? (titleA as HTMLElement));
  } catch (err) {
    console.warn('[hitomi-enhancer] 标签拾取失败', err);
  } finally {
    pickBusy = false;
  }
}

/** 作品标题拖拽时用的自定义 MIME（面板按它优先识别，见 App.tsx 的 slugFromDrag） */
export const TITLE_DRAG_TYPE = 'application/x-he-title';

export function installTagPicker(): void {
  if (pickerInstalled) return;
  pickerInstalled = true;
  // 捕获阶段：必须抢在站点自己的跳转处理之前
  document.addEventListener('click', (e) => void onPickClick(e), true);

  // 标题锚点拖动时，把「标题条目」塞进 dataTransfer。
  // 为什么不能像标签那样让面板从 URL 反解：标签的 href 里就带 slug （`/tag/apron-all.html`），
  // 而作品的 href 是 `/doujinshi/xxx-123.html` —— 编号里没有任何标题信息，URL 是不可逆的。
  document.addEventListener(
    'dragstart',
    (e) => {
      const dt = (e as DragEvent).dataTransfer;
      if (!dt) return;
      const t = e.target as Element | null;
      const a = t?.closest?.(TITLE_PICK_SELECTOR);
      if (!a) return;
      const entry = titleEntryOf(titlePlain(a));
      if (!entry) return;
      try {
        dt.setData(TITLE_DRAG_TYPE, entry);
        dt.setData('text/plain', entry);
      } catch {
        /* 某些浏览器在 dragstart 之后禁止写 dataTransfer，忽略即可 */
      }
    },
    true
  );
}

export function markPicking(mode: Settings['highlight']['picking']): void {
  document.documentElement.dataset.hePicking = mode;
  const on = mode !== 'off';
  const paint = (a: HTMLElement): void => {
    a.classList.toggle('he-pick', on);
    a.classList.toggle('he-pick-fav', mode === 'favorite');
    a.classList.toggle('he-pick-dis', mode === 'disliked');
    a.classList.toggle('he-pick-blk', mode === 'blocked');
    // 桌面端拖拽：`<a>` 本来就原生可拖（拖出来的是它的 href），面板按 URL 解析 slug 即可，这里不需要额外挂 draggable/dragstart。
  };
  document.querySelectorAll<HTMLElement>(TAG_LINK_SELECTOR).forEach(paint);
  // 标题也要可拾取（用户要求「高亮或屏蔽标题的指定画廊」也能加入三栏）
  document.querySelectorAll<HTMLElement>(TITLE_PICK_SELECTOR).forEach(paint);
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
  '.relatedtags, .artist-list, .series-list, #related-content, #artists, ' +
  '.gallery-info ul.tags, .gallery-info ul.comma-list, .gallery-info #groups, ' +
  // 角色行（ul#characters）也是 ul.tags，已被上一条覆盖；这里补列表页扩展插进来的角色行
  '.dj-desc .he-chars';

const TAG_SCOPE = TAG_SCOPE_CONTAINERS.split(', ')
  .map((c) => `${c} a`)
  .join(', ');

// 作品标题的锚点（用户指定：`作品/html/body/div[1]/div[5]/div[1]/h1/a`）。
// **不含译文 span**（`.he-tr-title` 在 h1 里、不在 a 里，所以按 a 取 textContent 只会拿到原文，正合适 —— 用户填的关键字多半是原文）。
const TITLE_SCOPE = '.gallery-content > div > h1.lillie > a, #gallery-brand > a';

// ---------- 联合规则（a & b / a | b）的卡片级高亮 ----------
//
// 单条标签在锚点上就能判定；组合规则（例如 `female:anal & female:big breasts`）要看整张卡的标签集，
// 所以在卡片层面判 exprMatch。命中的卡片加 `.he-card-*`（左侧色条），并把它命中到的那些标签锚点高亮，
// 这样「标签搜索页」上一眼就能看出哪张作品/哪些标签/作者被规则覆盖，再用 Alt+点击快速屏蔽。

const COMBINED_RULE_RE = /[&|]/;
const CARD_CLASSES = ['he-card-fav', 'he-card-dis', 'he-card-blk'] as const;
const RELATED_CLASS = 'he-search-related';
const RELATED_LINKS = 'h1.lillie > a, a[href*="/artist/"]';

function combinedRules(list: string[]): string[] {
  return list.filter((e) => !isTitleEntry(e) && COMBINED_RULE_RE.test(e));
}

function cardRules(list: string[], searchSlug: string | null): string[] {
  return searchSlug ? [...combinedRules(list), ...list.filter((rule) => isTagSearchRule(rule, searchSlug))] : combinedRules(list);
}

function exprTerms(expr: string): string[] {
  return expr
    .toLowerCase()
    .split(/[&|]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function anchorCandidates(a: HTMLAnchorElement): string[] {
  const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
  if (!m) return [];
  const kind = m[1].toLowerCase();
  const name = decode(m[2]);
  return [name, kind === 'tag' && name.includes(':') ? name.slice(name.indexOf(':') + 1) : name];
}

function termHitsAnchor(term: string, cands: string[]): boolean {
  return cands.some((c) => c === term || c.endsWith(':' + term));
}

function clearCardRules(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>(CARD_CLASSES.map((c) => '.' + c).join(', ')).forEach((card) => {
    card.classList.remove(...CARD_CLASSES);
  });
  root.querySelectorAll('.' + RELATED_CLASS).forEach((link) => link.classList.remove(RELATED_CLASS));
}

function applyCardRules(root: ParentNode, s: Settings['highlight']): void {
  clearCardRules(root);
  const searchSlug = currentTagSearchSlug();
  const favRules = cardRules(s.favorite ?? [], searchSlug);
  const disRules = cardRules(s.disliked ?? [], searchSlug);
  const blkRules = cardRules(s.blocked ?? [], searchSlug);
  if (favRules.length === 0 && disRules.length === 0 && blkRules.length === 0) return;
  root.querySelectorAll<HTMLElement>(CARD_SELECTOR).forEach((card) => {
    const info = readCard(card);
    const hitBlk = blkRules.filter((e) => exprMatch(e, info.slugs));
    const isBlk = hitBlk.length > 0;
    const hitDis = !isBlk ? disRules.filter((e) => exprMatch(e, info.slugs)) : [];
    const isDis = hitDis.length > 0;
    const hitFav = !isBlk && !isDis ? favRules.filter((e) => exprMatch(e, info.slugs)) : [];
    const isFav = hitFav.length > 0;
    if (!isBlk && !isDis && !isFav) return;
    card.classList.toggle('he-card-blk', isBlk);
    card.classList.toggle('he-card-dis', isDis);
    card.classList.toggle('he-card-fav', isFav);

    // 搜索词命中时仅标记关联标题和作者。关联标记不能代替链接本身的收藏、厌恶或屏蔽状态。
    if (searchSlug && [...hitBlk, ...hitDis, ...hitFav].some((rule) => isTagSearchRule(rule, searchSlug))) {
      card.querySelectorAll(RELATED_LINKS).forEach((link) => link.classList.add(RELATED_CLASS));
    }
    const blkTerms = hitBlk.flatMap(exprTerms);
    const disTerms = hitDis.flatMap(exprTerms);
    const favTerms = hitFav.flatMap(exprTerms);
    card.querySelectorAll<HTMLAnchorElement>(TAG_SCOPE).forEach((a) => {
      const cands = anchorCandidates(a);
      if (cands.length === 0) return;
      const onBlk = blkTerms.some((t) => termHitsAnchor(t, cands));
      const onDis = !onBlk && disTerms.some((t) => termHitsAnchor(t, cands));
      const onFav = !onBlk && !onDis && favTerms.some((t) => termHitsAnchor(t, cands));
      if (onBlk) {
        a.classList.add('he-blk');
        a.classList.remove('he-dis', 'he-fav');
      } else if (onDis) {
        if (!a.classList.contains('he-blk')) {
          a.classList.add('he-dis');
          a.classList.remove('he-fav');
        }
      } else if (onFav) {
        if (!a.classList.contains('he-blk') && !a.classList.contains('he-dis')) a.classList.add('he-fav');
      }
      if ((onBlk || onDis || onFav) && !a.title) a.title = a.textContent?.trim() || '';
    });
  });
}

export function applyHighlight(root: ParentNode, s: Settings['highlight']): void {
  pickSettings = s;
  const nodes = root.querySelectorAll<HTMLAnchorElement>(TAG_SCOPE);

  // 拾取模式的视觉提示每轮都要重挂（MutationObserver 会重建卡片）
  markPicking(s.picking ?? 'off');

  const blocked = s.blocked ?? [];
  if (s.favorite.length === 0 && s.disliked.length === 0 && blocked.length === 0) {
    nodes.forEach((a) => a.classList.remove(...HL_CLASS));
    root.querySelectorAll<HTMLElement>(TITLE_SCOPE).forEach((a) => a.classList.remove(...HL_CLASS));
    clearCardRules(root);
    return;
  }

  // 标签只跟标签条目比：`title:` 前缀的作品标题不能当成标签去撞 `exprMatch`
  const blockedTag = tagOnly(blocked);
  const dislikedTag = tagOnly(s.disliked ?? []);
  const favoriteTag = tagOnly(s.favorite ?? []);

  nodes.forEach((a) => {
    const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
    if (!m) return;
    const kind = m[1].toLowerCase();
    const name = decode(m[2]);
    const cands = [name, kind === 'tag' && name.includes(':') ? name.slice(name.indexOf(':') + 1) : name];

    const blk = blockedTag.some((e) => exprMatch(e, cands));
    const dis = dislikedTag.some((e) => exprMatch(e, cands));
    const fav = favoriteTag.some((e) => exprMatch(e, cands));

    // 优先级：屏蔽 > 厌恶 > 收藏（同一标签命中多个时只呈现最高优先级那个）
    a.classList.toggle('he-blk', blk);
    a.classList.toggle('he-dis', !blk && dis);
    a.classList.toggle('he-fav', !blk && !dis && fav);
    if (blk || dis || fav) a.title = a.title || a.textContent?.trim() || '';
  });

  applyTitleHighlight(root, s);
  applyCardRules(root, s);
}

// 作品标题也参与高亮 / 屏蔽（用户要求把 `.visual-title > h1 > a` 纳入可高亮范围）。
// 所以不能用 `exprMatch` 的「等值 / 后缀」语义，改成**子串包含**：用户填 `heaven burns red` 就命中所有标题里含这串字的作品。
/** 只保留标签类条目（去掉 `title:` 前缀的作品标题条目） */
function tagOnly(list: string[]): string[] {
  return list.filter((e) => !isTitleEntry(e));
}

// 参与「标题子串匹配」的条目：`title:` 条目去掉前缀，裸条目原样参与。
// 为什么裸条目也算：v0.6.9 起用户手输的关键字（`heaven burns red`）就靠子串命中标题，
// 直接砍掉会让既有列表失效 —— 加前缀只是给「点选/拖入」一个精确通道，不改变老语义。
function titleMatchList(list: string[]): string[] {
  return list.map(titleTextOf);
}

// ---------- 标题关键词（含词库对齐） ----------

/** 标题参与匹配的文本：原文 + 已渲染译文（小写）。译文行统一在标题元素之后（.he-tr-row）。 */
function titleMatchText(a: HTMLElement): string {
  const orig = titlePlain(a);
  let tr = '';
  const host = a.closest<HTMLElement>('h1.lillie, #gallery-brand');
  if (host) {
    const row = host.nextElementSibling;
    if (row?.classList.contains('he-tr-row')) tr = row.textContent ?? '';
    else tr = host.querySelector('.he-tr-title')?.textContent ?? '';
  }
  return `${orig}\n${tr}`.toLowerCase();
}

/** 显式 `title:` 条目：字面关键词（再由词库扩展出中英对齐变体） */
function explicitTitleKeywords(list: string[]): string[] {
  return list
    .filter(isTitleEntry)
    .map(titleTextOf)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/** 兼容旧数据的裸条目：不含表达式符号且不以 title: 开头 —— 标题里包含该串即命中（老语义保留）。 */
function legacyTitleKeywords(list: string[]): string[] {
  return list
    .filter((e) => !isTitleEntry(e) && !/[&|]/.test(e))
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

function titleHit(list: string[], text: string): boolean {
  if (!list.length || !text) return false;
  for (const kw of explicitTitleKeywords(list)) {
    if (text.includes(kw)) return true;
    for (const v of titleKeywordVariants(kw)) {
      if (v && text.includes(v)) return true;
    }
  }
  return legacyTitleKeywords(list).some((k) => text.includes(k));
}

function applyTitleHighlight(root: ParentNode, s: Settings['highlight']): void {
  const titles = root.querySelectorAll<HTMLElement>(TITLE_SCOPE);
  if (titles.length === 0) return;
  const fav = s.favorite ?? [];
  const dis = s.disliked ?? [];
  const blk = s.blocked ?? [];
  titles.forEach((a) => {
    const text = titleMatchText(a);
    if (!text.trim()) return;
    const isBlk = titleHit(blk, text);
    const isDis = !isBlk && titleHit(dis, text);
    const isFav = !isBlk && !isDis && titleHit(fav, text);
    a.classList.toggle('he-blk', isBlk);
    a.classList.toggle('he-dis', isDis);
    a.classList.toggle('he-fav', isFav);
  });
}

/** 标题元素的纯文本（剔掉译文 span、页数徽章、嵌套图标） */
function titlePlain(a: Element): string {
  const clone = a.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('.he-tr-title, .he-pages, .he-detail-pages, img').forEach((n) => n.remove());
  return (clone.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** 标题里命中屏蔽词 → 整张卡隐藏（由 applyFilter 调用） */
export function titleBlocked(card: HTMLElement, blocked: string[]): boolean {
  if (blocked.length === 0) return false;
  const a = card.querySelector<HTMLElement>(TITLE_SCOPE);
  if (!a) return false;
  const text = titleMatchText(a);
  if (!text.trim()) return false;
  return titleHit(blocked, text);
}

/** 扫出当前页面出现的所有标签，供面板「页面标签栏」渲染。面板不碰 DOM，只吃这份数据，所以这里统一把 `kind` 与出现次数算好。 */
export function collectPageTags(root: ParentNode = document): Array<{ slug: string; kind: string; count: number; currentCredit?: boolean }> {
  const out = new Map<string, { slug: string; kind: string; count: number; currentCredit?: boolean }>();
  root.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
    const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
    if (!m) return;
    const kind = m[1].toLowerCase();
    const name = decode(m[2]);
    if (!name) return;
    // 只收真正展示标签的容器，避免把顶栏导航 / 分页链接也算进来。与 applyHighlight 共用 TAG_SCOPE：否则会出现「页面上色了、面板里没有」的错位。
    if (!a.closest(TAG_SCOPE_CONTAINERS)) return;
    const currentCredit = !!a.closest('#artists, .gallery-info #groups') && ['artist', 'group', 'circle'].includes(kind);
    const cur = out.get(name);
    if (cur) {
      cur.count += 1;
      if (currentCredit) { cur.currentCredit = true; cur.kind = kind; }
    } else out.set(name, { slug: name, kind, count: 1, ...(currentCredit ? { currentCredit: true } : {}) });
  });
  return [...out.values()].sort((x, y) => y.count - x.count || x.slug.localeCompare(y.slug));
}

export const PAGE_CSS = `
/* 高亮/屏蔽配色与站点保持同一基调：站点的按钮是 #53617b / #29313e 这类低饱和深色，
   所以这里不用 GitHub 那种亮绿亮红（#3fb950 / #f85149 太刺眼），改成同明度的墨绿与暗红。 */
/* 组合标签规则命中整张卡片时，用左侧色条提示，不改变站点卡片布局。 */
.gallery-content > .he-card-fav{box-shadow:inset 3px 0 #4a7c59}
.gallery-content > .he-card-dis{box-shadow:inset 3px 0 #8f3a3a}
.gallery-content > .he-card-blk{box-shadow:inset 3px 0 #5b6472}
/* 关联标题/作者只加内嵌中性色边框；直接命中的链接保留自身配色。 */
.he-search-related:not(.he-fav,.he-dis,.he-blk){outline:1px dashed #9aa4b2;outline-offset:-1px}
.he-fav{background-color:#4a7c59 !important;color:#fff !important}
.he-fav:hover{background-color:#3d6849 !important}
.he-dis{background-color:#8f3a3a !important;color:#fff !important}
.he-dis:hover{background-color:#7a2f2f !important}
/* 屏蔽：比厌恶更沉，深灰底 + 删除线，一眼能区分「只是不喜欢」和「直接不看」 */
.he-blk{background-color:#5b6472 !important;color:#dfe4ea !important;text-decoration:line-through !important}
.he-blk:hover{background-color:#4a5260 !important}
/* 标题链接可能跨行：内嵌阴影会露出绿条，背景色也会在每行形成不连续色块。
   保留作品类型色带与原文字色；仅用文字线型区分状态，不影响标签和作者的上色。 */
.gallery-content h1.lillie > a:is(.he-fav,.he-dis,.he-blk,.he-search-related),
#gallery-brand > a:is(.he-fav,.he-dis,.he-blk,.he-search-related){background-color:transparent !important;box-shadow:none !important;color:inherit !important;text-underline-offset:.12em;text-decoration-thickness:1px !important}
.gallery-content h1.lillie > a.he-fav,
#gallery-brand > a.he-fav{text-decoration:underline solid currentColor !important}
.gallery-content h1.lillie > a.he-dis,
#gallery-brand > a.he-dis{text-decoration:underline dashed currentColor !important}
.gallery-content h1.lillie > a.he-blk,
#gallery-brand > a.he-blk{text-decoration:line-through solid currentColor !important}
/* 搜索关联标题改用点状下划线，焦点状态仍保留浏览器/夜间模式的可见轮廓。 */
.gallery-content h1.lillie > a.he-search-related:not(.he-fav,.he-dis,.he-blk),
#gallery-brand > a.he-search-related:not(.he-fav,.he-dis,.he-blk){text-decoration:underline dotted currentColor !important}
.gallery-content h1.lillie > a.he-search-related:not(.he-fav,.he-dis,.he-blk):not(:focus-visible),
#gallery-brand > a.he-search-related:not(.he-fav,.he-dis,.he-blk):not(:focus-visible){outline:none}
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
/* 标题栏必须纵向排：页数徽章 → 原文 → 译文。
   站点某个分支（或手机浏览器）会把 #gallery-brand 变成 flex row，子项被压到「最小内容宽度」，
   实测手机上整块标题竖成一条一条的窄列、译文并排在原文右侧（v0.8.2 用户截图）。
   这里直接把显示类型钉成 block，不依赖站点 h1 的 display。 */
#gallery-brand{display:block !important}
#gallery-brand > a,#gallery-brand > .he-detail-pages{display:inline}
/* 列表卡的译文改成**独立行**，不再塞进 h1.lillie 内部（v0.9.0）。
   为什么：h1 是站点的「色带」（padding-left:300px，桌面 300 / 手机 10），译文挂进去会把
   色带撑高 —— 实测手机端 h1 从 32px 涨到 73~143px，而封面 .dj-img-cont 是绝对定位在
   top:60px 的，色带一涨就压住封面。译文搬出来后 h1 回到只承载原文，高度由原文自己决定。 */
.he-tr-row{margin:2px 0 0;padding:3px 8px;background:rgba(48,66,95,.10);border-radius:3px;color:#30425f;word-break:break-word}
#gallery-brand + .he-tr-row{display:block;max-width:100%}
.gallery-content > div > .he-tr-row{padding:3px 4px 3px 300px;font-size:13px;line-height:1.5;font-weight:400;color:#30425f;text-transform:none;letter-spacing:0}
/* 列表卡标题同理：h1.lillie 里只有页数徽章与原文，一旦被 flex 化也会竖排 */
.gallery-content h1.lillie{display:block !important}
.he-jump{width:62px;margin-left:8px;padding:2px 6px;border:1px solid #d0d7de;border-radius:5px;font-size:12px}
/* 列表标题自动换行（对齐 430203 的行为） */
.gallery-content > div > h1.lillie{white-space:normal}
#gallery-brand{white-space:normal;word-break:break-word}
/* ---------- 手机端列表卡：封面改流式，不再压标题（v0.7.6） ----------
   为什么加：站点在 ≤768px 把封面 .dj-img-cont 绝对定位到卡片顶部 60px，再用
   .dj-content{padding-top:240px} 给它让位 —— 这套几何只对「标题一行」成立
   （h1 32px + 作者行 25px ≈ 60px）。扩展把标题改成换行、又追加一行译文后，
   h1 涨到 79~143px，封面照旧停在 60px，于是压住标题与作者行
   （实测 390px 前六张卡分别压 49/53/58/113/49/58px）。
   改成纵向流式后卡片高度由内容决定，1~3 行标题都不重叠（实测 bad=0）。

   为什么用 order 而不是直接流式：原站 DOM 里封面是 a.lillie 的第一个子节点，
   直接流式它会跑到标题上面；而站点自己的手机版顺序是
   标题 → 作者行 → 封面 → 信息表，用 order 1/2/3/4 才对齐这个顺序。 */
@media (max-width:768px){
  .gallery-content > div{display:flex !important;flex-direction:column !important}
  .gallery-content > div > h1.lillie{order:1 !important}
  .gallery-content > div > .he-tr-row{order:2 !important;padding:3px 10px !important}
  .gallery-content > div > .artist-list{order:3 !important}
  .gallery-content > div > a.lillie{order:4 !important;display:block !important;width:auto !important;height:auto !important}
  .gallery-content > div > .dj-content{order:5 !important;padding-top:0 !important}
  .gallery-content > div > a.lillie > .dj-img-cont{position:relative !important;top:auto !important;left:-15px !important;margin:2px 0 4px !important;float:none !important;display:block !important;width:300px !important;height:220px !important}
}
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
/* 站点的标签折叠省略号（li 里的 ...）靠 JS 写内联 display 藏起来。
   我们用 class 藏、class 一删就还原 —— 总开关关闭时不必记住原值再写回去。 */
.he-dots-hidden{display:none !important}
/* ---------- 被筛选隐藏的卡片（v0.8.9） ----------
   为什么不能只写内联 display:none：本文件上面那段手机端卡片样式里有
   「.gallery-content > div{display:flex !important}」（v0.7.6 修封面压标题），
   而**作者样式表里的 !important 优先于内联声明**，于是手机上筛选写进去的
   display:none 被它整条盖掉 —— 表现就是「统计说筛掉了、页面上照样显示」，
   桌面没有那条 media query 所以一直正常。
   这里用更高的选择器优先级（.gallery-content > .he-filtered 比 .gallery-content > div 多一个类）
   把「隐藏」重新压回最高，两条规则同为 !important 时优先匹配更具体的那条。 */
.gallery-content > .he-filtered{display:none !important}
`;

export function injectPageCss(): void {
  if (document.getElementById('hitomi-enhancer-css')) return;
  const style = document.createElement('style');
  style.id = 'hitomi-enhancer-css';
  style.textContent = PAGE_CSS;
  document.head.appendChild(style);
}

// 撤掉页面级样式表。必须真删节点，不能只「以后不再注入」：<style> 一旦进了文档，规则就一直生效。
// 用户报的「点了 OFF 扩展还在起作用」里，列表卡的几何加固与标签配色都来自这里。
export function removePageCss(): void {
  document.getElementById('hitomi-enhancer-css')?.remove();
}

/** 拾取模式的视觉 class（he-pick* 与高亮的 he-fav/he-dis/he-blk 是两套） */
const PICK_CLASS = ['he-pick', 'he-pick-fav', 'he-pick-dis', 'he-pick-blk', 'he-pick-flash'];

/** 清掉全部上色与拾取状态。三处来源都要覆盖：标签上色、标题上色（同一套 HL_CLASS、选择器不同）、拾取提示（he-pick*）。 */
export function clearHighlight(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('.he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash').forEach((el) => {
    el.classList.remove(...HL_CLASS, ...PICK_CLASS);
  });
  clearCardRules(root);
  pickSettings = null;
  delete document.documentElement.dataset.hePicking;
}

/** 判定「标题被挤走」的阈值：h1 盒左边界比卡片左边界多出这么多像素就算异常 */
const LAYOUT_TOLERANCE_PX = 40;

// 布局自检（v0.6.3 加的）。
// 为什么需要：列表页出现过「封面铺开、标题色带被推到右边」的错位，但扩展自身在干净 profile 下复现不出来 —— 真凶是环境里的别的东西。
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
