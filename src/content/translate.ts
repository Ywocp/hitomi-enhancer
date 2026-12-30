import { AUTO_TAG_KEY, EHTAG_KEY, type EhtagCache, type Settings } from '../shared/types';
import { ehtagLookup, namespaceFromHref, normalizeKnownTagLabel, normalizeTagKey, sanitizeText } from '../shared/ehtag';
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
let cacheRevision = 0;
let saveTimer = 0;
const cachePending = new Map<string, string | null>();
const writeChains = new Map<string, Promise<void>>();

function cachedRecord(value: unknown, pending: Map<string, string | null>): Record<string, string> {
  const next: Record<string, string> = Object.create(null) as Record<string, string>;
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, text] of Object.entries(value)) if (typeof text === 'string') next[key] = text;
  }
  for (const [key, text] of pending) {
    if (text === null) delete next[key];
    else next[key] = text;
  }
  return next;
}

// Keep pending local changes when another tab/sync updates storage; do not replace the whole table with a stale snapshot.
function persistPending(key: string, pending: Map<string, string | null>): void {
  const previous = writeChains.get(key) ?? Promise.resolve();
  const next = previous.then(async () => {
    if (!pending.size) return;
    const snapshot = new Map(pending);
    try {
      const cfg = await chrome.storage.local.get(key);
      await chrome.storage.local.set({ [key]: cachedRecord(cfg[key], snapshot) });
      for (const [name, value] of snapshot) {
        if (pending.has(name) && pending.get(name) === value) pending.delete(name);
      }
    } catch (error) {
      document.documentElement.dataset.heCacheError = key;
      console.warn('[hitomi-enhancer] 翻译缓存写入失败，将在下次更改时重试', error);
    }
  });
  writeChains.set(key, next);
}

async function loadCache(): Promise<void> {
  if (cacheLoaded) return;
  const revision = cacheRevision;
  try {
    const cfg = await chrome.storage.local.get(CACHE_STORAGE_KEY);
    if (revision === cacheRevision) {
      cache = cachedRecord(cfg[CACHE_STORAGE_KEY], cachePending);
      cacheLoaded = true;
      if (document.documentElement.dataset.heCacheError === CACHE_STORAGE_KEY) delete document.documentElement.dataset.heCacheError;
    }
  } catch (error) {
    document.documentElement.dataset.heCacheError = CACHE_STORAGE_KEY;
    console.warn('[hitomi-enhancer] 读取翻译缓存失败，将在下次重试', error);
  }
}

function persistCache(): void {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => persistPending(CACHE_STORAGE_KEY, cachePending), 1500);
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
let autoRevision = 0;
let autoSaveTimer = 0;
const autoPending = new Map<string, string | null>();

const autoKey = (slug: string, target: string): string => `${target}|${slug.toLowerCase()}`;

async function loadAuto(): Promise<void> {
  if (autoLoaded) return;
  const revision = autoRevision;
  try {
    const cfg = await chrome.storage.local.get(AUTO_TAG_KEY);
    if (revision === autoRevision) {
      autoTags = cachedRecord(cfg[AUTO_TAG_KEY], autoPending);
      autoLoaded = true;
      if (document.documentElement.dataset.heCacheError === AUTO_TAG_KEY) delete document.documentElement.dataset.heCacheError;
    }
  } catch (error) {
    document.documentElement.dataset.heCacheError = AUTO_TAG_KEY;
    console.warn('[hitomi-enhancer] 读取标签缓存失败，将在下次重试', error);
  }
}

function persistAuto(): void {
  window.clearTimeout(autoSaveTimer);
  autoSaveTimer = window.setTimeout(() => persistPending(AUTO_TAG_KEY, autoPending), 1200);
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
      autoPending.set(key, null);
      autoRevision++;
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
let dictRevision = 0;
/** 最近一次翻译用的配置，词库热更新后据此重跑一轮 */
let lastSettings: Settings['translate'] | null = null;
let tagRevision = 0;

// 标签必须是短译名。拒答和解说即使是非空字符串，也不能作为标签使用。
const TAG_REFUSAL = /(?:无法|不能|不便)(?:为你|为您|继续)?(?:提供|协助|翻译|回答|处理)|(?:抱歉|对不起)[，,！!。 ]|敏感(?:内容|主题)|请遵守|\b(?:i (?:can(?:not|'t)|am unable to)|sorry[,!]|as an ai)\b/iu;

function shortTagLabel(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const text = sanitizeText(raw).trim();
  if (!text || Array.from(text).length > 36 || /[\r\n。！？!?；;]/u.test(text) || TAG_REFUSAL.test(text)) return '';
  return text;
}

function tagSource(href: string, original: string): { text: string; ns?: string } {
  const match = /\/(tag|artist|series|character|group|circle)\/([^/?#]+?)-all\.html(?:[?#]|$)/i.exec(href);
  const ns = namespaceFromHref(href);
  if (!match) return { text: original, ns };
  try {
    const slug = decodeURIComponent(match[2]);
    const text = match[1].toLowerCase() === 'tag' && ns ? slug.slice(ns.length + 1) : slug;
    return { text: normalizeTagKey(text) || original, ns: ns === 'circle' ? 'group' : ns };
  } catch {
    return { text: original, ns };
  }
}

function loadDict(): Promise<void> {
  if (!dictReady) {
    const revision = dictRevision;
    dictReady = (async () => {
      try {
        const cfg = await chrome.storage.local.get(EHTAG_KEY);
        if (revision === dictRevision) {
          dict = (cfg[EHTAG_KEY] as EhtagCache | undefined) ?? null;
          if (document.documentElement.dataset.heCacheError === EHTAG_KEY) delete document.documentElement.dataset.heCacheError;
        }
      } catch (error) {
        // 失败不能永久缓存空值；下次翻译时重新读取。
        if (revision === dictRevision) dictReady = null;
        document.documentElement.dataset.heCacheError = EHTAG_KEY;
        console.warn('[hitomi-enhancer] 读取词库失败，将在下次重试', error);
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
  const key = normalizeTagKey(slug);
  const qualified = kind === 'tag' ? /^(male|female|mixed|other):(.+)$/.exec(key) : null;
  const text = qualified?.[2] ?? key;
  const ns = qualified?.[1] ?? (kind === 'series' ? 'parody' : kind === 'tag' ? undefined : kind);
  const local = dictFor(s);
  const hit = ehtagLookup(local, text, ns);
  if (hit) return hit;
  if (s.offlineDict && s.target === 'zh-Hans') {
    const bundledKey = dictionaryKey(text, ns);
    const found = bundledLabels.get(bundledKey);
    if (found) return normalizeKnownTagLabel(text, ns, found);
    if (!bundledLabels.has(bundledKey)) return slug;
  }
  const cached = shortTagLabel(autoTags[autoKey(text, s.target)]) || shortTagLabel(cache[cacheKey(text, s.target)]);
  if (!cached) return slug;
  return s.target === 'zh-Hans' ? normalizeKnownTagLabel(text, ns, cached) : cached;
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

// ---------- 标题关键词 × 词库对齐 ----------
//
// 标题关键词屏蔽要同时覆盖中文与英文：用户填「巨乳」时也要命中英文标题里的 "Big Breasts"，
// 反之填英文也要命中已翻译标题里的中文词。映射完全来自当前离线词库（只读内存，不发请求）。

let revDictRef: EhtagCache | null = null;
let revIndex: Map<string, Set<string>> | null = null;

function reverseDict(d: EhtagCache): Map<string, Set<string>> {
  if (revIndex && revDictRef === d) return revIndex;
  const idx = new Map<string, Set<string>>();
  for (const [key, rawVal] of Object.entries(d.map ?? {})) {
    const val = sanitizeText(rawVal).trim().toLowerCase();
    if (!val) continue;
    // 只取裸名：标题里写的是 `big breasts`，不会写 `female:big breasts`
    const bare = (key.includes(':') ? key.slice(key.indexOf(':') + 1) : key).trim().toLowerCase();
    if (!bare || bare === val) continue;
    let set = idx.get(val);
    if (!set) {
      set = new Set<string>();
      idx.set(val, set);
    }
    if (set.size < 24) set.add(bare);
  }
  revDictRef = d;
  revIndex = idx;
  return idx;
}

const KEYWORD_NS = ['female', 'male', 'mixed', 'other', 'language', 'type', 'parody', 'character', 'artist', 'group', 'cosplayer', 'location'];

/**
 * 一个标题关键词的所有可匹配形态（全部小写）：原文、词库直译、以及词库反查出来的英文裸名。
 * 只做精确词条对齐，不做模糊扩散，避免「一个中文词命中几十个无关英文」。
 */
export function titleKeywordVariants(keyword: string): string[] {
  const k = normalizeTagKey(keyword ?? '');
  if (!k) return [];
  const out = new Set<string>([k]);
  const d = dict;
  if (d?.map) {
    const add = (v: string | undefined): void => {
      if (!v) return;
      const s = normalizeTagKey(sanitizeText(v));
      if (s && out.size < 24) out.add(s);
    };
    add(d.map[k]);
    if (!k.includes(':')) {
      for (const ns of KEYWORD_NS) add(d.map[`${ns}:${k}`]);
    }
    const rev = reverseDict(d).get(k);
    if (rev) for (const en of rev) if (out.size < 24) out.add(en);
  }
  return [...out].filter(Boolean);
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
      for (const [k, v] of got) {
        const key = cacheKey(k, s.target);
        cache[key] = v;
        cachePending.set(key, v);
        cacheRevision++;
      }
      if (got.length) persistCache();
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
  '.relatedtags a, .artist-list a, .series-list a, #tags a, #artists a[href*="/artist/"], ' +
  '.gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], ' +
  '.gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], ' +
  '.gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], ' +
  '.dj-desc .he-chars a';

let onTagRefresh: (() => void) | null = null;
export function setTagRefreshListener(listener: () => void): void { onTagRefresh = listener; }

function differences(before: Record<string, string>, after: Record<string, string>): Set<string> {
  return new Set([...new Set([...Object.keys(before), ...Object.keys(after)])].filter((key) => before[key] !== after[key]));
}

// 词库和自动翻译由不同上下文写入：读取完成前和其他标签页更新时都要同步。
chrome.storage.onChanged.addListener((changes, area) => {
  // Download progress also uses storage.local and can update several times a second.
  if (area !== 'local' || (!changes[AUTO_TAG_KEY] && !changes[CACHE_STORAGE_KEY] && !changes[EHTAG_KEY])) return;
  let autoChanged = new Set<string>();
  let cacheChanged = new Set<string>();
  if (changes[AUTO_TAG_KEY]) {
    const next = cachedRecord(changes[AUTO_TAG_KEY].newValue, autoPending);
    autoChanged = differences(autoTags, next);
    autoTags = next;
    autoRevision++;
    autoLoaded = true;
  }
  if (changes[CACHE_STORAGE_KEY]) {
    const next = cachedRecord(changes[CACHE_STORAGE_KEY].newValue, cachePending);
    cacheChanged = differences(cache, next);
    cache = next;
    cacheRevision++;
    cacheLoaded = true;
  }
  const nodes = [...document.querySelectorAll<HTMLAnchorElement>(TAG_SELECTOR)];
  const dictChanged = !!changes[EHTAG_KEY];
  if (dictChanged) {
    tagRevision++;
    dictRevision++;
    dict = (changes[EHTAG_KEY].newValue as EhtagCache | undefined) ?? null;
    dictReady = Promise.resolve();
    pruneAutoByDict(dict);
    for (const a of nodes) {
      delete a.dataset.heTr;
      delete a.dataset.hePending;
    }
  } else if (lastSettings?.tags && (autoChanged.size || cacheChanged.size)) {
    const target = lastSettings.target;
    const affected = nodes.filter((a) => {
      const raw = a.dataset.heOrig ?? (a.textContent ?? '').trim();
      const clean = raw.replace(/[♂♀]/g, '').trim();
      const { text } = tagSource(a.getAttribute('href') ?? '', clean);
      // A sync may supply the first translation for an unmarked, previously untranslated tag.
      return a.dataset.heTr !== 'dict' &&
        (autoChanged.has(autoKey(text, target)) || cacheChanged.has(cacheKey(text, target)) || cacheChanged.has(cacheKey(clean, target)));
    });
    if (affected.length) {
      tagRevision++;
      // Any previous network response now belongs to an older revision.
      nodes.forEach((a) => { delete a.dataset.hePending; });
      affected.forEach((a) => { if (a.dataset.heTr === 'auto') delete a.dataset.heTr; });
    } else {
      onTagRefresh?.();
      return;
    }
  } else if (!dictChanged) {
    return;
  }
  if (lastSettings?.tags) void translateTags(document, lastSettings).then(() => onTagRefresh?.());
  else onTagRefresh?.();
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
  tagRevision++;
  lastSettings = null;
  root.querySelectorAll<HTMLAnchorElement>('a[data-he-orig]').forEach((a) => {
    const orig = a.dataset.heOrig ?? '';
    if (orig) a.textContent = orig;
    delete a.dataset.heOrig;
    delete a.dataset.heTr;
    delete a.dataset.hePending;
    if (a.title) a.removeAttribute('title');
  });
  root.querySelectorAll<HTMLElement>('.he-tr-title, .he-tr-row').forEach((n) => n.remove());
  root.querySelectorAll<HTMLElement>('[data-he-tr], [data-he-pending]').forEach((n) => {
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

function tagPreviewTitle(original: string, translated: string): string {
  const source = original.trim();
  const target = translated.trim();
  return target && target !== source ? '原文：' + source + '\n译名：' + target : source;
}

// 用标签专用请求处理词库缺词，避免将拒答写入与标题共用的缓存。
const rejectedTags = new Set<string>();
const bundledLabels = new Map<string, string | null>();
const dictionaryKey = (text: string, ns?: string) => (ns ?? '') + ':' + text;

async function lookupBundledTags(queries: { text: string; ns?: string }[]): Promise<void> {
  const unique = [...new Map(queries.map((q) => [dictionaryKey(q.text, q.ns), q])).values()]
    .filter((q) => !bundledLabels.has(dictionaryKey(q.text, q.ns)));
  for (let i = 0; i < unique.length; i += 256) {
    const batch = unique.slice(i, i + 256);
    try {
      const reply = (await chrome.runtime.sendMessage({
        type: 'hitomi-enhancer:dict-bundled-tags', queries: batch,
      })) as { ready?: boolean; labels?: (string | null)[] } | undefined;
      if (reply?.ready && reply.labels?.length === batch.length) {
        const labels = reply.labels;
        batch.forEach((q, index) => bundledLabels.set(dictionaryKey(q.text, q.ns), labels[index]));
      }
    } catch {
      // Leave the lookup unresolved: an unavailable dictionary is not a confirmed miss.
    }
  }
}

export async function translateTags(root: ParentNode, s: Settings['translate']): Promise<void> {
  const previous = lastSettings;
  const changed = previous && (previous.tags !== s.tags || previous.target !== s.target || previous.offlineDict !== s.offlineDict);
  if (changed) {
    tagRevision++;
    for (const a of root.querySelectorAll<HTMLAnchorElement>(TAG_SELECTOR)) {
      if (a.dataset.heOrig) {
        a.textContent = a.dataset.heOrig;
        a.title = a.dataset.heOrig;
      }
      delete a.dataset.heTr;
      delete a.dataset.hePending;
    }
  }
  lastSettings = s;
  if (!s.tags) return;
  const revision = tagRevision;
  await loadDict();
  if (revision !== tagRevision) return;
  await Promise.all([loadCache(), loadAuto()]);
  if (revision !== tagRevision) return;

  const localDict = dictFor(s);
  const nodes = [...root.querySelectorAll<HTMLAnchorElement>(TAG_SELECTOR)];
  const useDict = s.offlineDict && s.target === 'zh-Hans';
  if (useDict) {
    const missing = nodes.filter((a) => !a.dataset.heTr && !a.dataset.hePending).map((a) =>
      tagSource(a.getAttribute('href') ?? '', normalizeTagKey(a.dataset.heOrig ?? a.textContent ?? ''))
    ).filter(({ text, ns }) => text && !ehtagLookup(localDict, text, ns));
    await lookupBundledTags(missing);
    if (revision !== tagRevision) return;
  }
  const todo: Array<{ el: HTMLAnchorElement; raw: string; text: string; key: string }> = [];
  let removed = false;
  const renderTag = (a: HTMLAnchorElement, raw: string, label: string, source: 'dict' | 'auto') => {
    const { text, ns } = tagSource(a.getAttribute('href') ?? '', raw.replace(/[♂♀]/g, '').trim());
    const shown = s.target === 'zh-Hans' ? normalizeKnownTagLabel(text, ns, label) : label;
    keepOrig(a, raw);
    a.textContent = shown + genderMark(raw);
    a.title = tagPreviewTitle(raw, shown);
    a.dataset.heTr = source;
  };

  for (const a of nodes) {
    if (a.dataset.heTr || a.dataset.hePending) continue;
    const raw = a.dataset.heOrig ?? (a.textContent ?? '').trim();
    const clean = raw.replace(/[♂♀]/g, '').trim();
    const { text, ns } = tagSource(a.getAttribute('href') ?? '', clean);
    if (!text) continue;
    const label = ehtagLookup(localDict, text, ns) || (useDict ? bundledLabels.get(dictionaryKey(text, ns)) : null);
    if (label) {
      renderTag(a, raw, label, 'dict');
      continue;
    }
    // 热更新重查时，先还原原文；旧译文不能作为下一轮输入，也不能继续留在页面上。
    if (a.dataset.heOrig && a.textContent !== raw) {
      a.textContent = raw;
      a.title = raw;
    }
    if (!/[a-zA-Z぀-ヿ㐀-鿿가-힯]/u.test(text)) continue;

    if (useDict && !bundledLabels.has(dictionaryKey(text, ns))) continue;
    const key = autoKey(text, s.target);
    const stored = shortTagLabel(autoTags[key]);
    if (!stored && Object.hasOwn(autoTags, key)) {
      delete autoTags[key];
      autoPending.set(key, null);
      autoRevision++;
      removed = true;
    }
    const cached = stored || shortTagLabel(cache[cacheKey(text, s.target)]) || shortTagLabel(cache[cacheKey(clean, s.target)]);
    if (cached) {
      renderTag(a, raw, cached, 'auto');
    } else if (!rejectedTags.has(key)) {
      a.dataset.hePending = '1';
      todo.push({ el: a, raw, text, key });
    }
  }
  if (removed) persistAuto();

  const updateCounters = () => {
    document.documentElement.dataset.heDict = useDict ? 'hit:' + nodes.filter((a) => a.dataset.heTr === 'dict').length : 'off';
    document.documentElement.dataset.heAutoTags = 'hit:' + nodes.filter((a) => a.dataset.heTr === 'auto').length;
  };
  updateCounters();
  if (todo.length === 0) return;
  if (s.offlineDict && s.target === 'zh-Hans') {
    void chrome.runtime.sendMessage({ type: 'hitomi-enhancer:dict-ensure' }).catch(() => undefined);
  }
  try {
    const res = (await chrome.runtime.sendMessage({
      type: 'hitomi-enhancer:translate', purpose: 'tag',
      texts: [...new Set(todo.map((t) => t.text))], to: s.target, provider: s.provider,
    })) as { ok?: boolean; map?: Record<string, string> } | undefined;
    if (revision !== tagRevision) return;
    let changed = false;
    for (const { el, raw, text, key } of todo) {
      if (!el.isConnected) continue;
      const value = res?.ok && res.map && Object.hasOwn(res.map, text) ? res.map[text] : undefined;
      const label = shortTagLabel(value);
      if (label) {
        renderTag(el, raw, label, 'auto');
        if (autoTags[key] !== label) {
          autoTags[key] = label;
          autoPending.set(key, label);
          autoRevision++;
          changed = true;
        }
      } else if (value !== undefined) {
        rejectedTags.add(key);
      }
    }
    if (changed) persistAuto();
    updateCounters();
  } catch {
    // 网络失败时保留原标签，下次翻译触发时允许重试。
  } finally {
    if (revision === tagRevision) todo.forEach(({ el }) => { delete el.dataset.hePending; });
  }
}

// ---------- 标题 ----------

const LIST_LIMIT = 15;

/**
 * 译文统一成标题正下方的独立一行 `.he-tr-row`：
 *  - 列表卡：紧跟 `h1.lillie` 之后（在作者行之前），不再塞进色带 h1；
 *  - 详情页：紧跟 `#gallery-brand` 之后，不再塞进标题块内部。
 * 两页位置一致（标题下方第一行），样式共用 `.he-tr-row`（带底色容器，见 PAGE_CSS）。
 */
function hasTrans(host: HTMLElement): boolean {
  if (host.dataset.heTr === '1') return true;
  const next = host.nextElementSibling;
  return !!next && next.classList.contains('he-tr-row');
}

function makeTransRow(text: string): HTMLElement {
  const row = document.createElement('div');
  row.className = 'he-tr-row';
  row.textContent = text;
  return row;
}

function putTrans(host: HTMLElement, text: string): void {
  if (!host.isConnected || host.nextElementSibling?.classList.contains('he-tr-row')) return;
  host.insertAdjacentElement('afterend', makeTransRow(text));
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
  const migrateInline = (host: HTMLElement) => {
    const inline = host.querySelectorAll('.he-tr-title');
    if (!inline.length) return;
    const text = inline[0].textContent?.trim();
    inline.forEach((node) => node.remove());
    if (text) {
      putTrans(host, text);
      host.dataset.heTr = '1';
    } else if (!host.nextElementSibling?.classList.contains('he-tr-row')) {
      delete host.dataset.heTr;
    }
  };
  if (detail) migrateInline(detail);
  if (detail && !hasTrans(detail) && !detail.dataset.hePending) {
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
    (h1) => {
      migrateInline(h1);
      return !hasTrans(h1) && !h1.dataset.hePending;
    }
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
