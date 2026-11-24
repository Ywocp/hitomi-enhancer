/**
 * hitomi 索引解析器：日文名字 → hitomi 的 romaji slug。
 *
 * 为什么必须有这一层：hitomi **没有模糊检索**。检索键是 `<area>/<key>-all.nozomi`，
 * key 逐字符精确且大小写敏感（实测 `artist/tile-all`、`artist/TILER-all` 全部 404），
 * 服务端 `search.html?...` 永远返回 NO RESULTS（检索是纯前端 search.js 做的）。
 * 所以「DLsite / FANZA 上的日文社团名」到「hitomi 的 slug」之间需要四级串联解析。
 *
 * 纯逻辑，不碰 chrome API、不碰 DOM —— 这样能在 node 里直接跑测试
 * （`tools/selftest-bridge.mjs`），不必把规则复制一份到测试里。
 *
 * 四级串联（逐级兜底，命中即停）：
 *   L1 dict 反向索引：离线词库 `dict.json` 的 value（日文原名）反查 key（romaji slug）。
 *     命中率最高，且完全离线。只索引「value 里含假名」的条目 —— 词库里 artist/group 的
 *     value 就是日文原名，而 female/male/reclass 这些的 value 是中文译名，中文当然不该进
 *     反查表（否则「女性」会反查出 `rows:female`）。
 *   L2 假名转写取前缀：汉字会在这一步丢掉（「めめめ大牧場」→ `mememe`），
 *     但正好够当前缀去 L3 补全。
 *   L3 tagindex 前缀补全：`https://tagindex.hitomi.la/<field>/<c1>/<c2>/…/<cN>.json`，
 *     每段一个字符、最多 5 段，返回 `[[name, count, namespace], …]`。
 *     实测该接口带 `Access-Control-Allow-Origin: *`，所以 dlsite 页面上可以直接 fetch。
 *   L4 全 miss 不硬猜：跳错到别人的作品比多一次点击糟得多，交给用户手动补全。
 */
import type { BridgeCandidate, BridgeLevel, BridgeResolve } from './types';

// ---------- 归一化 ----------

/** 全角 ASCII（！-～ 与全角空格）转半角 */
function toHalfWidth(s: string): string {
  return s.replace(/[\uff01-\uff5e]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
}

/** 片假名转平假名（ァ-ヶ 区段整体 -0x60；ヷ-ヺ 单独处理） */
function kataToHira(s: string): string {
  return s
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/\u30f7/g, 'わ')
    .replace(/\u30f8/g, 'ゐ')
    .replace(/\u30f9/g, 'ゑ')
    .replace(/\u30fa/g, 'を')
    .replace(/\u30fd/g, 'ヽ')
    .replace(/\u30fe/g, 'ヾ');
}

/**
 * 归一化成查表键：小写 + 全角转半角 + 片假名转平假名 + 去空白与标点。
 *
 * 为什么要去标点：DLsite 的社团名常带「（株）」「&」「・」，而 hitomi 的 slug 里只有
 * 空格和连字符，两侧写法对不上。实测 `株式会社虎の穴` 在词库里就是无标点的形态。
 * 中黑点「・」既可能是间隔号也可能是装饰，一并去掉。
 */
export function normalizeBridgeKey(raw: string): string {
  if (!raw) return '';
  let s = toHalfWidth(String(raw));
  s = kataToHira(s);
  s = s.toLowerCase();
  s = s.replace(/[\s\u3000]+/g, '');
  // 保留假名（平假名 \u3041-\u3096 / 片假名字母 \u30a1-\u30fa / 长音符 \u30fc / 叠字符号）、
  // 汉字、字母、数字；其余（标点、符号、emoji）全去。
  // 注意 **不能** 用整段 \u3040-\u30ff：那会连带收进中黑点「・」(U+30FB)、
  // 句点「。」「、」也紧邻这个区间，站点名里的装饰点就剥不掉了。
  s = s.replace(/[^\u3041-\u3096\u30a1-\u30fa\u30fc-\u30fe\uff66-\uff9f\u3400-\u4dbf\u4e00-\u9fffa-z0-9]/g, '');
  return s;
}

/** 是否含假名（平假名 / 片假名）。L1 反查表只用含假名的 value。 */
export function hasKana(s: string): boolean {
  return /[\u3041-\u3096\u30a1-\u30fa\uff66-\uff9d]/.test(s);
}

// ---------- L2 假名 → romaji ----------

/** 拗音与常见组合（先长后短匹配，所以放在单字符表之前） */
const DIGRAPHS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', きぇ: 'kye',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', しぇ: 'she',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ちぇ: 'che',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo', じぇ: 'je',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
};

/** 单字符假名表（平假名；片假名在调用前已转平假名） */
const MONOGRAPHS: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', ゐ: 'i', ゑ: 'e', を: 'o', ん: 'n',
  ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ゎ: 'wa', ゕ: 'ka', ゖ: 'ke',
};

/** 促音「っ」后面接的辅音要叠写：`いって` → `itte`。只对这几组有意义。 */
const SOKUON = new Set(['k', 's', 't', 'c', 'p', 'g', 'z', 'd', 'b', 'j', 'h', 'f', 'm', 'r', 'w', 'y', 'v']);

/**
 * L2：假名转写取前缀。
 *
 * 汉字在转写里会丢掉（没有读音信息），所以「めめめ大牧場」只能得到 `mememe` ——
 * 这**正好**够当前缀去 tagindex 补全，不是缺陷。返回空串表示整串没有假名、
 * 无从下手（此时直接 L4，不去瞎猜）。
 *
 * 长音符「ー」直接丢掉（`コーヒー` → `koohi`，hitomi 的 slug 也不带长音）。
 */
export function toRomaji(raw: string): string {
  if (!raw) return '';
  const s = kataToHira(toHalfWidth(String(raw))).toLowerCase();
  let out = '';
  let pendingSokuon = false;

  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    const one = s[i];

    if (one === 'っ') {
      pendingSokuon = true;
      continue;
    }
    if (one === 'ー' || one === '〜' || one === '～') {
      // 长音：延长上一个元音在 romaji 里表现为重复元音，但 hitomi slug 里通常不写，
      // 直接丢（前缀匹配足够用）。
      continue;
    }

    let piece = '';
    if (two.length === 2 && DIGRAPHS[two]) {
      piece = DIGRAPHS[two];
      i++;
    } else if (MONOGRAPHS[one]) {
      piece = MONOGRAPHS[one];
    } else if (/\u3041-\u3096/.test(one)) {
      // 表里没覆盖到的平假名（罕见），跳过而不是猜
      continue;
    } else if (/[a-z0-9]/.test(one)) {
      piece = one;
    } else {
      // 汉字 / 标点：转写里丢掉
      continue;
    }

    if (pendingSokuon && piece) {
      pendingSokuon = false;
      const head = piece[0];
      if (SOKUON.has(head)) piece = head + piece;
    }
    out += piece;
  }

  return out;
}

// ---------- L1 dict 反向索引 ----------

/** 反查表的一条：日文原名归一化后对应的 slug 与命名空间 */
export interface ReverseEntry {
  slug: string;
  ns: string;
}

/** 只对这些命名空间建反查表。rows/reclass/language 的 value 是中文，进去只会污染。 */
const INDEXED_NS = ['artist', 'group', 'parody', 'character', 'cosplayer'];

/**
 * 从 `dict.json` 的 `m`（`ns:slug` → 显示名）建反向索引：日文原名 → [slug]。
 *
 * 只收「含假名」的 value，且只收 `ns:slug` 形态的键（裸名 `tiler` 与 `artist:tiler`
 * 指的是同一条，收两遍只会让候选里出现重复项）。
 *
 * 实测规模：82,791 条总条目里 44,778 条带命名空间，其中含假名的约 17,000 条。
 */
export function buildReverseIndex(m: Record<string, string> | null | undefined): Map<string, ReverseEntry[]> {
  const index = new Map<string, ReverseEntry[]>();
  if (!m) return index;

  for (const key of Object.keys(m)) {
    const at = key.indexOf(':');
    if (at <= 0) continue;
    const ns = key.slice(0, at);
    if (!INDEXED_NS.includes(ns)) continue;
    const slug = key.slice(at + 1);
    if (!slug) continue;

    const value = m[key];
    if (!value || !hasKana(value)) continue;

    const norm = normalizeBridgeKey(value);
    if (!norm) continue;

    const list = index.get(norm);
    if (list) {
      if (!list.some((e) => e.slug === slug && e.ns === ns)) list.push({ slug, ns });
    } else {
      index.set(norm, [{ slug, ns }]);
    }
  }
  return index;
}

/** L1：整串精确命中（归一化后）。命中多条时全部返回。 */
export function lookupDict(name: string, index: Map<string, ReverseEntry[]>): ReverseEntry[] {
  const norm = normalizeBridgeKey(name);
  if (!norm) return [];
  return index.get(norm) ?? [];
}

/** L1 的「包含」兜底：站点名字常带后缀（「（株）」「BGM」），整串对不上时找被包含的那条 */
export function lookupDictLoose(name: string, index: Map<string, ReverseEntry[]>): ReverseEntry[] {
  const norm = normalizeBridgeKey(name);
  if (norm.length < 2) return [];
  const out: ReverseEntry[] = [];
  for (const [key, entries] of index) {
    if (key.length < 2) continue;
    if (norm.includes(key) || key.includes(norm)) {
      for (const e of entries) {
        if (!out.some((o) => o.slug === e.slug && o.ns === e.ns)) out.push(e);
      }
    }
    if (out.length >= 8) break;
  }
  return out;
}

// ---------- 候选排序 ----------

/** 去掉 slug 里的空格与连字符，用来跟转写串比前缀 */
function squash(s: string): string {
  return s.toLowerCase().replace(/[\s\-_]+/g, '');
}

/** 两个串的最长公共前缀长度 */
export function commonPrefixLen(a: string, b: string): number {
  const n = Math.min(a.length, b.length);
  let i = 0;
  while (i < n && a[i] === b[i]) i++;
  return i;
}

/**
 * 候选排序：前缀命中后可能一堆候选（`meme` 有 10 条），按
 *   1. 去空格后的最长公共前缀长度（降序）
 *   2. 长度差（升序，越接近越可能是同一个）
 *   3. count（降序）
 * 排序取前 `limit` 条。**不自动跳** —— 解析错跳到别人的作品比多一次点击糟得多。
 */
export function rankCandidates(
  romaji: string,
  candidates: BridgeCandidate[],
  limit = 5
): BridgeCandidate[] {
  const probe = squash(romaji);
  const seen = new Set<string>();
  const uniq: BridgeCandidate[] = [];
  for (const c of candidates) {
    const k = `${c.ns}:${c.slug}`;
    if (seen.has(k)) continue;
    seen.add(k);
    uniq.push(c);
  }

  uniq.sort((a, b) => {
    const pa = commonPrefixLen(probe, squash(a.slug));
    const pb = commonPrefixLen(probe, squash(b.slug));
    if (pa !== pb) return pb - pa;
    const la = Math.abs(squash(a.slug).length - probe.length);
    const lb = Math.abs(squash(b.slug).length - probe.length);
    if (la !== lb) return la - lb;
    return b.count - a.count;
  });

  return uniq.slice(0, limit);
}

// ---------- L3 tagindex ----------

/** tagindex 返回的三元组 */
export type TagIndexRow = [string, number, string];

/** 把 romaji 前缀切成最多 5 段，每段一个字符 */
export function tagIndexPath(field: string, prefix: string): string {
  const chars = Array.from(prefix.toLowerCase()).slice(0, 5);
  if (chars.length === 0) return '';
  return `${field}/${chars.map(encodeURIComponent).join('/')}.json`;
}

/**
 * 解析 tagindex 的返回。只在**本地**做形状校验：上游偶尔返回 `[]` 或坏 JSON。
 *
 * 为什么 `field` 用 `global` 而不是具体命名空间：`global` 跨命名空间返回
 * （artist / group / character 混排），兜底时比单 field 覆盖更广 —— 站点上的社团名
 * 有时候其实被 hitomi 收录成了 artist。代价是候选里会混入别的类型，靠排序与用户点击区分。
 */
export function parseTagIndex(json: unknown, field: string): BridgeCandidate[] {
  if (!Array.isArray(json)) return [];
  const out: BridgeCandidate[] = [];
  for (const row of json) {
    if (!Array.isArray(row) || row.length < 2) continue;
    const slug = typeof row[0] === 'string' ? row[0] : '';
    const count = typeof row[1] === 'number' ? row[1] : 0;
    const ns = typeof row[2] === 'string' && row[2] ? row[2] : field;
    if (!slug) continue;
    out.push({ slug, count, ns, from: 'tagindex' });
  }
  return out;
}

// ---------- 跳转地址 ----------

/** dict 的命名空间 → 站点 URL 的 area 段（parody 在站点上叫 series） */
export function areaOf(ns: string): string {
  if (ns === 'parody' || ns === 'series') return 'series';
  if (ns === 'cosplayer') return 'tag';
  if (ns === 'tag') return 'tag';
  return ns || 'tag';
}

/**
 * 拼 hitomi 索引页地址。
 *
 * 语言后缀：`chinese` 对齐 index-chinese 视图；`all` 结果更全但混语种。
 * slug 里的空格要编码成 `%20` —— hitomi 接受 `tanuki%20soft`，但不接受 `+`。
 */
export function bridgeUrl(slug: string, ns: string, language: 'chinese' | 'all' = 'chinese'): string {
  const area = areaOf(ns);
  const lang = language === 'all' ? 'all' : 'chinese';
  return `https://hitomi.la/${area}/${encodeURIComponent(slug)}-${lang}.html`;
}

// ---------- 站点字段归类 ----------

/** DLsite 的「作者类」标签。两代 DOM 共存，实测 RJ01777568 同时出现「作者 / シナリオ / イラスト」。 */
const DLSITE_AUTHOR_LABELS = ['作者', 'イラスト', 'シナリオ', '漫画', '原作', '著者', '作画'];
/** DLsite 的「社团类」标签 */
const DLSITE_GROUP_LABELS = ['サークル名', 'ブランド名'];
/** FANZA 的「作者类」标签 */
const FANZA_AUTHOR_LABELS = ['作者', '原作', 'イラスト'];
/** FANZA 的「社团类」标签 */
const FANZA_GROUP_LABELS = ['サークル', 'ブランド', 'レーベル', 'メーカー'];

/**
 * 站点字段标签 → 落哪个命名空间。
 *
 * 抽成纯函数是为了能在 node 里直接测：这些标签来自对真实作品页的逐页取样，
 * 只认特定几个日文词，改错一个字符就会静默漏掉整行（表现为「作者按钮不见了」）。
 */
export function fieldNsOf(label: string, site: 'dlsite' | 'fanza'): 'artist' | 'group' | null {
  const l = label.replace(/[\s\u00a0]+/g, '').trim();
  const authors = site === 'dlsite' ? DLSITE_AUTHOR_LABELS : FANZA_AUTHOR_LABELS;
  const groups = site === 'dlsite' ? DLSITE_GROUP_LABELS : FANZA_GROUP_LABELS;
  if (groups.includes(l)) return 'group';
  if (authors.includes(l)) return 'artist';
  return null;
}

/**
 * 站点「字段值」拆成一个个名字。
 *
 * 有 <a> 链接时逐个链接取；纯文本行（老模板）按顿号/逗号/斜杠切开 ——
 * FANZA 的「作者」一格常常写成「A、B」这种多人形式，不切会把两个人名当成一个去查。
 */
export function splitFieldValues(raw: string): string[] {
  return raw
    .split(/[、,，／/]|\s{2,}/)
    .map((s) => s.replace(/[\s\u00a0]+/g, ' ').trim())
    .filter((s) => s.length > 0);
}

// ---------- 串联 ----------

export interface ResolveInput {
  /** 站点上读到的原始名字 */
  name: string;
  /** 期望的命名空间（group / artist），用于给 L1 命中加权 */
  ns?: string;
  /** L1 反查表 */
  index: Map<string, ReverseEntry[]>;
  /** L3 取数函数（测试里注入桩，生产走 fetch）。不传则跳过 L3。 */
  fetchTagIndex?: (path: string) => Promise<unknown>;
  /** 候选上限 */
  limit?: number;
}

/**
 * 四级串联解析。命中即停，返回带解析链的结果（`level` 说明是哪一级给出的）。
 *
 * 注意 L2 只在**有假名**时才有意义；整串是汉字时直接 L4，不去乱猜一个前缀。
 */
export async function resolveBridge(input: ResolveInput): Promise<BridgeResolve> {
  const { name, ns, index, fetchTagIndex } = input;
  const limit = input.limit ?? 5;
  const key = normalizeBridgeKey(name);
  const romaji = toRomaji(name);

  const result: BridgeResolve = { name, key, romaji, candidates: [], level: 'miss' };
  if (!key) return result;

  // L1：整串精确命中
  let hits = lookupDict(name, index);
  // L1 宽松：站点名字带后缀时找被包含的那条
  if (hits.length === 0) hits = lookupDictLoose(name, index);

  if (hits.length > 0) {
    // 同名的 artist 与 group 都命中时，优先用户期望的那个命名空间
    const preferred = ns ? hits.filter((h) => h.ns === ns) : [];
    const use = preferred.length > 0 ? preferred : hits;
    result.candidates = rankCandidates(
      romaji,
      use.map((h) => ({ slug: h.slug, count: 0, ns: h.ns, from: 'dict' as BridgeLevel })),
      limit
    );
    result.level = 'dict';
    return result;
  }

  // L2 + L3：假名转写前缀 → tagindex 补全
  if (romaji.length >= 2 && fetchTagIndex) {
    // global 跨命名空间返回，兜底覆盖更广；解析出候选后再按排序区分类型
    const path = tagIndexPath('global', romaji);
    if (path) {
      let raw: unknown = null;
      try {
        raw = await fetchTagIndex(path);
      } catch {
        raw = null;
      }
      const cands = parseTagIndex(raw, 'global');
      if (cands.length > 0) {
        // 只留真的跟转写串同前缀的（tagindex 是按路径前缀返回的，但保险起见再筛一次）
        const probe = squash(romaji);
        const samePrefix = cands.filter((c) => squash(c.slug).startsWith(probe.slice(0, Math.min(3, probe.length))));
        result.candidates = rankCandidates(romaji, samePrefix.length > 0 ? samePrefix : cands, limit);
        result.level = 'tagindex';
        return result;
      }
    }
    result.level = romaji ? 'translit' : 'miss';
  }

  return result;
}
