/**
 * EhTagTranslation 离线词库：解析与查表。
 *
 * 纯逻辑，不碰 chrome API —— background 拉取后调 `parseEhtagDatabase`，
 * content script 只调 `ehtagLookup` / `namespaceFromHref`，便于单独验证。
 *
 * 发布库形状（`db.text.json` / `db.html.json` 同构，只是 intro 一个是纯文本一个是 HTML）：
 *   {
 *     repo: '…', head: { sha, message },
 *     version: 7,
 *     data: [
 *       { namespace: 'female', frontMatters: {…}, count: 613,
 *         data: { apron: { name: '围裙', intro: '…', links: '…' }, … } },
 *       …
 *     ]
 *   }
 *
 * 生成的 `EhtagCache.map` 同时写两种 key：
 *   - 全 slug `female:apron`：无歧义，命中优先用（详情页标签区的 href 能定位到 namespace）。
 *   - 裸名 `apron`：hitomi 页面的标签链接大多只显示裸名，href 里也不一定带 namespace，
 *     所以必须有裸名兜底，否则词库基本用不上。
 */

import type { DictPayload, EhtagCache } from './types';

/** 词库里的单条词条（只取用得到的字段） */
interface EhtagEntry {
  name?: string;
  intro?: string;
  links?: string;
}

interface EhtagNamespaceBlock {
  namespace?: string;
  data?: Record<string, EhtagEntry | undefined> | null;
}

interface EhtagDatabase {
  version?: number;
  data?: EhtagNamespaceBlock[] | null;
  /** 上游仓库 head，只取 sha 用来判断词库版本 */
  head?: { sha?: string; message?: string } | null;
}

// 裸名冲突时的命名空间优先级（越小越优先）。
// `reclass` / `rows` 是词库自己的元数据命名空间（rows 里放的是命名空间自身的中文名，如 female→女性），
// 它们和真实标签撞名时几乎总是真实标签更该赢（例如裸名 `group` 是恋物标签「乱交」，不是 rows 里的「团队」），所以排在最后。
const NS_PRIORITY = [
  'female',
  'male',
  'mixed',
  'other',
  'language',
  'parody',
  'character',
  'artist',
  'group',
  'cosplayer',
  'location',
  'reclass',
  'rows',
];

/** hitomi 标签链接里可能出现的 namespace 段，用来从 href 反推全 slug */
const HREF_NS = new Set([
  'female',
  'male',
  'mixed',
  'other',
  'language',
  'parody',
  'series',
  'character',
  'artist',
  'group',
  'cosplayer',
  'location',
]);

function priorityOf(ns: string): number {
  const i = NS_PRIORITY.indexOf(ns);
  return i < 0 ? NS_PRIORITY.length : i;
}

/** 归一化标签文本成查表 key：去掉 hitomi 的性别符号、压缩空白、转小写。站点上标签文本可能是 `apron ♀`、`Sole Male`、`sole male` 这类写法。 */
export function normalizeTagKey(raw: string): string {
  return raw
    .replace(/[♀♂]/g, '')
    .replace(/[\u00a0\t\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * 从 hitomi 标签链接反推 namespace，拿不到就返回 undefined（调用方回落裸名查表）。
 *
 * 站点真实形态（首页实测）：
 *   - `/tag/female%3Amermaid-all.html` —— 冒号被转义成 %3A，先解码再取冒号前缀
 *   - `/tag/group-all.html` —— 没有 namespace 前缀，只能查裸名
 *   - `/series/blue%20archive-all.html`、`/character/xxx-all.html`、`/artist/xxx-all.html`
 */
export function namespaceFromHref(href: string): string | undefined {
  if (!href) return undefined;
  let path = href;
  try {
    path = decodeURIComponent(href);
  } catch {
    /* 含非法 % 序列时保持原样 */
  }
  // /tag/<ns>:<key>-all.html —— 冒号前就是 namespace
  const slug = /\/tag\/([a-z]+):/i.exec(path);
  if (slug) return slug[1].toLowerCase();
  // /<ns>/<key>-all.html|.html
  const seg = /\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(path);
  if (seg) {
    const ns = seg[1].toLowerCase();
    // series 是站点叫法，词库里叫 parody
    if (ns === 'series') return 'parody';
    if (HREF_NS.has(ns)) return ns;
  }
  return undefined;
}

// 把词库里的 `name` 归一成**纯文本**。
// 为什么必须有这一步：上游同时发布 `db.text.json` 与 `db.html.json`，两者结构同构，但 **html 版的 name 是 HTML 片段**：
// "name": "<p><img src=\"...\" alt=\"裤袜图标\">连裤袜</p>" 而这两个源在 `EHTAG_SOURCES` 里是**主备关系**，主源拉取失败就会落到 html 版。
export function stripHtml(raw: string): string {
  // 顺序很重要：**先反转义再剥标签**，而且要绕两圈。
  // 上游 db.html.json 里两种形态同时存在："<p>女性</p>" 与 "&lt;p&gt;女性&lt;/p&gt;"。
  // v0.6.9 写成了「先剥标签、后反转义」，转义形态在那一步还没有字面 '<'，
  // 标签被完整留下 —— 这就是用户看到的「标签两侧出现 <p>」。
  let v = raw;
  for (let i = 0; i < 2; i++) {
    v = v
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ');
    // 图标的 alt 是「裤袜图标」这种描述，不是标签名；连同标签一起丢掉，别污染译文
    v = v.replace(/<[^>]*>/g, '');
  }
  // &amp; 放最后，避免 &amp;lt; 被二次解成 '<'
  return v.replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

/** 给「可能来自本地缓存 / 云同步的旧译文」用的守卫：老版本存进来的 <p>…</p> 一律在展示前剥掉 */
export function sanitizeText(raw: string | undefined | null): string {
  if (!raw) return '';
  return raw.includes('<') || raw.includes('&lt;') ? stripHtml(raw) : raw;
}

/** 词条是否真的提供了译文：中文名和原名一样（如 parody:rewrite → "Rewrite"）就没必要占用 key */
function isTranslated(key: string, name: string): boolean {
  return name.toLowerCase() !== key;
}

/**
 * 裸名冲突裁决：同一裸名在多个 namespace 下有不同中文名时选一个。
 *
 * 策略（按优先级比较，全平才按 namespace 字典序兜底，保证结果稳定可复现）：
 *   1. 先按 NS_PRIORITY 挑「语境更重要」的 namespace（理由见 NS_PRIORITY 注释）。
 *   2. 同 namespace（不可能，namespace:key 唯一）→ 比中文名长度，短的更适合塞进标签栏。
 *
 * 之所以不留数组做多解：hitomi 的标签链接没有可靠的 namespace 信息，
 * 查表必须一次给定一个字符串；留多解会让渲染端拿不到确定的展示文本。
 * 需要无歧义时靠全 slug（href 能解析出 namespace 时）命中，那条路径永远精确。
 */
function betterBare(
  a: { ns: string; name: string },
  b: { ns: string; name: string }
): { ns: string; name: string } {
  const pa = priorityOf(a.ns);
  const pb = priorityOf(b.ns);
  if (pa !== pb) return pa < pb ? a : b;
  if (a.name.length !== b.name.length) return a.name.length < b.name.length ? a : b;
  return a.ns.localeCompare(b.ns) <= 0 ? a : b;
}

/** 紧凑传输形状 → EhtagCache。捆绑词库（`public/dict.json`）与云端同步下来的那份都是这个形状，两边共用同一套校验，避免「本地能读、云端读崩」。 */
export function fromDictPayload(raw: unknown, fallbackAt: number): EhtagCache | null {
  const p = raw as Partial<DictPayload> | null | undefined;
  const map = p?.m;
  if (!map || typeof map !== 'object') return null;
  const count = Number(p?.c) || Object.keys(map).length;
  // 条数太少说明文件坏了（正常 3.9 万条）；宁可当没有，也不要拿半份词库顶替
  if (count < 1000) return null;
  return {
    updatedAt: Number(p?.u) || fallbackAt,
    count,
    map: map as Record<string, string>,
    head: typeof p?.h === 'string' && p.h ? p.h : undefined,
  };
}

/** EhtagCache → 紧凑传输形状 */
export function toDictPayload(cache: EhtagCache): DictPayload {
  return { u: cache.updatedAt, c: cache.count, m: cache.map, ...(cache.head ? { h: cache.head } : {}) };
}

/** 解析发布库 JSON → EhtagCache（updatedAt 由调用方给，用拉取完成时间当版本戳） */
export function parseEhtagDatabase(raw: unknown, updatedAt: number): EhtagCache {
  const db = raw as EhtagDatabase | null;
  const blocks = Array.isArray(db?.data) ? db.data : null;
  if (!blocks) throw new Error('词库结构异常：缺少 data 数组');

  const map: Record<string, string> = {};
  const bare = new Map<string, { ns: string; name: string }>();
  let count = 0;

  for (const block of blocks) {
    const ns = (block?.namespace ?? '').trim().toLowerCase();
    if (!ns || !block?.data) continue;

    for (const [rawKey, entry] of Object.entries(block.data)) {
      // 上游 html 版的 name 是 HTML 片段，必须先剥成纯文本（见 stripHtml 的注释）
      const name = typeof entry?.name === 'string' ? stripHtml(entry.name) : '';
      if (!name) continue;
      const key = normalizeTagKey(rawKey);
      if (!key) continue;

      const translated = isTranslated(key, name);
      if (translated) count += 1;

      // 未汉化的词条也要占住全 slug：否则 `parody:rewrite` 查不到会回落到裸名，
      // 而裸名 `rewrite` 被别的 namespace（reclass）占了中文名「改写」，
      // 站点的 Rewrite 作品就会显示成「改写」。占位值就是原名，渲染结果与原文本一致。
      map[`${ns}:${key}`] = name;
      if (!translated) continue;

      // 裸名只收汉化过的词条——原名没有信息量，收了只会和别处同名词条抢 key。
      const prev = bare.get(key);
      bare.set(key, prev ? betterBare(prev, { ns, name }) : { ns, name });
    }
  }

  if (count < 1000) throw new Error(`词库结构异常：只解析到 ${count} 条词条`);

  for (const [key, win] of bare) map[key] = win.name;

  // 上游 commit sha 用来判「是不是同一版」：单比时间戳会让两台设备来回推同一份词库
  const head = typeof db?.head?.sha === 'string' ? db.head.sha.slice(0, 12) : undefined;
  return { updatedAt, count, map, ...(head ? { head } : {}) };
}

/** 定向修正已知的词库/机翻异名；只影响指定标签与译名，不覆盖其他版本的词条。 */
export function normalizeKnownTagLabel(raw: string, ns: string | undefined, label: string): string {
  const key = normalizeTagKey(raw);
  const namespace = ns?.toLowerCase();
  const value = normalizeTagKey(label);
  const bbm = key === 'male:bbm' || (key === 'bbm' && (!namespace || namespace === 'male'));
  const bbw = key === 'female:bbw' || (key === 'bbw' && (!namespace || namespace === 'female'));
  if (bbm && value === '大码美男') return '胖男人';
  if (bbw && value === '大码美女') return '胖女人';
  return label;
}

/** 查表：有 namespace 先精确查全 slug，未命中再查裸名。词库未安装（null）时一律返回 undefined，调用方自然回落在在线机翻链路上。 */
export function ehtagLookup(
  dict: EhtagCache | null,
  raw: string,
  ns?: string
): string | undefined {
  if (!dict?.map) return undefined;
  const key = normalizeTagKey(raw);
  if (!key) return undefined;
  // 词库里未汉化的词条存的是「原名占位」（value 与 key 仅大小写不同，如 parody:rewrite → "Rewrite"）。
  // 它们不是可用译文：返回占位会让调用方误以为词库命中而跳过在线机翻，表现为「部分 tag 没有翻译」。
  // 返回 undefined 让调用方自然回落到缓存 / 机翻。
  const pick = (v: string | undefined): string | undefined => {
    if (v === undefined) return undefined;
    const s = v.includes('<') || v.includes('&lt;') ? stripHtml(v) : v;
    const label = normalizeKnownTagLabel(key, ns, s);
    return normalizeTagKey(label) === key ? undefined : label;
  };
  if (ns) {
    const full = `${ns.toLowerCase()}:${key}`;
    // 全 slug 存在但只是原名占位时**不要**回落到裸名：裸名可能被别的 namespace 占用（rewrite 的坑）。
    if (full in dict.map) return pick(dict.map[full]);
  }
  return pick(dict.map[key]);
}
