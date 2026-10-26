/**
 * 云同步的**纯逻辑层**：文档结构、同步范围、差异计算、合并裁决、时钟校正。
 *
 * 这里刻意**不碰任何 chrome API**，这样 `tools/selftest-sync.mjs` 能用 esbuild
 * 把它转成 CJS 后直接在 Node 里跑，测的是线上那份代码而不是副本。
 *
 * 设计依据：`需求-云同步-v0.6.0.md`。三条不能松的规则：
 *  1. 删除必须写墓碑（`l:'none'`）并参与时间戳比较，否则并集合并会让删掉的标签复活；
 *  2. 首次合并**绝不传播删除**——没有基线时无法区分「这边删了」和「那边新加」；
 *  3. 时间戳相同时用 deviceId 字典序决胜，保证所有设备算出同一个结果。
 */
import { AUTO_TAG_KEY, DEFAULT_SETTINGS, type Settings } from './types';

export { AUTO_TAG_KEY };

export const SYNC_APP = 'hitomi-enhancer';
export const SYNC_VERSION = 1;
/** 云端文件名与目录（四个后端统一） */
export const SYNC_DIR = 'hitomi-enhancer';
export const SYNC_FILE = 'sync.json';
export const SYNC_BAK_COUNT = 3;

/** 一个标签所属的栏；'none' 是墓碑（表示「已删除」，参与 LWW 比较） */
export type TagList = 'favorite' | 'disliked' | 'blocked';
export type TagState = TagList | 'none';

export interface TagEntry {
  l: TagState;
  /** 毫秒时间戳 */
  t: number;
  /** 写入设备 id，同毫秒决胜用 */
  d: string;
}

export interface SettingEntry {
  v: unknown;
  t: number;
  d: string;
}

export interface SyncDoc {
  app: typeof SYNC_APP;
  version: number;
  updatedAt: number;
  device: string;
  rev: number;
  tags: Record<string, TagEntry>;
  settings: Record<string, SettingEntry>;
  /**
   * 词库里查不到、被在线机翻过的标签译文（详见 `AutoTagEntry`）。
   * 老文档没有这个字段是合法的，读取时按空表处理。
   */
  autoTags: Record<string, AutoTagEntry>;
}

/**
 * 自动翻译的标签条目。
 *
 * 与词库译文**刻意分开存放**：词库是权威数据（随订阅更新，用户可重建），
 * 自动翻译是本地补救（机器翻译，随时可能被词库取代）。分开的好处是
 * 词库一更新就能精确地把被覆盖的条目删掉，而不必去猜某条译文来自哪一侧。
 *
 * key 用 `${目标语言}|${slug}`，因为同一标签在不同目标语言下的译文不同，
 * 用户切换语言后两种译文都要能各自命中。
 */
export interface AutoTagEntry {
  /** 译文 */
  v: string;
  t: number;
  d: string;
}

/** 自动翻译的本地存储键由 types 统一导出（content 侧也写它，只能有一个定义处） */
export function autoTagKey(slug: string, target: string): string {
  return `${target}|${slug.toLowerCase()}`;
}

/**
 * 参与同步的设置叶子路径（白名单，其余一律不传）。
 *
 * 刻意排除：
 * - `enabled`：总开关是设备级的，这台关了不代表那台也关；
 * - `download.*`：并发数取决于机器性能，目录相关更是本机概念；
 * - `highlight.picking`：只是面板上的临时拾取模式，不该跨设备；
 * - `filter.blacklist`：v0.5.0 已废弃，恒为空；
 * - `adblock.subsUpdatedAt`：本地缓存时间戳。
 */
export const SYNC_SETTING_PATHS = [
  'filter.enabled',
  'filter.types',
  'filter.languages',
  'filter.minPages',
  'filter.maxPages',
  'filter.autoNext',
  'enhance.expandTags',
  'enhance.showPages',
  'enhance.openGalleryInNewTab',
  'highlight.chipOpen',
  'enhance.pageJump',
  'enhance.seamless',
  'enhance.seamlessPages',
  'enhance.readerOverlay',
  'translate.ui',
  'translate.tags',
  'translate.titles',
  'translate.target',
  'translate.provider',
  'translate.offlineDict',
  'adblock.enabled',
  'adblock.useSubscriptions',
  'adblock.subscriptions',
  'reader.mode',
  'reader.fit',
  'reader.preload',
  'reader.shortcuts',
  'ui.sidebarOpen',
] as const;

export type SyncSettingPath = (typeof SYNC_SETTING_PATHS)[number];

/** 标签栏按优先级从高到低，合并时同时间戳用这个顺序决胜 */
export const TAG_PRIORITY: TagList[] = ['blocked', 'disliked', 'favorite'];

/** 本机元数据，存 `chrome.storage.local['sync:meta']`，**不进 Settings**（避免被「导出配置」带出去） */
export interface SyncMeta {
  provider: 'off' | 'webdav' | 'baidu';
  deviceId: string;
  rev: number;
  /** 云端最后已知 updatedAt（时钟校正的基准） */
  updatedAt: number;
  lastSyncAt: number;
  lastError?: string;
  tags: Record<string, TagEntry>;
  settings: Record<string, SettingEntry>;
  /** 自动翻译的标签译文（与 tags/settings 平行，同样逐条 LWW） */
  autoTags: Record<string, AutoTagEntry>;
  pending: boolean;
  /** 首次「以云端为准」覆盖本地前的备份，可回滚 */
  backup?: { at: number; doc: SyncDoc };
  /** 凭据（仅存本机）；导出一律剔除 */
  creds?: Record<string, string>;
  /** 首次连接还没选过策略时为 true */
  needsResolve?: boolean;
}

export const SYNC_META_KEY = 'sync:meta';

export function newDeviceId(): string {
  const rnd = Math.random().toString(36).slice(2, 8);
  return `d-${Date.now().toString(36).slice(-4)}${rnd}`;
}

export function emptyMeta(): SyncMeta {
  return {
    provider: 'off',
    deviceId: newDeviceId(),
    rev: 0,
    updatedAt: 0,
    lastSyncAt: 0,
    tags: {},
    settings: {},
    autoTags: {},
    pending: false,
  };
}

// ---------------------------------------------------------------- 路径读写

/** 读 `a.b.c` 形式的叶子；缺失返回 undefined */
export function getPath(obj: unknown, path: string): unknown {
  let cur = obj as Record<string, unknown> | undefined;
  for (const k of path.split('.')) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[k] as Record<string, unknown> | undefined;
  }
  return cur;
}

function setPath(obj: Record<string, unknown>, path: string, value: unknown): void {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    const next = cur[k];
    if (next == null || typeof next !== 'object' || Array.isArray(next)) cur[k] = {};
    cur = cur[k] as Record<string, unknown>;
  }
  cur[keys[keys.length - 1]] = value;
}

function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }
  return false;
}

/** 把 settings 里的同步范围摊平成 `{ path: value }` */
export function flattenSettings(s: Settings): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const p of SYNC_SETTING_PATHS) {
    const v = getPath(s, p);
    if (v !== undefined) out[p] = Array.isArray(v) ? [...v] : v;
  }
  return out;
}

/** 当前标签状态：`{ slug: 栏 }`，不含墓碑 */
export function flattenTags(s: Settings): Record<string, TagList> {
  const out: Record<string, TagList> = {};
  for (const l of TAG_PRIORITY) for (const slug of s.highlight[l] ?? []) if (!(slug in out)) out[slug] = l;
  return out;
}

// ---------------------------------------------------------------- 差异计算

/** 对比两份 settings，返回变化了的同步路径 → 新值 */
export function diffSettings(prev: Settings | null, next: Settings): Record<string, unknown> {
  const a = prev ? flattenSettings(prev) : {};
  const b = flattenSettings(next);
  const out: Record<string, unknown> = {};
  for (const p of SYNC_SETTING_PATHS) {
    if (!sameValue(a[p], b[p])) out[p] = b[p];
  }
  return out;
}

/** 对比两份 settings，返回变化了的标签 → 新状态（消失即墓碑） */
export function diffTags(prev: Settings | null, next: Settings): Record<string, TagState> {
  const a = prev ? flattenTags(prev) : {};
  const b = flattenTags(next);
  const out: Record<string, TagState> = {};
  for (const [slug, l] of Object.entries(b)) if (a[slug] !== l) out[slug] = l;
  for (const slug of Object.keys(a)) if (!(slug in b)) out[slug] = 'none';
  return out;
}

/**
 * 让 meta 追上当前本地状态：**只在真正不同时才打新时间戳**。
 * 每次推送前都会跑一遍，所以即便某次 `storage.onChanged` 丢了也不会漏同步。
 *
 * `autoTags` 传当前本地的自动翻译表（`tagAuto`）：新增/改译文打新时间戳，
 * 本地消失的条目写成墓碑（`v:''`），这样别的设备也会跟着删掉。
 */
export function reconcileMeta(
  settings: Settings,
  meta: SyncMeta,
  now: number,
  device: string,
  autoTags?: Record<string, string>
): { meta: SyncMeta; changed: boolean } {
  let changed = false;
  const tags = { ...meta.tags };
  const sets = { ...meta.settings };
  const autos = { ...meta.autoTags };

  for (const [slug, l] of Object.entries(diffTags(settingsAsPrev(tags), settings))) {
    tags[slug] = { l, t: now, d: device };
    changed = true;
  }
  for (const p of SYNC_SETTING_PATHS) {
    const cur = getPath(settings, p);
    const ent = sets[p];
    if (!ent || !sameValue(ent.v, cur)) {
      sets[p] = { v: Array.isArray(cur) ? [...(cur as unknown[])] : cur, t: now, d: device };
      changed = true;
    }
  }
  if (autoTags) {
    for (const [key, v] of Object.entries(autoTags)) {
      const ent = autos[key];
      if (!ent || ent.v !== v) {
        autos[key] = { v, t: now, d: device };
        changed = true;
      }
    }
    for (const key of Object.keys(autos)) {
      // 本地已经没有这条，而 meta 里还不是墓碑 → 记一次删除
      if (!(key in autoTags) && autos[key].v !== '') {
        autos[key] = { v: '', t: now, d: device };
        changed = true;
      }
    }
  }
  if (!changed) return { meta, changed: false };
  return { meta: { ...meta, tags, settings: sets, autoTags: autos }, changed: true };
}

/**
 * 反推出「meta 所描述的那份标签状态」，供 `diffTags` 使用。
 * 墓碑不进 Settings，所以这里只保留非 none 的项。
 */
function settingsAsPrev(tags: Record<string, TagEntry>): Settings {
  const base = structuredClone(DEFAULT_SETTINGS);
  const out: Record<TagList, string[]> = { favorite: [], disliked: [], blocked: [] };
  for (const [slug, ent] of Object.entries(tags)) {
    if (ent.l !== 'none') out[ent.l].push(slug);
  }
  base.highlight.favorite = out.favorite;
  base.highlight.disliked = out.disliked;
  base.highlight.blocked = out.blocked;
  return base;
}

// ---------------------------------------------------------------- 文档构造

export function emptyDoc(device: string, now = 0): SyncDoc {
  return { app: SYNC_APP, version: SYNC_VERSION, updatedAt: now, device, rev: 0, tags: {}, settings: {}, autoTags: {} };
}

export function isSyncDoc(x: unknown): x is SyncDoc {
  if (!x || typeof x !== 'object') return false;
  const d = x as Partial<SyncDoc>;
  return (
    d.app === SYNC_APP &&
    typeof d.version === 'number' &&
    typeof d.updatedAt === 'number' &&
    typeof d.rev === 'number' &&
    !!d.tags &&
    typeof d.tags === 'object' &&
    !!d.settings &&
    typeof d.settings === 'object'
  );
}

/** 老文档可能没有 autoTags，统一补齐成空表（就地返回新对象，不改入参） */
export function withDefaults(doc: SyncDoc): SyncDoc {
  if (doc.autoTags && typeof doc.autoTags === 'object') return doc;
  return { ...doc, autoTags: {} };
}

/** 由本地状态 + meta 组装出要上传的文档 */
export function buildDoc(
  settings: Settings,
  meta: SyncMeta,
  now: number,
  device: string,
  autoTags?: Record<string, string>
): SyncDoc {
  const { meta: m } = reconcileMeta(settings, meta, now, device, autoTags);
  return {
    app: SYNC_APP,
    version: SYNC_VERSION,
    updatedAt: now,
    device,
    rev: m.rev + 1,
    tags: m.tags,
    settings: m.settings,
    autoTags: m.autoTags,
  };
}

// ---------------------------------------------------------------- 合并裁决

/** 通用 LWW：时间戳大的胜；同毫秒用设备 id 字典序决胜（保证各设备算出同一结果） */
function latest<T extends { t: number; d: string }>(a: T | undefined, b: T | undefined): T | undefined {
  if (!a) return b;
  if (!b) return a;
  if (a.t !== b.t) return a.t > b.t ? a : b;
  if (a.d !== b.d) return a.d > b.d ? a : b;
  return a;
}

const pickTag = latest<TagEntry>;

function rankOf(l: TagState): number {
  const i = TAG_PRIORITY.indexOf(l as TagList);
  return i < 0 ? TAG_PRIORITY.length : i; // 墓碑排最后
}

/**
 * 首次合并（**不传播删除**）：两边都保留，墓碑不生效。
 * 同栏取较新；不同栏取较新，再同则按 屏蔽 > 厌恶 > 喜好。
 */
export function mergeFirstTag(a: TagEntry | undefined, b: TagEntry | undefined): TagEntry | undefined {
  if (!a) return b;
  if (!b) return a;
  const aReal = a.l !== 'none';
  const bReal = b.l !== 'none';
  if (aReal !== bReal) return aReal ? a : b; // 有真值的一侧胜出，墓碑被忽略
  if (!aReal && !bReal) return pickTag(a, b);
  if (a.l === b.l) return pickTag(a, b);
  if (a.t !== b.t) return a.t > b.t ? a : b;
  return rankOf(a.l) <= rankOf(b.l) ? a : b;
}

export interface MergeOptions {
  /** 首次合并传 true：忽略删除，只做并集 */
  firstMerge?: boolean;
  device: string;
  now: number;
  /** 云端 updatedAt，用于时钟校正 */
  serverUpdatedAt?: number;
}

export interface MergeResult {
  doc: SyncDoc;
  /** 合并后本地应变成的标签状态（含墓碑），供审计/调试 */
  tags: Record<string, TagEntry>;
  settings: Record<string, SettingEntry>;
  /** 合并后的自动翻译表（含墓碑 `v:''`） */
  autoTags: Record<string, AutoTagEntry>;
}

/**
 * 合并两份文档。`local` 是本机刚算好的（时间戳已校正），`remote` 是云端的。
 * 结果里 `updatedAt` 取三者最大、`rev` 取两者最大 +1。
 */
export function mergeDocs(local: SyncDoc, remote: SyncDoc | null, opts: MergeOptions): MergeResult {
  const tags: Record<string, TagEntry> = {};
  const sets: Record<string, SettingEntry> = {};
  const autos: Record<string, AutoTagEntry> = {};

  if (!remote) {
    for (const [k, v] of Object.entries(local.tags)) tags[k] = v;
    for (const [k, v] of Object.entries(local.settings)) sets[k] = v;
    for (const [k, v] of Object.entries(local.autoTags ?? {})) autos[k] = v;
    return {
      doc: { ...local, updatedAt: opts.now, rev: local.rev },
      tags,
      settings: sets,
      autoTags: autos,
    };
  }

  const remoteAuto = remote.autoTags ?? {};

  const keys = new Set([...Object.keys(local.tags), ...Object.keys(remote.tags)]);
  for (const k of keys) {
    const picked = opts.firstMerge
      ? mergeFirstTag(local.tags[k], remote.tags[k])
      : pickTag(local.tags[k], remote.tags[k]);
    if (picked) tags[k] = picked;
  }

  const paths = new Set([...Object.keys(local.settings), ...Object.keys(remote.settings)]);
  for (const p of paths) {
    // 设置项一律普通 LWW；「首次合并忽略删除」这条只对标签成立（设置没有墓碑概念）
    const picked = latest(local.settings[p], remote.settings[p]);
    if (picked) sets[p] = picked;
  }

  // 自动翻译：逐条 LWW（用户要求「冲突时以新的翻译为准」），首次合并同样不传播删除
  const autoKeys = new Set([...Object.keys(local.autoTags ?? {}), ...Object.keys(remoteAuto)]);
  for (const k of autoKeys) {
    const a = local.autoTags?.[k];
    const b = remoteAuto[k];
    if (opts.firstMerge) {
      // 只保留有译文的一侧；两侧都有译文则取较新
      if (a && b) {
        if (a.v === '') autos[k] = b;
        else if (b.v === '') autos[k] = a;
        else autos[k] = latest(a, b) as AutoTagEntry;
      } else {
        const one = a ?? b;
        if (one && one.v !== '') autos[k] = one;
      }
      continue;
    }
    const picked = latest(a, b);
    if (picked) autos[k] = picked;
  }

  return {
    doc: {
      app: SYNC_APP,
      version: SYNC_VERSION,
      updatedAt: Math.max(local.updatedAt || 0, remote.updatedAt || 0, opts.now),
      device: opts.device,
      rev: Math.max(local.rev, remote.rev) + 1,
      tags,
      settings: sets,
      autoTags: autos,
    },
    tags,
    settings: sets,
    autoTags: autos,
  };
}

// ---------------------------------------------------------------- 回写本地

function emptyTagLists() {
  return { favorite: [] as string[], disliked: [] as string[], blocked: [] as string[] };
}

/** 把合并后的标签写回 Settings 的三个数组（墓碑 = 不出现） */
export function applyTags(base: Settings, tags: Record<string, TagEntry>): Settings {
  const out = structuredClone(base);
  const lists = emptyTagLists();
  for (const [slug, ent] of Object.entries(tags)) {
    if (ent.l !== 'none') lists[ent.l].push(slug);
  }
  out.highlight.favorite = lists.favorite;
  out.highlight.disliked = lists.disliked;
  out.highlight.blocked = lists.blocked;
  return out;
}

/** 把合并后的设置叶子写回 Settings；未知路径与非法值直接忽略 */
export function applySettings(base: Settings, entries: Record<string, SettingEntry>): Settings {
  const out = structuredClone(base);
  for (const [path, ent] of Object.entries(entries)) {
    if (!(SYNC_SETTING_PATHS as readonly string[]).includes(path)) continue;
    setPath(out as unknown as Record<string, unknown>, path, ent.v);
  }
  return out;
}

/** 把云端文档整体套到本地（「以云端为准」用；只产出 Settings，自动翻译另见 `applyAutoTags`） */
export function applyDoc(base: Settings, doc: SyncDoc): Settings {
  return applySettings(applyTags(base, doc.tags), doc.settings);
}

/**
 * 把合并后的自动翻译表还原成「扁平存储表」：key 是 `autoTagKey()` 的形式，墓碑不进结果。
 */
export function applyAutoTags(entries: Record<string, AutoTagEntry>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, ent] of Object.entries(entries)) if (ent.v !== '') out[k] = ent.v;
  return out;
}

/**
 * 词库更新后剪掉被词库覆盖的自动翻译，并返回被剪掉的键。
 *
 * 用户要求：「当词库更新了这个 tags，那么就删除翻译的 tags 不再上传」。
 * `lookup(slug)` 返回词库译文（查不到返回 undefined）；命中即视为已被权威数据取代。
 * 剪枝要变成一次**墓碑写入**才会上传到云端，所以调用方应把返回的 keys 交给
 * `reconcileMeta` 的 autoTags（本地表里已经没有它们 → 自动生成墓碑）。
 */
export function pruneAutoTagsByDict(
  local: Record<string, string>,
  lookup: (slug: string) => string | undefined,
  splitKey: (key: string) => { target: string; slug: string } = (k) => {
    const i = k.indexOf('|');
    return { target: i < 0 ? '' : k.slice(0, i), slug: i < 0 ? k : k.slice(i + 1) };
  }
): { kept: Record<string, string>; dropped: string[] } {
  const kept: Record<string, string> = {};
  const dropped: string[] = [];
  for (const [key, val] of Object.entries(local)) {
    const { slug } = splitKey(key);
    const dict = slug ? lookup(slug) : undefined;
    if (dict) dropped.push(key);
    else kept[key] = val;
  }
  return { kept, dropped };
}

// ---------------------------------------------------------------- 时钟校正

const SKEW_LIMIT_MS = 5 * 60 * 1000;

/**
 * 本机时间不可全信：若服务端比本地「新」，本地时间戳一律压到服务端 +1；
 * 若本地超前服务端超过 5 分钟，也压到服务端 +1。返回校正后的 now。
 */
export function correctClock(localNow: number, serverUpdatedAt: number): number {
  if (!serverUpdatedAt) return localNow;
  if (serverUpdatedAt >= localNow) return serverUpdatedAt + 1;
  if (localNow - serverUpdatedAt > SKEW_LIMIT_MS) return serverUpdatedAt + 1;
  return localNow;
}

/** 首次连接时的冲突概览，用于三选一对话框 */
export interface ConflictSummary {
  remoteTags: number;
  remoteOnlyTags: number;
  localOnlyTags: number;
  conflictingTags: number;
  differingSettings: number;
}

export function summarizeConflict(local: SyncDoc, remote: SyncDoc | null): ConflictSummary {
  const out: ConflictSummary = {
    remoteTags: 0,
    remoteOnlyTags: 0,
    localOnlyTags: 0,
    conflictingTags: 0,
    differingSettings: 0,
  };
  if (!remote) return out;
  out.remoteTags = Object.values(remote.tags).filter((e) => e.l !== 'none').length;
  for (const [k, r] of Object.entries(remote.tags)) {
    // 云端墓碑在本地无对应项时没有意义（本地本来就没有这条），不计入「云端独有」
    if (r.l === 'none') continue;
    const l = local.tags[k];
    if (!l) out.remoteOnlyTags += 1;
    else if (l.l !== r.l) out.conflictingTags += 1;
  }
  for (const [k, l] of Object.entries(local.tags)) {
    if (l.l === 'none') continue;
    if (!remote.tags[k]) out.localOnlyTags += 1;
  }
  for (const [p, l] of Object.entries(local.settings)) {
    const r = remote.settings[p];
    if (!r || !sameValue(r.v, l.v)) out.differingSettings += 1;
  }
  return out;
}

/** 供面板展示的一句话状态 */
export function describeMeta(meta: SyncMeta | null): string {
  if (!meta || meta.provider === 'off') return '未启用';
  if (meta.lastError) return `上次失败：${meta.lastError}`;
  if (meta.pending) return '有未上传的改动';
  if (!meta.lastSyncAt) return '尚未同步';
  return `上次同步 ${new Date(meta.lastSyncAt).toLocaleString('zh-CN')}`;
}
