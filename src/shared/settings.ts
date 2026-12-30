import { DEFAULT_AD_SUBSCRIPTIONS, DEFAULT_SETTINGS, GALLERY_TYPES, type Settings } from './types';
import { normalizeTheme } from './theme';

export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

function deepMerge<T>(base: T, patch: unknown): T {
  if (!patch || typeof patch !== 'object') return base;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(patch as Record<string, unknown>)) {
    const b = (base as Record<string, unknown>)[k];
    if (Array.isArray(b)) out[k] = Array.isArray(v) ? v : b;
    else if (b && typeof b === 'object') out[k] = deepMerge(b, v);
    else if (v !== undefined) out[k] = v;
  }
  return out as T;
}

/** 旧版（0.1.x）结构 → 新版，避免升级后配置丢失 */
function fromLegacy(raw: Record<string, unknown>): Settings {
  const f = (raw.filter ?? {}) as Record<string, unknown>;
  return {
    ...structuredClone(DEFAULT_SETTINGS),
    filter: {
      ...DEFAULT_SETTINGS.filter,
      enabled: !!f.enabled,
      blacklist: [],
      // 旧版的 hideTypes 语义是"屏蔽"，新版是"仅显示"，语义相反，不迁移避免误伤
      types: [],
    },
    highlight: {
      ...DEFAULT_SETTINGS.highlight,
      // 旧黑名单直接进新的屏蔽列表（语义一致：命中即隐藏）
      blocked: Array.isArray(f.blacklist) ? (f.blacklist as string[]).filter((v) => typeof v === 'string') : [],
    },
    download: {
      ...DEFAULT_SETTINGS.download,
      format: raw.preferFormat === 'avif' ? 'avif' : 'webp',
      concurrency: clamp(Number(raw.concurrency) || 8, 1, 512),
      archive: 'zip',
      volumeMB: 0,
    },
  };
}

export function normalizeSettings(raw: unknown): Settings {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_SETTINGS);
  const r = raw as Record<string, unknown>;

  if (r.preferFormat !== undefined || r.concurrency !== undefined || (r.filter && 'hideTypes' in (r.filter as object))) {
    return fromLegacy(r);
  }

  const merged = deepMerge(structuredClone(DEFAULT_SETTINGS), r);
  merged.enabled = merged.enabled !== false;
  merged.download.concurrency = clamp(Number(merged.download.concurrency) || 8, 1, 512);
  merged.download.volumeMB = clamp(Number(merged.download.volumeMB) || 0, 0, 4096);
  merged.download.historyLimit = clamp(Number(merged.download.historyLimit) || 0, 0, 100);
  merged.reader.preload = clamp(Number(merged.reader.preload) || 10, 1, 50);
  // 图片翻译：上传长边限制在 512..4096。低于 512 日文小字会被服务端 OCR 吃掉，
  // 高于 4096 只是白花流量（vivo 侧对大图也没有额外收益，见开发文档 §7.2）
  merged.translate.imageMaxEdge = clamp(Number(merged.translate.imageMaxEdge) || 1568, 512, 4096);
  merged.translate.image = merged.translate.image === true;
  // 预取 0..20：0 是一次只翻一页。超过 20 页没有意义，首屏也等不来
  merged.translate.imagePrefetch = clamp(Number(merged.translate.imagePrefetch) || 6, 0, 20);
  // 翻译服务：只认这四个取值，导入的旧配置或手改 JSON 一律回落 auto
  if (!['auto', 'index', 'google', 'bing'].includes(merged.translate.provider)) {
    merged.translate.provider = 'auto';
  }
  if (merged.reader.mode !== 'scroll') merged.reader.mode = 'paged';
  if (!['page', 'width', 'height', 'original'].includes(merged.reader.fit)) merged.reader.fit = 'page';
  merged.enhance.seamless = merged.enhance.seamless !== false;
  merged.enhance.seamlessPages = clamp(Number(merged.enhance.seamlessPages) || 10, 1, 50);
  if (!['off', 'favorite', 'disliked', 'blocked'].includes(merged.highlight.picking)) merged.highlight.picking = 'off';
  merged.highlight.chipOpen = merged.highlight.chipOpen === true;
  // 三个标签列表都必须是去重后的字符串数组（导入的 JSON 可能带脏数据）
  for (const k of ['favorite', 'disliked', 'blocked'] as const) {
    const list = merged.highlight[k];
    merged.highlight[k] = (Array.isArray(list) ? list : [])
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      .map((v) => v.trim());
  }
  merged.filter.minPages = Math.max(0, Number(merged.filter.minPages) || 0);
  merged.filter.maxPages = Math.max(0, Number(merged.filter.maxPages) || 0);
  // 按类型覆盖的页数区间：只留已知类型键，两个值都归一化成非负整数并封顶；
  // 全 0 的条目直接删掉（等价「沿用全局」），避免把无意义条目写进同步文档。
  {
    const raw = (merged.filter.pagesByType ?? {}) as Record<string, unknown>;
    const clean: Record<string, { min: number; max: number }> = {};
    for (const t of GALLERY_TYPES) {
      const v = raw[t.key] as { min?: unknown; max?: unknown } | undefined;
      if (!v || typeof v !== 'object') continue;
      const min = Math.min(9999, Math.max(0, Number(v.min) || 0));
      const max = Math.min(9999, Math.max(0, Number(v.max) || 0));
      if (min > 0 || max > 0) clean[t.key] = { min, max };
    }
    merged.filter.pagesByType = clean;
  }
  merged.adblock.enabled = merged.adblock.enabled !== false;
  merged.adblock.useSubscriptions = merged.adblock.useSubscriptions !== false;
  merged.adblock.subscriptions = (Array.isArray(merged.adblock.subscriptions) ? merged.adblock.subscriptions : [])
    .filter((u): u is string => typeof u === 'string' && /^https?:\/\/\S+$/i.test(u.trim()))
    .map((u) => u.trim())
    .slice(0, 10);
  if (merged.adblock.subscriptions.length === 0) {
    merged.adblock.subscriptions = [...DEFAULT_AD_SUBSCRIPTIONS];
  }
  merged.adblock.subsUpdatedAt = Math.max(0, Number(merged.adblock.subsUpdatedAt) || 0);
  merged.ui.theme = normalizeTheme(merged.ui.theme);
  merged.ui.navMerge = merged.ui.navMerge !== false;
  merged.ui.showHints = merged.ui.showHints !== false;
  // 三个枚举走白名单：导入的 JSON 可能带任意字符串，落到 content 侧会变成静默失效
  if (merged.bridge.inject !== 'detailList') merged.bridge.inject = 'detail';
  merged.bridge.autoJump = merged.bridge.autoJump === true;
  if (merged.bridge.language !== 'all') merged.bridge.language = 'chinese';
  merged.bridge.enabled = merged.bridge.enabled !== false;
  // 去重 + 只留字符串；未知 id 不在这里过滤（渲染时忽略即可），这样删掉的开关不会把配置写脏
  merged.toolbar.quick = [
    ...new Set(
      (Array.isArray(merged.toolbar.quick) ? merged.toolbar.quick : []).filter(
        (v): v is string => typeof v === 'string' && v.trim().length > 0
      )
    ),
  ].slice(0, 20);
  if (merged.toolbar.quick.length === 0) merged.toolbar.quick = [...DEFAULT_SETTINGS.toolbar.quick];
  return merged;
}

// v0.4.2 新增「整页适配」并把它设为默认。
// 老用户 storage 里存的是 width（桌面端长条滚动时单页被拉得超出屏幕，用户报「单页显示不全」），用一次性标记把 width 跟到 page
const SCROLL_MIGRATED_KEY = 'readerScrollMigrated';
const FIT_MIGRATED_KEY = 'readerFitMigrated';
/** v0.5.0：标签语义统一收进高亮页（喜好 / 厌恶 / 屏蔽）。老的 `filter.blacklist` 一次性并入 `highlight.blocked`，之后 filter.blacklist 恒清空。 */
const BLOCKED_MIGRATED_KEY = 'highlightBlockedMigrated';

export async function loadSettings(): Promise<Settings> {
  try {
    const cfg = await chrome.storage.local.get(['settings', SCROLL_MIGRATED_KEY, FIT_MIGRATED_KEY, BLOCKED_MIGRATED_KEY]);
    let s = normalizeSettings(cfg.settings);
    let dirty = false;
    if (!cfg[SCROLL_MIGRATED_KEY]) {
      if (s.reader.mode === 'paged') s = { ...s, reader: { ...s.reader, mode: 'scroll' } };
      dirty = true;
    }
    if (!cfg[FIT_MIGRATED_KEY]) {
      if (s.reader.fit === 'width') s = { ...s, reader: { ...s.reader, fit: 'page' } };
      dirty = true;
    }
    if (!cfg[BLOCKED_MIGRATED_KEY]) {
      const legacy = s.filter.blacklist ?? [];
      const merged = [...new Set([...s.highlight.blocked, ...legacy])];
      s = {
        ...s,
        filter: { ...s.filter, blacklist: [] },
        highlight: { ...s.highlight, blocked: merged },
      };
      dirty = true;
    }
    if (dirty) {
      await chrome.storage.local.set({
        settings: s,
        [SCROLL_MIGRATED_KEY]: true,
        [FIT_MIGRATED_KEY]: true,
        [BLOCKED_MIGRATED_KEY]: true,
      });
    }
    return s;
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

export async function saveSettings(s: Settings): Promise<void> {
  try {
    await chrome.storage.local.set({ settings: s });
  } catch {
    /* 存储写入失败不阻塞 UI */
  }
}
