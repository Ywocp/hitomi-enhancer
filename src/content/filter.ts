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

function keepCard(info: CardInfo, s: Settings['filter']): boolean {
  if (s.types.length > 0 && !s.types.includes(info.type)) return false;
  // 语言识别失败时不过滤，避免误杀
  if (s.languages.length > 0 && info.language && !s.languages.includes(info.language)) return false;
  if (info.pages > 0) {
    if (s.minPages > 0 && info.pages < s.minPages) return false;
    if (s.maxPages > 0 && info.pages > s.maxPages) return false;
  }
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
  lastFilterSettings = settings;
  const stats: PageStats = { total: cards.length, visible: 0, types: {}, languages: {} };
  let hidden = 0;

  cards.forEach((card) => {
    const info = readCard(card);
    if (info.type) stats.types[info.type] = (stats.types[info.type] ?? 0) + 1;
    if (info.language) stats.languages[info.language] = (stats.languages[info.language] ?? 0) + 1;

    const keep = !s.enabled || keepCard(info, s);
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
    const key = mode === 'favorite' ? 'favorite' : 'disliked';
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
  const cls = 'he-pick';
  document.querySelectorAll<HTMLElement>(TAG_LINK_SELECTOR).forEach((a) => {
    a.classList.toggle(cls, mode !== 'off');
    a.classList.toggle('he-pick-fav', mode === 'favorite');
    a.classList.toggle('he-pick-dis', mode === 'disliked');
  });
}

const HL_CLASS = ['he-fav', 'he-dis'];

export function applyHighlight(root: ParentNode, s: Settings['highlight']): void {
  pickSettings = s;
  const nodes = root.querySelectorAll<HTMLAnchorElement>(
    '.gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a'
  );

  // 拾取模式的视觉提示每轮都要重挂（MutationObserver 会重建卡片）
  markPicking(s.picking ?? 'off');

  if (s.favorite.length === 0 && s.disliked.length === 0) {
    nodes.forEach((a) => a.classList.remove(...HL_CLASS));
    return;
  }

  nodes.forEach((a) => {
    const m = SLUG_RE.exec(a.getAttribute('href') ?? '');
    if (!m) return;
    const kind = m[1].toLowerCase();
    const name = decode(m[2]);
    const cands = [name, kind === 'tag' && name.includes(':') ? name.slice(name.indexOf(':') + 1) : name];

    const fav = s.favorite.some((e) => exprMatch(e, cands));
    const dis = s.disliked.some((e) => exprMatch(e, cands));

    a.classList.toggle('he-fav', fav && !dis);
    a.classList.toggle('he-dis', dis);
  });
}

export const PAGE_CSS = `
.he-fav{background-color:#3fb950 !important;color:#fff !important}
.he-fav:hover{background-color:#2ea043 !important}
.he-dis{background-color:#f85149 !important;color:#fff !important}
.he-dis:hover{background-color:#da3633 !important}
/* 标签拾取模式：标签变成可点状态，绿=收藏、红=屏蔽 */
.he-pick{cursor:crosshair;outline:1px dashed #9aa4b2;outline-offset:2px;border-radius:3px}
.he-pick-fav{outline-color:#3fb950}
.he-pick-dis{outline-color:#f85149}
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
#progressbar{margin:6px auto;max-width:460px;text-align:center}
.he-track{height:8px;background:#e5e7eb;border-radius:999px;overflow:hidden}
.he-fill{height:100%;width:0;background:linear-gradient(90deg,#2563eb,#60a5fa);transition:width .25s}
.he-text{display:inline-block;margin-top:4px;font-size:12px;color:#57606a}
/* 注意：这里曾经有一条 .gallery-content .dj-img1{display:flex} 想给封面做垂直居中，
   但站点的 .dj-img1 是 position:absolute 的层叠封面（.dj-img2 做书页错位效果），
   改成 flex 会重新布局其绝对定位子元素，导致封面被顶起、跨卡片溢出。
   封面渲染一律交回站点自己负责，扩展不再干预。 */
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
