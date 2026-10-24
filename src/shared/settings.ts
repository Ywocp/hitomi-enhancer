import { DEFAULT_SETTINGS, type Settings } from './types';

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
      blacklist: Array.isArray(f.blacklist) ? (f.blacklist as string[]) : [],
      // 旧版的 hideTypes 语义是"屏蔽"，新版是"仅显示"，语义相反，不迁移避免误伤
      types: [],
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
  merged.download.concurrency = clamp(Number(merged.download.concurrency) || 8, 1, 512);
  merged.download.volumeMB = clamp(Number(merged.download.volumeMB) || 0, 0, 4096);
  merged.download.historyLimit = clamp(Number(merged.download.historyLimit) || 0, 0, 100);
  merged.reader.preload = clamp(Number(merged.reader.preload) || 3, 1, 10);
  if (merged.reader.mode !== 'scroll') merged.reader.mode = 'paged';
  if (!['width', 'height', 'original'].includes(merged.reader.fit)) merged.reader.fit = 'width';
  merged.filter.minPages = Math.max(0, Number(merged.filter.minPages) || 0);
  merged.filter.maxPages = Math.max(0, Number(merged.filter.maxPages) || 0);
  return merged;
}

/**
 * v0.5.0 把默认阅读模式从「分页」改成「长条滚动」（点画廊即上下滑动读）。
 * 老用户 storage 里存着 paged，只改 DEFAULT_SETTINGS 对他们无效，所以用这个
 * 一次性标记把已有配置跟过来；用户之后自己在面板里改回分页就不会再被覆盖。
 */
const SCROLL_MIGRATED_KEY = 'readerScrollMigrated';

export async function loadSettings(): Promise<Settings> {
  try {
    const cfg = await chrome.storage.local.get(['settings', SCROLL_MIGRATED_KEY]);
    let s = normalizeSettings(cfg.settings);
    if (!cfg[SCROLL_MIGRATED_KEY]) {
      if (s.reader.mode === 'paged') s = { ...s, reader: { ...s.reader, mode: 'scroll' } };
      await chrome.storage.local.set({ settings: s, [SCROLL_MIGRATED_KEY]: true });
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
