import { AUTO_TAG_KEY, EHTAG_KEY, type EhtagCache, type Settings } from '../shared/types';
import { ehtagLookup, namespaceFromHref, sanitizeText } from '../shared/ehtag';
import { kindOfTag, tagUrl } from '../shared/tagurl';

/** 站点 UI 文案（内置，不走网络） */
const UI_DICT: Record<string, string> = {
  'Order by': '排序',
  'Date Added': '添加时间',
  'Date Published': '发布时间',
  'Popular: Today': '热门：今日',
  'Popular: Week': '热门：本周',
  'Popular: Month': '热门：本月',
  'Popular: Year': '热门：今年',
  Random: '随机',
  Search: '搜索',
  tags: '标签',
  artists: '画师',
  series: '系列',
  characters: '角色',
  language: '语言',
  Download: '下载',
  'Read Online': '在线阅读',
  'Read online': '在线阅读',
  'Gallery Info': '作品信息',
  Type: '类型',
  Language: '语言',
  Series: '系列',
  Artist: '画师',
  Group: '社团',
  Character: '角色',
  'Date': '日期',
  'Pages': '页数',
  'All': '全部',
  'None': '无',
  'all': '全部',
};

const cacheKey = (text: string, to: string): string => `${to}|${text}`;
const CACHE_STORAGE_KEY = 'translateCache';

let cache: Record<string, string> = {};
let cacheLoaded = false;
let saveTimer = 0;

async function loadCache(): Promise<void> {
  if (cacheLoaded) return;
  try {
    const cfg = await chrome.storage.local.get(CACHE_STORAGE_KEY);
    cache = (cfg[CACHE_STORAGE_KEY] as Record<string, string> | undefined) ?? {};
  } catch {
    cache = {};
  }
  cacheLoaded = true;
}

function persistCache(): void {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    void chrome.storage.local.set({ [CACHE_STORAGE_KEY]: cache }).catch(() => undefined);
  }, 1500);
}

// ---------- 自动翻译的标签译文（与词库分开） ----------

/**
 * 自动翻译的**标签**译文表，key = `${目标语言}|${slug}`。
 *
 * 为什么要和 `cache` 分开：
 *  1. 词库是权威数据；词库一更新，被覆盖的机翻条目必须删掉，否则云同步会把
 *     过时的机翻译文又传出去。分开存才能精确识别「这条是机翻的」。
 *  2. 这份表要参与云同步（`sync.ts` 的 `autoTags`），而 `cache` 里混着标题与 UI
 *     文案，体积不可控，整体同步会把文档撑爆。
 */
let autoTags: Record<string, string> = {};
let autoLoaded = false;
let autoSaveTimer = 0;

const autoKey = (slug: string, target: string): string => `${target}|${slug.toLowerCase()}`;

async function loadAuto(): Promise<void> {
  if (autoLoaded) return;
  try {
    const cfg = await chrome.storage.local.get(AUTO_TAG_KEY);
    autoTags = (cfg[AUTO_TAG_KEY] as Record<string, string> | undefined) ?? {};
  } catch {
    autoTags = {};
  }
  autoLoaded = true;
}

function persistAuto(): void {
  window.clearTimeout(autoSaveTimer);
  autoSaveTimer = window.setTimeout(() => {
    void chrome.storage.local.set({ [AUTO_TAG_KEY]: autoTags }).catch(() => undefined);
  }, 1200);
}

// 词库更新后，剪掉已经被词库覆盖的机翻条目。
// 词库查询不区分目标语言（词库只提供简体中文），所以目标语言不是 zh-Hans 时不剪——那边词库本来就不参与。
function pruneAutoByDict(next: EhtagCache | null): void {
  if (!next?.map) return;
  let dropped = 0;
  for (const key of Object.keys(autoTags)) {
    const i = key.indexOf('|');
    const target = i < 0 ? '' : key.slice(0, i);
    const slug = i < 0 ? key : key.slice(i + 1);
    if (!slug) continue;
    // 词库是简体中文词条，只有目标语言是 zh-Hans 才会真正被它取代
    if (target !== 'zh-Hans') continue;
    if (ehtagLookup(next, slug)) {
      delete autoTags[key];
      dropped += 1;
    }
  }
  if (dropped > 0) {
    persistAuto();
    document.documentElement.dataset.heAutoTags = `pruned:${dropped}`;
  }
}

// ---------- 离线词库（EhTagTranslation） ----------

/** 词库常驻内存：第一次从 chrome.storage.local 异步读一遍，之后只读内存。模块加载时就发起读请求（不 await），首屏渲染不等它 */
let dict: EhtagCache | null = null;
let dictReady: Promise<void> | null = null;
/** 最近一次翻译用的配置，词库热更新后据此重跑一轮 */
let lastSettings: Settings['translate'] | null = null;

function loadDict(): Promise<void> {
  if (!dictReady) {
    dictReady = (async () => {
      try {
        const cfg = await chrome.storage.local.get(EHTAG_KEY);
        dict = (cfg[EHTAG_KEY] as EhtagCache | undefined) ?? null;
      } catch {
        // 存储不可用（极端隔离环境）→ 当作没装词库
        dict = null;
      }
    })();
  }
  return dictReady;
}

void loadDict();

/** 词库是简体中文词条，只有目标语言 zh-Hans 时才用，zh-Hant/en 仍走在线机翻 */
function dictFor(s: Settings['translate']): EhtagCache | null {
  return s.offlineDict && s.target === 'zh-Hans' ? dict : null;
}

// 面板「页面标签栏」用的纯查表：给一个标签 slug（裸名）返回展示文本。
// 顺序与页面上完全一致（词库优先、机翻次之）：面板 chip 的文案必须和页面上那个标签的文案一样，否则用户点 chip 会觉得点错了东西。
export function tagLabelOf(slug: string, kind: string, s: Settings['translate']): string {
  const local = dictFor(s);
  if (local) {
    // kind 与词库 namespace 不总是一致（series → parody），交给 ehtag 内部按 href 语义处理
    const ns = kind === 'series' ? 'parody' : kind;
    const hit = ehtagLookup(local, slug, ns);
    if (hit) return hit;
  }
  // 词库没收录 → 用页面侧已经机翻并缓存下来的同一份译文（有性别符号也不影响，slug 里没有）
  // sanitizeText：机翻缓存是存进 chrome.storage 又经云同步下发的，老版本存进去的
  // "<p>女性</p>" 这类脏值会一直留着 —— 出口统一剥一次，别让面板 chip 再显示标签。
  return sanitizeText(autoTags[autoKey(slug, s.target)]) || slug;
}

// 面板三栏 chip 的跳转目标：slug → 该标签在 hitomi 上的画廊列表路径。
// 命名空间归一交给 `tagUrl`（裸名拼 /tag/ 会 0 结果，实测 ahegao 属 female、sigma 属 artist），归一要靠词库反查，
// 所以这个函数必须和 `tagLabelOf` 一样留在 content 侧、由面板回调进来。
export function tagPathOf(slug: string, s: Settings['translate']): string {
  if (!s.offlineDict) return tagUrl(slug, null);
  return tagUrl(slug, dict?.map ?? null);
}

/** 面板三栏分组用：slug → 类别。与 tagPathOf 共用同一份词库反查。 */
export function tagKindOf(slug: string, s: Settings['translate']): string {
  if (!s.offlineDict) return kindOfTag(slug, null);
  return kindOfTag(slug, dict?.map ?? null);
}

async function fetchTranslations(texts: string[], s: Settings['translate']): Promise<void> {
  const missing = [...new Set(texts)].filter((t) => !cache[cacheKey(t, s.target)]);
  if (missing.length === 0) return;

  // 调试痕迹：可在 document.documentElement.dataset.heTrLog 查看
  const el = document.documentElement;
  el.dataset.heTrLog = `req:${missing.length}`;

  try {
    const res = (await chrome.runtime.sendMessage({
      type: 'hitomi-enhancer:translate',
      texts: missing,
      to: s.target,
      provider: s.provider,
    })) as { ok?: boolean; map?: Record<string, string>; error?: string } | undefined;

    el.dataset.heTrLog += `|res:${res ? (res.ok ? 'ok' : 'fail:' + (res.error ?? '')) : 'undef'}`;

    if (res?.ok && res.map) {
      const got = Object.entries(res.map).filter(([, v]) => v);
      for (const [k, v] of got) cache[cacheKey(k, s.target)] = v;
      persistCache();
      // 一条都没回来 = 在线机翻在本机不可用（Bing 空 body / Google 连不通）。打标记给面板与回归脚本看，避免把「网络不可达」误判成「译文渲染坏了」。
      if (got.length === 0 && missing.length > 0) el.dataset.heMt = 'off';
      else delete el.dataset.heMt;
    }
  } catch (e) {
    el.dataset.heTrLog += `|err:${e instanceof Error ? e.message : String(e)}`;
  }
}

// ---------- UI 文案 ----------

export function translateUi(on: boolean): void {
  if (!on) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      const tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') {
        return NodeFilter.FILTER_REJECT;
      }
      if (p.closest('#hitomi-enhancer-sidebar')) return NodeFilter.FILTER_REJECT;
      const t = (node.nodeValue ?? '').trim();
      if (!t || t.length > 40) return NodeFilter.FILTER_REJECT;
      return UI_DICT[t] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  const targets: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) targets.push(n as Text);

  for (const t of targets) {
    const raw = t.nodeValue ?? '';
    const key = raw.trim();
    const zh = UI_DICT[key];
    if (!zh) continue;
    const lead = /^\s*/.exec(raw)?.[0] ?? '';
    const trail = /\s*$/.exec(raw)?.[0] ?? '';
    t.nodeValue = lead + zh + trail;
  }
}

// ---------- 标签 ----------

// 详情页 / 列表页里「算标签」的链接。
// 以前这里写死 `/tag/`，于是 `/character/…`、`/artist/…`、`/group/…`、
// `/series/…` 一条都进不来 —— 实测详情页「角色」行（`ul#characters`）里的 `/character/reimu%20hakurei-all.html` 从来没被翻译过，就是这么漏的。
const TAG_SELECTOR =
  '.relatedtags a, .artist-list a, .series-list a, #tags a, ' +
  '.gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], ' +
  '.gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], ' +
  '.gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], ' +
  '.dj-desc .he-chars a';

// 面板点「更新词库」后 background 会写 `ehtag:dict`，这里同步内存副本，并把页面上已翻译标签的标记清掉重跑一轮 —— 不用刷新页面就能看到新词库。
// 在线结果缓存（translateCache）不动，未命中词库的标签行为不变。
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes[EHTAG_KEY]) return;
  dict = (changes[EHTAG_KEY].newValue as EhtagCache | undefined) ?? null;
  dictReady = Promise.resolve();
  // 词库变新了：先剪掉被它覆盖的机翻条目，再重跑翻译
  pruneAutoByDict(dict);
  for (const a of document.querySelectorAll<HTMLAnchorElement>(TAG_SELECTOR)) {
    delete a.dataset.heTr;
    delete a.dataset.hePending;
  }
  if (lastSettings?.tags) void translateTags(document, lastSettings);
});

// 改写标签文本前，把原文存进 data-he-orig。
// 为什么必须存：translateTags 是直接改 textContent 的（标签锚点里只有纯文本），译文一写下去原文就没了 —— 总开关关闭时只能靠这份备份还原。
function keepOrig(a: HTMLAnchorElement, raw: string): void {
  if (!a.dataset.heOrig) a.dataset.heOrig = raw;
}

/**
 * 总开关关闭时还原所有被改写的文案，页面回到英文/日文原样。
 *
 * 三类：
 *  - 标签锚点：textContent 被换成译文 + 追加了 ♂/♀ 记号 → 用 data-he-orig 还原；
 *  - 标题译文块：`.he-tr-title` 是纯插入，删除即可（同时清掉宿主的 heTr 标记，
 *    否则重新打开开关时 translateTitles 会以为已译过而跳过）；
 *  - 站点 UI 文案（Search / tags / artists…）：translateUi 原地改的文本节点，
 *    这里用同一张 UI_DICT 反向替换回英文。
 */
export function restoreTranslations(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('a[data-he-orig]').forEach((a) => {
    const orig = a.dataset.heOrig ?? '';
    if (orig) a.textContent = orig;
    delete a.dataset.heOrig;
    delete a.dataset.heTr;
    delete a.dataset.hePending;
    if (a.title) a.removeAttribute('title');
  });
  root.querySelectorAll<HTMLElement>('.he-tr-title, .he-tr-row').forEach((n) => n.remove());
  root.querySelectorAll<HTMLElement>('[data-he-tr]').forEach((n) => {
    delete n.dataset.heTr;
    delete n.dataset.hePending;
  });

  const rev: Record<string, string> = {};
  for (const [en, zh] of Object.entries(UI_DICT)) {
    if (!(zh in rev)) rev[zh] = en;
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      const tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') return NodeFilter.FILTER_REJECT;
      if (p.closest('#hitomi-enhancer-sidebar, .he-reader')) return NodeFilter.FILTER_REJECT;
      return rev[(node.nodeValue ?? '').trim()] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const targets: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) targets.push(n as Text);
  for (const t of targets) {
    const raw = t.nodeValue ?? '';
    const en = rev[raw.trim()];
    if (!en) continue;
    const lead = /^\s*/.exec(raw)?.[0] ?? '';
    const trail = /\s*$/.exec(raw)?.[0] ?? '';
    t.nodeValue = lead + en + trail;
  }
}

function genderMark(raw: string): string {
  if (raw.includes('♂')) return ' ♂';
  if (raw.includes('♀')) return ' ♀';
  return '';
}

export async function translateTags(root: ParentNode, s: Settings['translate']): Promise<void> {
  if (!s.tags) return;
  await loadCache();
  await loadDict();
  await loadAuto();
  lastSettings = s;

  const localDict = dictFor(s);
  const nodes = [...root.querySelectorAll<HTMLAnchorElement>(TAG_SELECTOR)];
  const todo: Array<{ el: HTMLAnchorElement; text: string; mark: string }> = [];

  for (const a of nodes) {
    if (a.dataset.heTr || a.dataset.hePending) continue;
    const raw = (a.textContent ?? '').trim();
    if (!raw) continue;
    const clean = raw.replace(/[♂♀]/g, '').trim();
    // 纯中文或纯符号跳过
    if (!clean || !/[a-zA-Z]/.test(clean)) continue;

    a.dataset.hePending = '1';

    // 1) 离线词库优先：href 能解析出 namespace 时按全 slug 精确查，否则查裸名
    const zh = ehtagLookup(localDict, clean, namespaceFromHref(a.getAttribute('href') ?? ''));
    if (zh) {
      keepOrig(a, raw);
      a.textContent = zh + genderMark(raw);
      a.title = raw;
      a.dataset.heTr = 'dict';
      delete a.dataset.hePending;
      continue;
    }

    // 2) 已缓存的自动翻译（云同步下发或本机此前机翻过）
    const auto = sanitizeText(autoTags[autoKey(clean, s.target)]);
    if (auto) {
      keepOrig(a, raw);
      a.textContent = auto + genderMark(raw);
      a.title = raw;
      a.dataset.heTr = 'auto';
      delete a.dataset.hePending;
      continue;
    }

    // 3) 未命中 → 沿用原有的在线结果缓存
    const hit = cache[cacheKey(clean, s.target)];
    if (hit) {
      keepOrig(a, raw);
      a.textContent = hit + genderMark(raw);
      a.title = raw;
      a.dataset.heTr = 'auto';
      delete a.dataset.hePending;
    } else {
      todo.push({ el: a, text: clean, mark: genderMark(raw) });
    }
  }

  // 观测点：本页标签的词库命中情况。面板与 tools/verify.mjs 都读这个标记，用来区分「汉化来自词库」与「汉化来自在线机翻」，避免网络故障时误判。
  let dictFinal = 0;
  let autoFinal = 0;
  for (const a of nodes) {
    if (a.dataset.heTr === 'dict') dictFinal += 1;
    else if (a.dataset.heTr === 'auto') autoFinal += 1;
  }
  document.documentElement.dataset.heDict = localDict ? `hit:${dictFinal}` : 'off';
  // 自动翻译命中数单独一个观测点，别和词库混在一起（两者语义不同，混了就看不出缓存是否生效）
  document.documentElement.dataset.heAutoTags = `hit:${autoFinal}`;

  if (todo.length === 0) return;
  // 词库没收录这批标签 → 顺手让 SW 去 GitHub 问一次有没有新版（60 分钟限流一次）。
  // 不等它的结果：这一轮该机翻就机翻，词库拿回来会写 storage 触发 onChanged 再重译。
  void chrome.runtime.sendMessage({ type: 'hitomi-enhancer:dict-ensure' }).catch(() => undefined);
  await fetchTranslations(
    todo.map((t) => t.text),
    s
  );

  let fresh = 0;
  for (const { el, text, mark } of todo) {
    // 同一类脏值也可能躺在机翻缓存里（translateCache 同样参与云同步），出口剥一次
    const hit = sanitizeText(cache[cacheKey(text, s.target)]);
    if (hit) {
      keepOrig(el, (el.textContent ?? '').trim());
      el.textContent = hit + mark;
      el.title = text;
      el.dataset.heTr = 'auto';
      // 在线机翻结果额外落一份进「自动翻译的标签表」：这份要参与云同步，且词库更新后能被精确剪掉（见 pruneAutoByDict）。
      const k = autoKey(text, s.target);
      if (autoTags[k] !== hit) {
        autoTags[k] = hit;
        fresh += 1;
      }
    }
    // 失败则清除 pending，下次触发时重试
    delete el.dataset.hePending;
  }
  if (fresh > 0) {
    persistAuto();
    document.documentElement.dataset.heAutoTags = `added:${fresh}`;
  }
}

// ---------- 标题 ----------

const LIST_LIMIT = 15;

function hasTrans(host: HTMLElement): boolean {
  return !!host.querySelector(':scope > .he-tr-title');
}

/** 列表卡标题属于「换行 + 独立译文行」体系，译文不挂在 h1 里，见 insertListTrans。 */
function isListTitle(host: HTMLElement): boolean {
  return host.tagName === 'H1' && !!host.closest('.gallery-content');
}

/**
 * 详情页标题（#gallery-brand）的译文必须放在标题元素**内部**：它是站点的标题块，
 * 放在外面就脱离了标题的字号与内边距。
 *
 * 列表卡（h1.lillie）则相反 —— 它是 padding-left:300px 的「色带」，译文塞进去会把色带撑高
 * （实测手机端 32px → 73~143px），而封面 .dj-img-cont 绝对定位在 top:60px，色带一高就压住封面。
 * 所以列表卡改成把译文作为**同级的独立行**插在 .artist-list 之后，见 insertListTrans。
 */
function makeTransNode(text: string): HTMLElement {
  const span = document.createElement('span');
  span.className = 'he-tr-title';
  span.textContent = text;
  return span;
}

/** 列表卡的独立译文行：与 h1 同级，靠 CSS 的 padding-left 对齐色带内的文字起点。 */
function makeTransRow(text: string): HTMLElement {
  const row = document.createElement('div');
  row.className = 'he-tr-row';
  row.textContent = text;
  return row;
}

/** 列表卡是否已有译文行（独立行挂在卡片上，不在 h1 里）。 */
function hasListTrans(card: HTMLElement): boolean {
  return !!card.querySelector(':scope > .he-tr-row');
}

function insertListTrans(h1: HTMLElement, text: string): void {
  const card = h1.parentElement;
  if (!card || !h1.isConnected) return;
  if (hasListTrans(card)) return;
  const row = makeTransRow(text);
  // 紧跟作者行插入；没有作者行就插在 h1 之后。顺序靠 CSS 的 order 兜底。
  const artist = card.querySelector(':scope > .artist-list');
  const anchor = artist ?? h1;
  anchor.insertAdjacentElement('afterend', row);
}

function putTrans(host: HTMLElement, text: string): void {
  if (!host.isConnected) return;
  if (isListTitle(host)) {
    insertListTrans(host, text);
    return;
  }
  if (hasTrans(host)) return;
  host.appendChild(makeTransNode(text));
}

export async function translateTitles(root: ParentNode, s: Settings['translate']): Promise<void> {
  if (!s.titles) return;
  await loadCache();
  // 每轮只处理 LIST_LIMIT 条（限流）。卡片多于这个数时（无缝加载追加 / 搜索页一次铺 25+），
  // 必须自己续跑，否则剩下的一直等不到下一轮 runAll —— 表现是「一页 50 张只翻译了 40 张」。
  // 上限 6 轮：再多就说明站点正处在大批插入中途，交给下一次 runAll 更安全。
  for (let round = 0; round < 6; round++) {
    const more = await translateTitlesOnce(root, s);
    if (!more) return;
  }
}

/** 返回 true 表示「还有没处理完的卡片，值得再来一轮」 */
async function translateTitlesOnce(root: ParentNode, s: Settings['translate']): Promise<boolean> {
  const jobs: Array<{ host: HTMLElement; text: string }> = [];

  // 详情页标题（站点真实容器是 #gallery-brand）
  const detail =
    document.querySelector<HTMLElement>('#gallery-brand') ??
    document.querySelector<HTMLElement>('.gallery-info h1') ??
    document.querySelector<HTMLElement>('.cover h1') ??
    null;
  if (detail && !detail.dataset.heTr && !detail.dataset.hePending) {
    // 排除我们自己插入的页数徽章，避免把 "(11)" 也送去翻译
    const clone = detail.cloneNode(true) as HTMLElement;
    clone.querySelector('.he-detail-pages')?.remove();
    const text = (clone.textContent ?? '').trim();
    if (text.length > 2) {
      detail.dataset.hePending = '1';
      jobs.push({ host: detail, text });
    }
  }

  // 列表页卡片标题。
  //
  // 这里的「限前 N 个」必须写在**过滤掉已处理之后**：无缝加载追加的卡片排在文档末尾
  // （第 26、51… 张），如果先 slice(0, N) 再过滤，新追加的卡片永远落在窗口外 ——
  // 表现就是「第一页翻译了，往下滚出来的都不翻译」（v0.8.4 用户报的就是这个）。
  // 改成「取前 N 个还没处理的」之后，每次追加都会自然轮到新卡片，单次请求量仍有上限。
  const fresh = [...root.querySelectorAll<HTMLElement>('.gallery-content h1.lillie')].filter(
    (h1) => !h1.dataset.heTr && !h1.dataset.hePending
  );
  const list = fresh.slice(0, LIST_LIMIT);
  for (const h1 of list) {
    const clone = h1.cloneNode(true) as HTMLElement;
    clone.querySelector('.he-pages')?.remove();
    const text = (clone.textContent ?? '').trim();
    if (text.length < 2) continue;
    h1.dataset.hePending = '1';
    jobs.push({ host: h1, text });
  }

  if (jobs.length === 0) return false;

  // 已有缓存的直接渲染
  const pending: typeof jobs = [];
  for (const j of jobs) {
    const hit = cache[cacheKey(j.text, s.target)];
    if (hit) {
      putTrans(j.host, hit);
      j.host.dataset.heTr = '1';
      delete j.host.dataset.hePending;
    } else {
      pending.push(j);
    }
  }
  // 全部命中缓存：这一批处理完了，但可能还有下一批
  if (pending.length === 0) return fresh.length > list.length;

  await fetchTranslations(
    pending.map((j) => j.text),
    s
  );

  for (const j of pending) {
    const hit = cache[cacheKey(j.text, s.target)];
    if (hit && j.host.isConnected) {
      putTrans(j.host, hit);
      j.host.dataset.heTr = '1';
    }
    // 失败则清除 pending，下次触发时重试
    delete j.host.dataset.hePending;
  }
  // 还有没轮到的卡片就再来一轮（受 translateTitles 的轮数上限约束）
  return fresh.length > list.length;
}

export async function applyTranslations(root: ParentNode, s: Settings['translate']): Promise<void> {
  translateUi(s.ui);
  await Promise.all([translateTags(root, s), translateTitles(root, s)]);
}
