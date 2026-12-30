import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { normalizeSettings } from '../shared/settings';
import { isClockTime, isDarkTheme, type ThemeMode } from '../shared/theme';
import { isTitleEntry, titleTextOf } from '../shared/titlekey';
import { DEFAULT_SETTINGS } from '../shared/types';
import {
  ADBLOCK_SUBS_KEY,
  CHANNEL,
  DL_DEBUG_KEY,
  DL_HISTORY_KEY,
  DL_JOB_PREFIX,
  EHTAG_KEY,
  GALLERY_TYPES,
  LANGUAGES,
  type DownloadJobRecord,
  type DownloadProgress,
  type EhtagCache,
  type GalleryData,
  type PageStats,
  type PageTag,
  type Settings,
} from '../shared/types';

type TabId = 'filter' | 'highlight' | 'enhance' | 'translate' | 'download' | 'config';

/** Export only known settings, never unrelated storage or unknown injected properties. */
function exportableSettings(settings: Settings): Settings {
  const pick = (shape: unknown, value: unknown): unknown => {
    if (Array.isArray(shape)) return Array.isArray(value) ? value : shape;
    if (shape && typeof shape === 'object') {
      const input = value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
      return Object.fromEntries(Object.entries(shape).map(([key, fallback]) => [key, pick(fallback, input[key])]));
    }
    return value === undefined ? shape : value;
  };
  const output = pick(DEFAULT_SETTINGS, settings) as Settings;
  output.filter.pagesByType = Object.fromEntries(GALLERY_TYPES.flatMap(({ key }) => {
    const range = settings.filter.pagesByType[key];
    return range ? [[key, { min: range.min, max: range.max }] as const] : [];
  }));
  return output;
}

export interface AppProps {
  settings: Settings;
  stats: PageStats;
  gallery: GalleryData | null;
  /** 详情仍在读取或无法嵌入时，与真正的列表页区分开。 */
  isDetail: boolean;
  /** 页面或弹窗切换后，清理只属于上一页面的临时操作。 */
  pageContextRevision: number;
  /** 当前页面上出现的所有标签（已带译名），高亮页的「页面标签」栏数据源 */
  pageTags: PageTag[];
  // 顶栏导航项（tags / artists / series / characters / languages…）。
  // 只有收拢态且开着 ui.navMerge 时非空 —— 那时顶栏的 nav 被 CSS 隐掉了，这些链接唯一的入口就是这里（顶栏的 ☰ 已被接管成面板开关）。
  siteNav: { label: string; href: string }[];
  // 任意 slug → 译名。为什么不能复用 pageTags：三栏里存的是用户历史累积的标签，绝大多数本页根本没出现，在 pageTags 里 find 必然 miss，
  // chip 就停在英文 slug 上（v0.6.2 的现象）。
  // 词库/机翻表只有 content 侧持有，所以由那边注入这个查询函数。
  labelTag: (slug: string) => string;
  // 任意 slug → 该标签在 hitomi 上的画廊列表路径（`/tag/…` / `/artist/…` / `/series/…`）。
  // 为什么不在这里自己拼字符串：站点的命名空间是硬性的，裸名 slug 拼 `/tag/` 会 0 结果（实测 `/tag/ahegao-all.html` 空、
  // `/tag/sigma-all.html` 空 —— 前者是 female:、后者是 artist）。
  tagPath: (slug: string) => string;
  // 任意 slug → 它属于哪一类（tag / artist / series / character / group / circle / type / language）。
  // 三栏里存的是历史累积的裸 slug，面板自己没法判断「`reimu hakurei` 是角色还是标签」—— 这需要词库里的命名空间信息，只有 content 侧有。
  kindOf: (slug: string) => string;
  progress: DownloadProgress | null;
  mode: 'embedded' | 'drawer';
  position?: { top: number; left: number };
  onPatch: (fn: (s: Settings) => Settings) => void;
  /** 整体替换配置（导入 / 恢复默认） */
  onReplace: (s: Settings) => void;
  onDownload: () => void;
  onCancel: () => void;
  downloadWorkerId: string;
  onClose?: () => void;
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'filter', label: '筛选' },
  { id: 'highlight', label: '高亮' },
  { id: 'enhance', label: '增强' },
  { id: 'translate', label: '翻译' },
  { id: 'download', label: '下载' },
  { id: 'config', label: '配置' },
];

const STATUS_LABEL: Record<DownloadJobRecord['status'], string> = {
  running: '进行中',
  done: '完成',
  failed: '失败',
  cancelled: '已取消',
};

/** 三个标签列表的元信息：显示名、说明、chip 配色 class */
const HL_LISTS = [
  { key: 'favorite', title: '收藏标签', note: '绿色高亮', cls: 'fav' },
  { key: 'disliked', title: '厌恶标签', note: '红色高亮', cls: 'dis' },
  { key: 'blocked', title: '屏蔽标签', note: '隐藏作品 · 优先级最高', cls: 'blk' },
] as const;

type HlList = (typeof HL_LISTS)[number]['key'];

// 正在拖拽的标签。用模块变量而不是 dataTransfer 携带数据：拖拽的 MIME 在 resize/重渲染时可能被清空，且 Firefox 要求 setData，
// 模块变量对所有浏览器一致。
let dragTag: { from: 'page' | HlList; slug: string } | null = null;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label class="sw">
      <input type="checkbox" checked={checked} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} />
      <i />
    </label>
  );
}

function Row({ label, children }: { label: string; children?: unknown }) {
  return (
    <div class="row">
      <span class="lbl">{label}</span>
      {children}
    </div>
  );
}

/** 提交时收敛到 [min,max] 的整数；调用方保证 n 是有限数 */
function clampInt(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(n)));
}

/** 全角数字/负号 → 半角（中文输入法下直接敲数字可能出全角） */
function toHalfWidth(v: string): string {
  return v
    .replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xff10 + 48))
    .replace(/[\uFF0D\u2212\u2013\u2014]/g, '-');
}

// 数字输入框：输入过程只写本地字符串 state，失焦 / 回车才提交。
// 这样中间态（空串、`-`）不会立刻被 normalizeSettings 的 clamp 改写成 1，用户才能把 8 删空后逐位敲出 300。
function NumField(props: {
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  const [draft, setDraft] = useState(String(props.value));
  const focused = useRef(false);
  /** 用户是否真的改过内容：没改过就失焦时不回写，避免覆盖外部同步进来的新值 */
  const dirty = useRef(false);
  /** Escape 取消输入：失焦时不要提交 */
  const cancelNext = useRef(false);

  useEffect(() => {
    if (!focused.current) setDraft(String(props.value));
  }, [props.value]);

  /** raw 取自 DOM 当前值，避免 state 更新被批处理时提交到旧值 */
  const commit = (raw: string) => {
    const text = raw.trim();
    const parsed = text === '' ? NaN : Number(text);
    if (!Number.isFinite(parsed)) {
      // 空串 / 非法 → 回退到当前生效值，不写 settings
      setDraft(String(props.value));
      return;
    }
    const next = clampInt(parsed, props.min, props.max);
    setDraft(String(next));
    if (next !== props.value) props.onChange(next);
  };

  return (
    <span class="num">
      <input
        type="text"
        inputMode="numeric"
        value={draft}
        onFocus={() => {
          focused.current = true;
        }}
        onInput={(e) => {
          const el = e.target as HTMLInputElement;
          // 输入法组字过程中不干预（否则拼音字母会被逐个吞掉/拼接错位）
          if ((e as InputEvent).isComposing) return;
          const raw = toHalfWidth(el.value);
          // 允许的中间态：空串、单独负号、纯数字；其余一律丢弃这次输入
          if (/^-?\d*$/.test(raw)) {
            if (raw !== el.value) el.value = raw;
            dirty.current = true;
            setDraft(raw);
          } else {
            el.value = draft;
          }
        }}
        onCompositionEnd={(e) => {
          // 组字结束：全角转半角后只保留数字，避免拼音残留进值里
          const el = e.target as HTMLInputElement;
          const digits = toHalfWidth(el.value).replace(/\D/g, '');
          el.value = digits;
          dirty.current = true;
          setDraft(digits);
        }}
        onBlur={(e) => {
          focused.current = false;
          const el = e.target as HTMLInputElement;
          const wasDirty = dirty.current;
          dirty.current = false;
          if (cancelNext.current) {
            cancelNext.current = false;
            setDraft(String(props.value));
            return;
          }
          if (!wasDirty) {
            // 只是聚焦又离开：把可能过期的 draft 同步回最新外部值
            setDraft(String(props.value));
            return;
          }
          commit(el.value);
        }}
        onKeyDown={(e) => {
          const el = e.target as HTMLInputElement;
          if (e.key === 'Enter') {
            // 交给 onBlur 统一提交，避免重复写 settings
            el.blur();
          } else if (e.key === 'Escape') {
            cancelNext.current = true;
            el.blur();
          }
        }}
      />
      {props.suffix ? <em>{props.suffix}</em> : null}
    </span>
  );
}

function Chips(props: {
  options: readonly { key: string; label: string; title?: string }[];
  selected: string[];
  counts?: Record<string, number>;
  onToggle: (key: string) => void;
}) {
  return (
    <div class="chips">
      {props.options.map((o) => {
        const on = props.selected.includes(o.key);
        const n = props.counts?.[o.key];
        return (
          <button
            key={o.key}
            class={on ? 'chip on' : 'chip'}
            title={o.title ?? o.key}
            onClick={() => props.onToggle(o.key)}
          >
            {o.label}
            {n ? <em>{n}</em> : null}
          </button>
        );
      })}
    </div>
  );
}

export function App(props: AppProps) {  const [tab, setTab] = useState<TabId>('filter');
  const [langQuery, setLangQuery] = useState('');
  const [showAllLang, setShowAllLang] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [cfgMsg, setCfgMsg] = useState('');
  const [dictBusy, setDictBusy] = useState(false);
  const [dictMsg, setDictMsg] = useState('');
  const [dictInfo, setDictInfo] = useState('读取中…');
  const [hist, setHist] = useState<DownloadJobRecord[]>([]);
  const [job, setJob] = useState<DownloadJobRecord | null>(null);
  const [debugMsg, setDebugMsg] = useState('');
  const [retryMsg, setRetryMsg] = useState('');
  const [subsBusy, setSubsBusy] = useState(false);
  const [subsMsg, setSubsMsg] = useState('');
  const [subsInfo, setSubsInfo] = useState('读取中…');

  const describeDict = (c?: EhtagCache): string =>
    c ? `${c.count} 条 · ${new Date(c.updatedAt).toLocaleDateString('zh-CN')}` : '未安装';

  const describeSubs = (c?: { count?: number; updatedAt?: number }): string =>
    c && c.count ? `${c.count} 条域名 · ${new Date(c.updatedAt ?? 0).toLocaleDateString('zh-CN')}` : '未更新';

  useEffect(() => {
    void (async () => {
      try {
        const cfg = await chrome.storage.local.get(EHTAG_KEY);
        setDictInfo(describeDict(cfg[EHTAG_KEY] as EhtagCache | undefined));
      } catch {
        setDictInfo('读取失败');
      }
    })();
  }, []);

  useEffect(() => {
    void (async () => {
      try {
        const cfg = await chrome.storage.local.get(ADBLOCK_SUBS_KEY);
        setSubsInfo(describeSubs(cfg[ADBLOCK_SUBS_KEY] as { count?: number; updatedAt?: number } | undefined));
      } catch {
        setSubsInfo('读取失败');
      }
    })();
  }, []);

  const galleryId = props.gallery?.galleryid;
  // 下载进度和任务记录分别落盘；按记录键监听，避免读到完成前的旧历史。
  useEffect(() => {
    const currentKey = galleryId ? DL_JOB_PREFIX + galleryId : null;
    let mounted = true;
    let historyChanged = false;
    let jobChanged = false;
    setJob(null);
    const onChanged = (changes: Record<string, chrome.storage.StorageChange>, area: string) => {
      if (area !== 'local') return;
      if (changes[DL_HISTORY_KEY]) {
        historyChanged = true;
        const list = changes[DL_HISTORY_KEY].newValue;
        setHist(Array.isArray(list) ? list : []);
      }
      if (currentKey && changes[currentKey]) {
        jobChanged = true;
        setJob((changes[currentKey].newValue as DownloadJobRecord | undefined) ?? null);
      }
    };
    chrome.storage.onChanged.addListener(onChanged);
    void chrome.storage.local.get(currentKey ? [DL_HISTORY_KEY, currentKey] : [DL_HISTORY_KEY]).then((cfg) => {
      if (!mounted) return;
      const list = cfg[DL_HISTORY_KEY];
      if (!historyChanged) setHist(Array.isArray(list) ? list : []);
      if (!jobChanged && currentKey) setJob((cfg[currentKey] as DownloadJobRecord | undefined) ?? null);
    }).catch(() => undefined);
    return () => {
      mounted = false;
      chrome.storage.onChanged.removeListener(onChanged);
    };
  }, [galleryId]);

  async function retryFailed(): Promise<void> {
    if (!props.gallery) return;
    setRetryMsg('');
    try {
      const response = await chrome.runtime.sendMessage({
        type: `${CHANNEL}:retry-failed`,
        workerId: props.downloadWorkerId,
        galleryid: props.gallery.galleryid,
      }) as { ok?: boolean; error?: string } | undefined;
      setRetryMsg(response?.ok ? '已提交失败页重试，进度见上方。' : (response?.error ?? '下载器未响应。'));
    } catch (e) {
      setRetryMsg(`重试失败：${e instanceof Error ? e.message : String(e)}`);
    }
  }

  async function exportDownloadDebug(): Promise<void> {
    setDebugMsg('');
    try {
      const keys = [DL_DEBUG_KEY, DL_HISTORY_KEY];
      if (props.gallery) keys.push(`${DL_JOB_PREFIX}${props.gallery.galleryid}`);
      await chrome.runtime.sendMessage({ type: `${CHANNEL}:download-debug-flush`, workerId: props.downloadWorkerId }).catch(() => undefined);
      const stored = await chrome.storage.local.get(keys);
      const payload = {
        exportedAt: new Date().toISOString(),
        note: '不包含图片内容和原始图片 URL；用于排查长任务进度、重试和并发变化。',
        currentProgress: props.progress,
        debug: stored[DL_DEBUG_KEY] ?? null,
        currentJob: props.gallery ? stored[`${DL_JOB_PREFIX}${props.gallery.galleryid}`] ?? null : null,
        recentHistory: stored[DL_HISTORY_KEY] ?? [],
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hitomi-download-debug-${Date.now()}.json`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDebugMsg('已导出诊断 JSON。');
    } catch (e) {
      setDebugMsg(`导出失败：${e instanceof Error ? e.message : String(e)}`);
    }
  }

  async function updateDict(): Promise<void> {
    setDictBusy(true);
    setDictMsg('');
    try {
      const r = (await chrome.runtime.sendMessage({ type: `${CHANNEL}:dict-update` })) as
        | { ok?: boolean; count?: number; error?: string }
        | undefined;
      if (r?.ok) {
        setDictMsg(`已更新 ${r.count ?? 0} 条词条`);
        setDictInfo(`${r.count ?? 0} 条 · ${new Date().toLocaleDateString('zh-CN')}`);
      } else {
        setDictMsg(`更新失败：${r?.error ?? '后台无响应'}`);
      }
    } catch (e) {
      setDictMsg(`更新失败：${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setDictBusy(false);
    }
  }

  async function clearHistory(): Promise<void> {
    try {
      await chrome.storage.local.set({ [DL_HISTORY_KEY]: [] });
      setHist([]);
    } catch {
      /* 忽略 */
    }
  }

  async function updateSubs(): Promise<void> {
    setSubsBusy(true);
    setSubsMsg('');
    try {
      const r = (await chrome.runtime.sendMessage({ type: `${CHANNEL}:subs-update` })) as
        | { ok?: boolean; count?: number; error?: string }
        | undefined;
      if (r?.ok) {
        setSubsMsg(`已更新 ${r.count ?? 0} 条拦截域名`);
        setSubsInfo(`${r.count ?? 0} 条域名 · ${new Date().toLocaleDateString('zh-CN')}`);
      } else {
        setSubsMsg(`更新失败：${r?.error ?? '后台无响应'}`);
      }
    } catch (e) {
      setSubsMsg(`更新失败：${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setSubsBusy(false);
    }
  }

  function exportConfig(): void {
    const payload = {
      app: 'hitomi-enhancer',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: exportableSettings(props.settings),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hitomi-enhancer-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    setCfgMsg('已导出配置。');
  }

  async function importConfig(e: Event): Promise<void> {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text()) as unknown;
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('配置必须是对象');
      const wrapper = raw as Record<string, unknown>;
      if (Object.hasOwn(wrapper, 'app') && wrapper.app !== 'hitomi-enhancer') throw new Error('不是本扩展的配置');
      const candidate = Object.hasOwn(wrapper, 'app') || Object.hasOwn(wrapper, 'settings') ? wrapper.settings : raw;
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) throw new Error('缺少设置内容');
      const config = candidate as Record<string, unknown>;
      const sections = ['filter', 'highlight', 'enhance', 'download', 'translate', 'adblock', 'reader', 'ui', 'toolbar', 'bridge'];
      const roots = [...sections, 'enabled', 'preferFormat', 'concurrency'];
      const present = roots.filter((key) => Object.hasOwn(config, key));
      if (!present.length || (Object.hasOwn(config, 'enabled') && typeof config.enabled !== 'boolean')) throw new Error('没有有效设置');
      if (sections.some((key) => Object.hasOwn(config, key) && (!config[key] || typeof config[key] !== 'object' || Array.isArray(config[key])))) {
        throw new Error('设置格式无效');
      }
      const safe = Object.fromEntries(present.map((key) => [key, config[key]]));
      const next = exportableSettings(normalizeSettings(safe));
      props.onReplace(next);
      setCfgMsg('配置已导入并生效。');
    } catch {
      setCfgMsg('导入失败：文件无有效设置，当前配置未更改。');
    }
  }

  const s = props.settings;
  const { stats, gallery, progress } = props;
  const pct = progress && progress.total > 0 ? Math.round((Math.min(progress.total, progress.settled ?? progress.done + progress.failed) / progress.total) * 100) : 0;
  const elapsedSec = progress?.startedAt ? Math.max(1, (Date.now() - progress.startedAt) / 1000) : 0;
  const speedMBps = progress && elapsedSec ? (progress.bytesFetched ?? 0) / elapsedSec / (1024 * 1024) : 0;

  const patchFilter = (k: keyof Settings['filter'], v: unknown) =>
    props.onPatch((prev) => ({ ...prev, filter: { ...prev.filter, [k]: v } }));
  /** 改某一类作品的页数区间；两个值都归零就把这一项删掉（回到「沿用全局」） */
  const patchTypePages = (type: string, next: { min: number; max: number }) => {
    props.onPatch((prev) => {
      const table = { ...(prev.filter.pagesByType ?? {}) };
      if (next.min <= 0 && next.max <= 0) delete table[type];
      else table[type] = next;
      return { ...prev, filter: { ...prev.filter, pagesByType: table } };
    });
  };
  const patchEnhance = <K extends keyof Settings['enhance']>(k: K, v: Settings['enhance'][K]) =>
    props.onPatch((prev) => ({ ...prev, enhance: { ...prev.enhance, [k]: v } }));
  const patchReader = <K extends keyof Settings['reader']>(k: K, v: Settings['reader'][K]) =>
    props.onPatch((prev) => ({ ...prev, reader: { ...prev.reader, [k]: v } }));
  const patchAdblock = <K extends keyof Settings['adblock']>(k: K, v: Settings['adblock'][K]) =>
    props.onPatch((prev) => ({ ...prev, adblock: { ...prev.adblock, [k]: v } }));
  const patchHighlight = <K extends keyof Settings['highlight']>(k: K, v: Settings['highlight'][K]) =>
    props.onPatch((prev) => ({ ...prev, highlight: { ...prev.highlight, [k]: v } }));
  const toggleIn = (list: string[], key: string) =>
    list.includes(key) ? list.filter((x) => x !== key) : [...list, key];

  // 打开云同步设置页。不能直接调 `chrome.runtime.openOptionsPage()`：
  // content script 在 ISOLATED world 里拿到的 chrome.runtime 是**裁剪过的**（实测只有 getURL / sendMessage / onMessage，
  // 没有 openOptionsPage / reload），点了完全没反应也没报错。
  // 转发给 SW 执行。
  const openOptions = async (): Promise<void> => {
    const r = (await chrome.runtime
      .sendMessage({ type: 'hitomi-enhancer:open-options' })
      .catch((e: unknown) => ({ ok: false, error: String(e) }))) as { ok?: boolean; error?: string };
    if (r?.ok) return;
    // SW 也没开成（极少见）：退化成直接导航，至少让用户看到设置页
    window.open(chrome.runtime.getURL('options.html'), '_blank', 'noopener');
  };

  const [addTarget, setAddTarget] = useState<HlList | null>(null);
  const [addQuery, setAddQuery] = useState('');
  const [showAllPage, setShowAllPage] = useState(false);
  // 「恢复默认」的二次确认：这一步会清掉三栏里累积的标签清单，误点一次代价太大，只给一次点击机会不行
  const [resetAsk, setResetAsk] = useState(false);
  /**
   * 点「页面标签」里的 chip 时先问归到哪一栏。
   * 之前是一点就进收藏栏 —— 三栏语义差别大（收藏/厌恶/屏蔽，屏蔽还会隐藏作品），
   * 猜错一次就得先找到它再从收藏栏挪走，不如点开时直接选。
   */
  const [pickTag, setPickTag] = useState<{ slug: string; label: string; kind: string } | null>(null);
  /** 「清空」的二次确认（就地展开，不用 window.confirm —— 见 panel.css 里 .resetwarn 那段说明） */
  const [clearAsk, setClearAsk] = useState<HlList | null>(null);
  const [dropZone, setDropZone] = useState<HlList | 'page' | null>(null);

  // 预览打开、切换、重载或关闭时，旧页面的标签选择不能继续作用于新页面。
  // 保留当前面板标签页和全局设置，只关闭页面相关的临时选择。
  useLayoutEffect(() => {
    setPickTag(null);
    setAddTarget(null);
    setAddQuery('');
    setDropZone(null);
    if (dragTag?.from === 'page') dragTag = null;
  }, [props.pageContextRevision]);

  /** 页面标签栏的数据源：只含本页出现的标签（三栏 chip 不用它，见 props.labelTag） */
  const allPageTags = props.pageTags;
  // 三栏 chip 的文案。`title:` 条目存的就是标题原文（见 shared/titlekey.ts），不能再进词库查译名 —— 词库是按标签 slug 建的，
  // 拿整串作品标题去查只会落空、并拖慢渲染。
  const labelOf = (slug: string): string => (isTitleEntry(slug) ? titleTextOf(slug) : props.labelTag(slug));
  /** chip 右键 / 长按要打开的地址。作品标题不是标签，站点没有「按标题列画廊」的路径，所以返回空串 */
  const linkOf = (slug: string): string => (isTitleEntry(slug) ? '' : props.tagPath(slug));

  // 三栏里的 slug 按类别分组（与「页面标签栏」同一套顺序与中文名）。
  // 为什么要分组：三栏是历史累积的，一个用了半年的喜好栏里 tag / artist / character 全混着，想找「某个画师」只能靠肉眼扫几百个 chip。
  const groupByKind = (slugs: string[]): { kind: string; slugs: string[] }[] => {
    const buckets = new Map<string, string[]>();
    for (const slug of slugs) {
      // 作品标题自成一组：它既不是标签也不是画师，混进 tag 组会让人以为点开是标签页
      const k = isTitleEntry(slug) ? 'title' : props.kindOf(slug) || 'tag';
      const arr = buckets.get(k);
      if (arr) arr.push(slug);
      else buckets.set(k, [slug]);
    }
    return [...buckets.entries()]
      .sort((a, b) => kindRank(a[0]) - kindRank(b[0]) || b[1].length - a[1].length)
      .map(([kind, s]) => ({ kind, slugs: s }));
  };

  /** 三栏各自「是否展开非标签组」（key = 栏名） */
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  /** 已进三栏的标签不再出现在「页面标签」栏里（那一栏只放还没归类的） */
  const pickedSlugs = new Set<string>([
    ...s.highlight.favorite,
    ...s.highlight.disliked,
    ...s.highlight.blocked,
  ]);
  const pageTags = allPageTags.filter((t) => !pickedSlugs.has(t.slug));

  /** 页面标签按类别分组：标签 / 画师 / 系列 / 角色 / 类型 / 语言 / 社团 / 圈子 */
  const TAG_KIND_ORDER = ['tag', 'title', 'artist', 'series', 'character', 'type', 'language', 'group', 'circle'];
  const TAG_KIND_LABEL: Record<string, string> = {
    tag: '标签',
    title: '作品标题',
    artist: '画师',
    series: '系列',
    character: '角色',
    type: '类型',
    language: '语言',
    group: '社团',
    circle: '圈子',
  };
  const kindRank = (k: string): number => {
    const i = TAG_KIND_ORDER.indexOf(k);
    return i < 0 ? TAG_KIND_ORDER.length : i;
  };
  const pageGroups = [...pageTags].sort((a, b) => kindRank(a.kind) - kindRank(b.kind) || b.count - a.count || a.slug.localeCompare(b.slug)).reduce<
    { kind: string; tags: typeof pageTags }[]
  >((acc, t) => {
    const last = acc[acc.length - 1];
    if (last && last.kind === t.kind) last.tags.push(t);
    else acc.push({ kind: t.kind, tags: [t] });
    return acc;
  }, []);
  // 详情页默认展示当前作品的画师/社团；相关作品的作者仍收进「展开全部」。
  const defaultGroups = pageGroups
    .map((g) => ({ ...g, tags: g.kind === 'tag' ? g.tags : g.tags.filter((t) => t.currentCredit) }))
    .filter((g) => g.tags.length > 0);
  const pageCollapsed = pageGroups.some((g) => g.kind !== 'tag' && g.tags.some((t) => !t.currentCredit));

  /** 判断这次拖动是不是从网页上拖来的（原生 `<a>` 拖动只带 URL，不带我们的模块变量） */
  const isExternalDrag = (e: DragEvent): boolean =>
    !dragTag &&
    !!e.dataTransfer &&
    [...e.dataTransfer.types].some((t) => t === 'text/uri-list' || t === 'application/x-he-title' || t === 'text/plain');

  /**
   * 从原生拖拽的数据里取条目（标签 slug，或 `title:` 开头的作品标题条目）。
   *
   * 两条来源：
   *  - **标签**：网页上是普通 `<a href="/tag/female%3Aapron-all.html">`，浏览器默认就能拖，
   *    `dataTransfer` 自带 `text/uri-list`。content 侧不挂 dragstart，这里按 URL 反解即可。
   *  - **作品标题**：href 是 `/doujinshi/xxx-123.html`，编号里没有标题信息，URL 不可逆。
   *    所以 content 侧在 dragstart 时把 `title:…` 写进自定义 MIME 与 text/plain
   *    （见 filter.ts 的 TITLE_DRAG_TYPE），这里优先读它。
   */
  const SLUG_FROM_URL = /\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;
  const slugFromDrag = (e: DragEvent): string | null => {
    const dt = e.dataTransfer;
    if (!dt) return null;
    // 1) 标题：自定义 MIME → text/plain → text/uri-list 任一能读出 `title:` 就用它
    const custom = dt.getData('application/x-he-title');
    if (custom) return custom.trim() || null;
    for (const type of ['text/plain', 'text/uri-list']) {
      const v = dt.getData(type);
      if (v && isTitleEntry(v.trim())) return v.trim();
    }
    // 2) 标签：按站点 URL 结构反解
    const raw = dt.getData('text/uri-list') || dt.getData('text/plain');
    if (!raw) return null;
    const m = SLUG_FROM_URL.exec(raw.trim());
    if (!m) return null;
    try {
      return decodeURIComponent(m[1]);
    } catch {
      return m[1];
    }
  };

  /** 把标签写进某个列表（先保证三个列表里只有它一份 —— 一个标签只属于一栏） */
  const setTagIn = (list: HlList, slug: string, add: boolean) => {
    props.onPatch((prev) => {
      const next = { ...prev.highlight };
      for (const k of ['favorite', 'disliked', 'blocked'] as const) {
        const arr = next[k].filter((x) => x !== slug);
        next[k] = k === list && add ? [...arr, slug] : arr;
      }
      return { ...prev, highlight: next };
    });
  };
  const removeTag = (list: HlList, slug: string) => setTagIn(list, slug, false);

  /** 拖拽落点：把 slug 归到 to 栏；to==='page' 表示拖回页面栏 = 从所有列表移除 */
  const dropTag = (to: HlList | 'page', externalSlug?: string | null) => {
    const slug = externalSlug || dragTag?.slug || null;
    dragTag = null;
    setDropZone(null);
    if (!slug) return;
    if (to === 'page') {
      props.onPatch((prev) => {
        const next = { ...prev.highlight };
        for (const k of ['favorite', 'disliked', 'blocked'] as const) next[k] = next[k].filter((x) => x !== slug);
        return { ...prev, highlight: next };
      });
      return;
    }
    setTagIn(to, slug, true);
  };

  const picking = s.highlight.picking;
  /**
   * 「＋」浮层只列**还没进任何一栏**的标签。
   * 已经在别栏高亮的标签不在这里重复出现 —— 它们已经在页面上方各自的栏里躺着，
   * 再在「添加到我这一栏」里列一遍，等于给了一个「点一下就在两栏之间搬来搬去」的隐式入口，
   * 很容易手滑把收藏挪成屏蔽。要挪就用上面的拖拽，或先在那栏里 × 掉。
   */
  const addOptions = pageTags.filter((t) => {
    const q = addQuery.trim().toLowerCase();
    if (!q) return true;
    return t.slug.toLowerCase().includes(q) || t.label.toLowerCase().includes(q);
  });
  /**
   * 「＋」浮层按类别分组展示（标签 / 画师 / 系列 / 角色 / 类型 / 语言 / 社团 / 圈子）。
   * 之前是一整片平铺 —— 一页里 tag 和 artist、series 混在一起，想加某个画师只能在几百个 chip 里扫。
   * 分组顺序与「页面标签」栏、三栏 chip 共用同一套 TAG_KIND_ORDER，三处位置一致。
   */
  const addGroups = [...addOptions]
    .sort((a, b) => kindRank(a.kind) - kindRank(b.kind) || a.slug.localeCompare(b.slug))
    .reduce<{ kind: string; tags: typeof addOptions }[]>((acc, t) => {
      const last = acc[acc.length - 1];
      if (last && last.kind === t.kind) last.tags.push(t);
      else acc.push({ kind: t.kind, tags: [t] });
      return acc;
    }, []);
  /** 「＋」浮层里各组是否已展开（key = kind）；换一个目标栏或改搜索词时重置 */
  const [addOpen, setAddOpen] = useState<Record<string, boolean>>({});
  const addListLabel = addTarget ? HL_LISTS.find((l) => l.key === addTarget)!.title : '';

  /** 拾取模式：网页上点标签直接写进对应列表（不会跳转） */
  const togglePicking = (list: HlList) => patchHighlight('picking', picking === list ? 'off' : list);

  /**
   * 清空一栏。二次确认就地展开（clearAsk），不用 window.confirm()：
   * 面板跑在页面的 Shadow DOM 里，confirm() 会阻塞整个标签页（连同页面滚动），
   * 而且 Chrome 原生弹窗与面板是两套样式 —— 与「恢复默认」保持同一套交互。
   */
  const clearList = (list: HlList) => {
    if (s.highlight[list].length === 0) return;
    patchHighlight(list, []);
    setClearAsk(null);
  };

  const langQ = langQuery.trim().toLowerCase();
  const langs = LANGUAGES.filter(
    (l) => !langQ || l.label.toLowerCase().includes(langQ) || l.key.includes(langQ)
  );
  const visibleLangs = showAllLang || langQuery ? langs : langs.slice(0, 8);

  return (
    <div
      class={`${props.mode === 'embedded' ? 'panel embedded' : 'panel drawer'}${s.ui.showHints ? '' : ' no-hints'}`}
      style={props.mode === 'drawer' && props.position ? { top: `${props.position.top}px`, left: `${props.position.left}px` } : undefined}
    >
      <div class="hd">
        <h2>Hitomi 增强</h2>
        <div class="hd-right">
          <button
            class={s.enabled ? 'master on' : 'master off'}
            onClick={() => props.onPatch((prev) => ({ ...prev, enabled: !prev.enabled }))}
            title="工具栏面板（点扩展图标）里也有同一个总开关"
          >
            {s.enabled ? '已开启' : '已关闭'}
          </button>
          <button class="x" onClick={() => props.onClose?.()} title={props.mode === 'embedded' ? '收起侧栏' : '关闭'}>
            ×
          </button>
        </div>
      </div>

      <div class="tabs">
        {TABS.map((t) => (
          <button key={t.id} class={tab === t.id ? 'tab on' : 'tab'} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {props.siteNav.length > 0 ? (
        <div class="sitenav">
          <div class="sec">站内导航<em>顶栏已收进这里</em></div>
          <div class="sitenav-links">
            {props.siteNav.map((n) =>
              n.href ? (
                <a class="sitenav-link" key={n.label} href={n.href} title={n.href}>
                  {n.label}
                </a>
              ) : (
                <span class="sitenav-link static" key={n.label} title="站点用下拉菜单展示，请在宽屏下使用">
                  {n.label}
                </span>
              )
            )}
          </div>
        </div>
      ) : null}

      {tab === 'filter' ? (
        <div class="bd">
          <div class="row between">
            <span class="lbl">启用筛选</span>
            <Toggle checked={s.filter.enabled} onChange={(v) => patchFilter('enabled', v)} />
          </div>
          <div class="stat">
            显示 {stats.visible} / {stats.total}
          </div>

          <div class="sec">作品类型<em>不选 = 全部</em></div>
          <Chips
            options={GALLERY_TYPES.map((g) => ({ key: g.key, label: g.label, title: `${g.key} · ${g.en}` }))}
            selected={s.filter.types}
            counts={stats.types}
            onToggle={(k) => patchFilter('types', toggleIn(s.filter.types, k))}
          />

          <div class="sec">语言<em>不选 = 全部</em></div>
          <input
            class="search"
            type="text"
            placeholder="搜索语言（中文/English）…"
            value={langQuery}
            onInput={(e) => setLangQuery((e.target as HTMLInputElement).value)}
          />
          <Chips
            options={visibleLangs.map((l) => ({ key: l.key, label: l.label, title: l.key }))}
            selected={s.filter.languages}
            counts={stats.languages}
            onToggle={(k) => patchFilter('languages', toggleIn(s.filter.languages, k))}
          />
          {!showAllLang && !langQuery ? (
            <button class="more" onClick={() => setShowAllLang(true)}>
              展开全部 {langs.length} 种语言
            </button>
          ) : null}

          <div class="sec">页数范围<em>0 = 不限</em></div>
          <div class="row">
            <NumField value={s.filter.minPages} min={0} max={9999} onChange={(v) => patchFilter('minPages', v)} />
            <span class="dash">—</span>
            <NumField value={s.filter.maxPages} min={0} max={9999} onChange={(v) => patchFilter('maxPages', v)} />
          </div>

          <div class="sec">按类型覆盖<em>留空沿用上面</em></div>
          {GALLERY_TYPES.map((g) => {
            const own = s.filter.pagesByType?.[g.key];
            return (
              <div class="row pages-by-type" key={g.key}>
                <span class="lbl">{g.label}</span>
                <NumField value={own?.min ?? 0} min={0} max={9999}
                  onChange={(v) => patchTypePages(g.key, { min: v, max: own?.max ?? 0 })} />
                <span class="dash">—</span>
                <NumField value={own?.max ?? 0} min={0} max={9999}
                  onChange={(v) => patchTypePages(g.key, { min: own?.min ?? 0, max: v })} />
              </div>
            );
          })}
          <div class="hint hint-desc">例：同人志 0—10、画师CG 0—100。</div>

          <div class="row between">
            <span class="lbl">全部被过滤时自动下一页</span>
            <Toggle checked={s.filter.autoNext} onChange={(v) => patchFilter('autoNext', v)} />
          </div>
        </div>
      ) : null}

      {tab === 'highlight' ? (
        <div class="bd">
          {/* 页面标签栏：当前页面上还没归类的标签，是三个列表的唯一来源 */}
          <div
            class={dropZone === 'page' ? 'tagzone drop' : 'tagzone'}
            onDragOver={(e) => {
              if (!dragTag && !isExternalDrag(e)) return;
              e.preventDefault();
              setDropZone('page');
            }}
            onDragLeave={() => setDropZone((z) => (z === 'page' ? null : z))}
            onDrop={(e) => {
              e.preventDefault();
              dropTag('page', slugFromDrag(e));
            }}
          >
            <div class="row between">
              <span class="lbl">
                页面标签<em>{pageTags.length}</em>
              </span>
              <span class="meta">未归类；从网页拖进来或拖到下面某一栏即可归类</span>
            </div>
            {pageTags.length === 0 ? (
              <div class="hint">
                {allPageTags.length === 0
                  ? '当前页面没有可用的标签（列表页请等卡片渲染完，或滚到底加载更多）。'
                  : `本页 ${allPageTags.length} 个标签都已归类。`}
              </div>
            ) : (
              <>
                {(showAllPage ? pageGroups : defaultGroups).map((g) => (
                  <div key={g.kind} class="taggroups">
                    <div class="taggroup-hd">{TAG_KIND_LABEL[g.kind] ?? g.kind}</div>
                    <div class="chips">
                      {(showAllPage ? g.tags : g.tags.slice(0, 40)).map((t) => (
                        <button
                          key={`${t.kind}:${t.slug}`}
                          class="chip page"
                          title={`${t.slug}${t.kind ? ` · ${t.kind}` : ''}${t.count > 1 ? ` · 出现 ${t.count} 次` : ''}`}
                          draggable
                          onDragStart={() => {
                            dragTag = { from: 'page', slug: t.slug };
                          }}
                          onDragEnd={() => {
                            dragTag = null;
                            setDropZone(null);
                          }}
                          onClick={() => setPickTag({ slug: t.slug, label: t.label, kind: t.kind })}
                        >
                          {t.label}
                          {t.count > 1 ? <em>{t.count}</em> : null}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {showAllPage || pageCollapsed || defaultGroups.some((g) => g.tags.length > 40) ? (
                  <button class="more" onClick={() => setShowAllPage((v) => !v)}>
                    {showAllPage ? '收起' : `展开全部 ${pageTags.length} 个（含画师/系列等）`}
                  </button>
                ) : null}
              </>
            )}
          </div>

          {HL_LISTS.map((L) => {
            const list = s.highlight[L.key];
            return (
              <div
                key={L.key}
                class={dropZone === L.key ? `tagzone drop ${L.cls}` : 'tagzone'}
                onDragOver={(e) => {
                  if (!dragTag && !isExternalDrag(e)) return;
                  e.preventDefault();
                  setDropZone(L.key);
                }}
                onDragLeave={() => setDropZone((z) => (z === L.key ? null : z))}
                onDrop={(e) => {
                  e.preventDefault();
                  dropTag(L.key, slugFromDrag(e));
                }}
              >
                <div class="row between">
                  <span class="lbl">
                    {L.title}
                    <em>{list.length}</em>
                  </span>
                  <span class="row-actions">
                    <button
                      class={picking === L.key ? 'mini on' : 'mini'}
                      onClick={() => togglePicking(L.key)}
                      title={
                        picking === L.key
                          ? '已开启：点网页上的标签即加入本栏（不会跳转），再点一次关闭'
                          : '点网页上的标签直接加入本栏（不会跳转）'
                      }
                    >
                      拾取
                    </button>
                    <button class="mini" onClick={() => setAddTarget(L.key)} title="从页面标签栏里选">
                      ＋
                    </button>
                    <button
                      class="mini danger"
                      disabled={list.length === 0}
                      onClick={() => setClearAsk(clearAsk === L.key ? null : L.key)}
                    >
                      清空
                    </button>
                  </span>
                </div>
                {clearAsk === L.key ? (
                  <>
                    <div class="resetwarn">
                      <b>确认清空{L.title}？</b>
                      共 {list.length} 个，清空后不可恢复。
                    </div>
                    <div class="confirm-actions">
                      <button class="btn danger" onClick={() => clearList(L.key)}>
                        确认清空
                      </button>
                      <button class="btn" onClick={() => setClearAsk(null)}>
                        取消
                      </button>
                    </div>
                  </>
                ) : null}
                {list.length === 0 ? (
                  <div class="hint">还没有标签。点「拾取」再点网页标签，或用「＋」从页面标签栏里选。</div>
                ) : (
                  <div class="chips">
                    {(openGroups[L.key]
                      ? groupByKind(list)
                      : groupByKind(list).filter((g) => g.kind === 'tag' || g.kind === 'title')
                    )
                      .map((g) => (
                        <div key={g.kind} class="chipgroup">
                          <div class="taggroup-hd">
                            {TAG_KIND_LABEL[g.kind] ?? g.kind}
                            <em>{g.slugs.length}</em>
                          </div>
                          <div class="chips">
                            {g.slugs.map((slug) => (
                      <div
                        key={slug}
                        class={`chip on ${L.cls}`}
                        title={
                          s.highlight.chipOpen
                            ? `${slug} · 右键（手机长按）打开它的画廊列表，点 × 移除`
                            : `${slug} · 点击移除 · 右键（手机长按）打开它的画廊列表`
                        }
                        draggable
                        onDragStart={() => {
                          dragTag = { from: L.key, slug };
                        }}
                        onDragEnd={() => {
                          dragTag = null;
                          setDropZone(null);
                        }}
                        onClick={() => {
                          if (!s.highlight.chipOpen) removeTag(L.key, slug);
                        }}
                        onContextMenu={(e) => {
                          // 桌面右键 = 打开该标签的画廊列表。
                          // 不看 chipOpen**：左键才是有歧义的那个动作（移除 / 打开），右键在任何情况下都只可能是「打开」，
                          // 没有理由关掉它 —— 之前绑在开关上，用户右键发现是浏览器原生菜单，会以为没注册。
                          if (!linkOf(slug)) return;
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(linkOf(slug), '_blank', 'noopener');
                        }}
                        onTouchStart={(e) => {
                          // 手机端没有右键：长按 500ms 等价于桌面右键（同样不看 chipOpen）。
                          // 期间手指移动超过 10px（在滚动列表）或提前抬手都取消，避免误触。
                          if (!linkOf(slug)) return;
                          const t = e.touches[0];
                          if (!t) return;
                          const x0 = t.clientX;
                          const y0 = t.clientY;
                          const el = e.currentTarget as HTMLElement;
                          const cancel = () => {
                            window.clearTimeout(timer);
                            el.removeEventListener('touchmove', move);
                            el.removeEventListener('touchend', cancel);
                            el.removeEventListener('touchcancel', cancel);
                          };
                          const move = (ev: TouchEvent) => {
                            const tt = ev.touches[0];
                            if (!tt || Math.abs(tt.clientX - x0) > 10 || Math.abs(tt.clientY - y0) > 10) cancel();
                          };
                          const timer = window.setTimeout(() => {
                            cancel();
                            window.open(linkOf(slug), '_blank', 'noopener');
                          }, 500);
                          el.addEventListener('touchmove', move, { passive: true });
                          el.addEventListener('touchend', cancel);
                          el.addEventListener('touchcancel', cancel);
                        }}
                      >
                        {s.highlight.chipOpen ? (
                          <>
                            {/* 主体：幂等动作（打开画廊列表），误触也只是多开一个标签页 */}
                            <a
                              class="chip-main"
                              href={linkOf(slug) || undefined}
                              target="_blank"
                              rel="noopener"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {labelOf(slug)}
                            </a>
                            {/* 尾部 ×：不可撤销的移除，收到小目标上防误删 */}
                            <button
                              class="chip-x"
                              title="从本栏移除"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeTag(L.key, slug);
                              }}
                            >
                              ×
                            </button>
                          </>
                        ) : (
                          <>
                            {labelOf(slug)}
                            <em>×</em>
                          </>
                        )}
                      </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    {!openGroups[L.key] && list.some((sl) => !isTitleEntry(sl) && (props.kindOf(sl) || 'tag') !== 'tag') ? (
                      <button class="more" onClick={() => setOpenGroups((m) => ({ ...m, [L.key]: true }))}>
                        展开全部 {list.length} 个（含画师/角色等）
                      </button>
                    ) : null}
                    {openGroups[L.key] && list.some((sl) => !isTitleEntry(sl) && (props.kindOf(sl) || 'tag') !== 'tag') ? (
                      <button class="more" onClick={() => setOpenGroups((m) => ({ ...m, [L.key]: false }))}>
                        收起非标签组
                      </button>
                    ) : null}
                  </div>
                )}
                <div class="hint hint-desc">{L.note}；支持 <code>a &amp; b</code> 与 <code>a | b</code>。</div>
              </div>
            );
          })}

          <div class="row between">
            <span class="lbl">点标签打开它的画廊列表</span>
            <Toggle checked={s.highlight.chipOpen} onChange={(v) => patchHighlight('chipOpen', v)} />
          </div>
          <div class="hint hint-desc">
            {s.highlight.chipOpen
              ? '已开启：点尾部 × 才从本栏移除。'
              : '关闭时点一下 chip 就从本栏移除（默认行为）。'}
            {' '}无论开关如何，**右键 chip（手机长按）都会在新标签页打开它的画廊列表**；
            浏览器右键菜单里另有「打开这个标签的画廊列表」一项，在网页任意位置都能用。
          </div>

          <div class="hint err">
            优先级：屏蔽 &gt; 厌恶 &gt; 收藏。同一标签同时在「厌恶」与「屏蔽」时按屏蔽处理（作品被隐藏）。
          </div>
        </div>
      ) : null}

      {tab === 'enhance' ? (
        <div class="bd">
          <div class="sec">外观<em>当前：{isDarkTheme(s.ui.theme) ? '夜间' : '浅色'}</em></div>
          <div class="seg" role="group" aria-label="外观模式">
            {([['light', '浅色'], ['dark', '夜间'], ['auto', '定时']] as [ThemeMode, string][]).map(([mode, label]) => (
              <button
                key={mode}
                class={s.ui.theme.mode === mode ? 'on' : ''}
                aria-pressed={s.ui.theme.mode === mode}
                onClick={() => props.onPatch((p) => ({ ...p, ui: { ...p.ui, theme: { ...p.ui.theme, mode } } }))}
              >{label}</button>
            ))}
          </div>
          {s.ui.theme.mode === 'auto' ? (
            <>
              <div class="row between">
                <label class="lbl" for="he-night-start">夜间开始</label>
                <input id="he-night-start" class="time-field" type="time" step="60" value={s.ui.theme.start}
                  onChange={(e) => {
                    const input = e.currentTarget as HTMLInputElement;
                    if (!isClockTime(input.value)) { input.value = s.ui.theme.start; return; }
                    const start = input.value;
                    props.onPatch((p) => ({ ...p, ui: { ...p.ui, theme: { ...p.ui.theme, start } } }));
                  }} />
              </div>
              <div class="row between">
                <label class="lbl" for="he-night-end">夜间结束</label>
                <input id="he-night-end" class="time-field" type="time" step="60" value={s.ui.theme.end}
                  onChange={(e) => {
                    const input = e.currentTarget as HTMLInputElement;
                    if (!isClockTime(input.value)) { input.value = s.ui.theme.end; return; }
                    const end = input.value;
                    props.onPatch((p) => ({ ...p, ui: { ...p.ui, theme: { ...p.ui.theme, end } } }));
                  }} />
              </div>
              <div class="hint">按本机时间自动切换，支持跨午夜；开始与结束相同时保持浅色。</div>
            </>
          ) : null}
          <div class="row between">
            <span class="lbl">展开被省略的标签</span>
            <Toggle checked={s.enhance.expandTags} onChange={(v) => patchEnhance('expandTags', v)} />
          </div>
          <div class="hint hint-desc">站点默认从第 11 个标签起隐藏；开启后直接摊开。</div>

          <div class="row between">
            <span class="lbl">列表显示总页数</span>
            <Toggle checked={s.enhance.showPages} onChange={(v) => patchEnhance('showPages', v)} />
          </div>
          <div class="hint hint-desc">滚动到可见才请求，每页最多额外 25 个。</div>

          <div class="row between">
            <span class="lbl">列表点画廊以弹窗打开</span>
            <Toggle
              checked={s.enhance.openGalleryInNewTab}
              onChange={(v) => patchEnhance('openGalleryInNewTab', v)}
            />
          </div>
          <div class="hint hint-desc">封面与标题都可打开详情弹窗；弹窗左上角可在新标签页打开，相关画廊在新窗口打开。</div>

          <div class="row between">
            <span class="lbl">非搜索页显示选页器</span>
            <Toggle checked={s.enhance.pageJump} onChange={(v) => patchEnhance('pageJump', v)} />
          </div>
          <div class="hint hint-desc">分页条插入页码框，回车直达。</div>

          <div class="row between">
            <span class="lbl">无缝加载（滚到底部自动加载下一页）</span>
            <Toggle checked={s.enhance.seamless} onChange={(v) => patchEnhance('seamless', v)} />
          </div>
          <div class="hint hint-desc">替代原来的滚轮快滑翻页；列表页滚到接近底部时自动抓取下一页并追加。</div>
          <div class="row between">
            <span class="lbl">自动加载页数</span>
            <NumField
              value={s.enhance.seamlessPages}
              min={1}
              max={50}
              onChange={(v) => patchEnhance('seamlessPages', v)}
            />
          </div>
          <div class="hint hint-desc">滚到底自动加载到第 N 页（含当前页）。</div>

          <div class="row between">
            <span class="lbl">接管在线阅读</span>
            <Toggle checked={s.enhance.readerOverlay} onChange={(v) => patchEnhance('readerOverlay', v)} />
          </div>
          <div class="hint hint-desc">用扩展阅读器替代站点阅读页。</div>

          <div class="sec">广告拦截<em>第三方整域</em></div>
          <div class="row between">
            <span class="lbl">屏蔽站点广告</span>
            <Toggle checked={s.adblock.enabled} onChange={(v) => patchAdblock('enabled', v)} />
          </div>
          <div class="hint hint-desc">拦掉第三方脚本与广告位，站内资源不受影响。</div>

          <div class="row between">
            <span class="lbl">叠加公用订阅清单</span>
            <Toggle checked={s.adblock.useSubscriptions} onChange={(v) => patchAdblock('useSubscriptions', v)} />
          </div>
          <div class="hint hint-desc">复用 EasyList / AdGuard 等订阅的域名规则。</div>
          <div class="row between">
            <span class="lbl">订阅状态</span>
            <span class="meta">{subsInfo}</span>
          </div>
          <div class="row">
            <button class="btn" disabled={subsBusy} onClick={updateSubs}>
              {subsBusy ? '更新中…' : '更新订阅'}
            </button>
          </div>
          {subsMsg ? <div class="hint">{subsMsg}</div> : null}

          <div class="sec">阅读器<em>接管后生效</em></div>
          <div class="seg">
            <button class={s.reader.mode === 'paged' ? 'on' : ''} onClick={() => patchReader('mode', 'paged')}>
              分页
            </button>
            <button class={s.reader.mode === 'scroll' ? 'on' : ''} onClick={() => patchReader('mode', 'scroll')}>
              长条滚动
            </button>
          </div>
          <div class="row between" style={{ paddingTop: '8px' }}>
            <span class="lbl">图片适配</span>
            <div class="seg">
              <button class={s.reader.fit === 'page' ? 'on' : ''} onClick={() => patchReader('fit', 'page')}>
                整页
              </button>
              <button class={s.reader.fit === 'width' ? 'on' : ''} onClick={() => patchReader('fit', 'width')}>
                宽度
              </button>
              <button class={s.reader.fit === 'height' ? 'on' : ''} onClick={() => patchReader('fit', 'height')}>
                高度
              </button>
              <button class={s.reader.fit === 'original' ? 'on' : ''} onClick={() => patchReader('fit', 'original')}>
                原始
              </button>
            </div>
          </div>
          <div class="hint hint-desc">整页 = 一屏一页；宽度 = 按栏宽铺满。</div>
          <div class="row between">
            <span class="lbl">预加载页数</span>
            <NumField
              value={s.reader.preload}
              min={1}
              max={50}
              onChange={(v) => patchReader('preload', v)}
              suffix="页"
            />
          </div>
          <div class="hint hint-desc">前后各预加载 N 页，越大越流畅也越费流量。</div>
          <div class="row between">
            <span class="lbl">键盘快捷键</span>
            <Toggle checked={s.reader.shortcuts} onChange={(v) => patchReader('shortcuts', v)} />
          </div>
          <div class="hint hint-desc">← → 翻页，+ − 缩放，Esc 关闭，F 全屏。</div>
        </div>
      ) : null}

      {tab === 'translate' ? (
        <div class="bd">
          <div class="row between">
            <span class="lbl">网页界面文案</span>
            <Toggle
              checked={s.translate.ui}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, ui: v } }))}
            />
          </div>
          <div class="hint hint-desc">内置字典，不走网络，即时生效。</div>

          <div class="row between">
            <span class="lbl">标签 / 画师 / 系列</span>
            <Toggle
              checked={s.translate.tags}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, tags: v } }))}
            />
          </div>
          <div class="hint hint-desc">按需翻译并缓存，悬停看原文。</div>

          <div class="row between">
            <span class="lbl">作品标题</span>
            <Toggle
              checked={s.translate.titles}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, titles: v } }))}
            />
          </div>
          <div class="hint hint-desc">显示在原标题下方。</div>

          <div class="sec">目标语言</div>
          <div class="seg">
            <button
              class={s.translate.target === 'zh-Hans' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, target: 'zh-Hans' } }))}
            >
              简中
            </button>
            <button
              class={s.translate.target === 'zh-Hant' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, target: 'zh-Hant' } }))}
            >
              繁中
            </button>
            <button
              class={s.translate.target === 'en' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, target: 'en' } }))}
            >
              English
            </button>
          </div>

          <div class="sec">翻译服务</div>
          <div class="seg">
            <button
              class={s.translate.provider === 'auto' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, provider: 'auto' } }))}
            >
              自动
            </button>
            <button
              class={s.translate.provider === 'index' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, provider: 'index' } }))}
            >
              Index
            </button>
            <button
              class={s.translate.provider === 'bing' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, provider: 'bing' } }))}
            >
              Bing
            </button>
            <button
              class={s.translate.provider === 'google' ? 'on' : ''}
              onClick={() => props.onPatch((p) => ({ ...p, translate: { ...p.translate, provider: 'google' } }))}
            >
              Google
            </button>
          </div>
          <div class="hint hint-desc">
            自动 = Index → Bing → Google；Index 免 Key。
          </div>

          <div class="sec">离线词库<em>EhTagTranslation</em></div>
          <div class="row between">
            <span class="lbl">标签优先查本地词库</span>
            <Toggle
              checked={s.translate.offlineDict}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, offlineDict: v } }))}
            />
          </div>
          <div class="hint hint-desc">命中词库直接显示中文，未命中才走机翻。</div>
          <div class="row between">
            <span class="lbl">词库状态</span>
            <span class="meta">{dictInfo}</span>
          </div>
          <div class="row" style={{ paddingTop: '6px' }}>
            <button class="btn" disabled={dictBusy} onClick={updateDict}>
              {dictBusy ? '更新中…' : '更新词库'}
            </button>
          </div>
          {dictMsg ? <div class="hint">{dictMsg}</div> : null}

          <div class="sec">漫画翻译<em>vivo</em></div>
          <div class="row between">
            <span class="lbl">翻译漫画内文字</span>
            <Toggle
              checked={s.translate.image}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, image: v } }))}
            />
          </div>
          <div class="row between">
            <span class="lbl">上传长边上限</span>
            <span class="meta">{s.translate.imageMaxEdge}px</span>
          </div>
          <div class="row">
            <input
              type="range"
              min="512"
              max="2048"
              step="64"
              value={s.translate.imageMaxEdge}
              onInput={(e) =>
                props.onPatch((p) => ({
                  ...p,
                  translate: { ...p.translate, imageMaxEdge: Number((e.target as HTMLInputElement).value) },
                }))
              }
            />
          </div>
          <div class="row between">
            <span class="lbl">预取页数</span>
            <span class="meta">{s.translate.imagePrefetch === 0 ? '只翻当前页' : `前后各 ${s.translate.imagePrefetch} 页`}</span>
          </div>
          <div class="row">
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={s.translate.imagePrefetch}
              onInput={(e) =>
                props.onPatch((p) => ({
                  ...p,
                  translate: { ...p.translate, imagePrefetch: Number((e.target as HTMLInputElement).value) },
                }))
              }
            />
          </div>
          {/* 源语言没有设置项：一律按当前作品的 language 标签决定（见 src/shared/langmap.ts）。
              中文 / 无文字作品不上传；标签缺失交给服务端识别；vivo 不支持的语言跳过。 */}
          <div class="hint">
            源语言按作品的「语言」标签自动决定：中文或无文字作品直接跳过（不上传），没有标注语言时交给 vivo 自动识别，标签语言 vivo 不支持时也跳过。目标语言沿用上面的「译文语言」。
          </div>
        </div>
      ) : null}

      {tab === 'download' ? (
        <div class="bd">
          <div class="row between">
            <span class="lbl">当前作品</span>
            <span class="meta">{gallery ? `站点标注 ${gallery.fileCount} 页` : props.isDetail ? '详情加载中或不可用' : '非详情页'}</span>
          </div>

          <div class="row between">
            <span class="lbl">格式</span>
            <div class="seg">
              <button class={s.download.format === 'webp' ? 'on' : ''} onClick={() => props.onPatch((p) => ({ ...p, download: { ...p.download, format: 'webp' } }))}>
                webp
              </button>
              <button class={s.download.format === 'avif' ? 'on' : ''} onClick={() => props.onPatch((p) => ({ ...p, download: { ...p.download, format: 'avif' } }))}>
                avif
              </button>
            </div>
          </div>

          <div class="row between">
            <span class="lbl">静默打包成 ZIP</span>
            <Toggle
              checked={s.download.archive === 'zip'}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, archive: v ? 'zip' : 'none' } }))}
            />
          </div>
          <div class="hint hint-desc">打包成 <code>[作者]标题[语言][页数].zip</code>；多人用 <code>[第一作者+]</code>，没有画师时按社团名取首位，缺失项用 <code>NA</code>。</div>
          <div class="hint hint-desc">逐张落盘到 <code>下载/hitomi/&lt;漫画标题&gt; [&lt;作品ID&gt;]/</code>。</div>

          <div class="row between">
            <span class="lbl">并发线程</span>
            <NumField
              value={s.download.concurrency}
              min={1}
              max={512}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, concurrency: v } }))}
            />
          </div>
          <div class="hint hint-desc">直接按设定并发启动；遇 503/网络超时会降并发、错峰重试，恢复后逐步加回。</div>

          <div class="row between">
            <span class="lbl">分卷体积（MB）</span>
            <NumField
              value={s.download.volumeMB}
              min={0}
              max={4096}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, volumeMB: v } }))}
            />
          </div>
          <div class="hint hint-desc">0 = 不分卷；按体积切 <code>.part1.zip</code>…</div>

          <div class="row" style={{ paddingTop: '6px' }}>
            {progress?.active ? (
              <button class="btn danger" onClick={props.onCancel}>取消下载</button>
            ) : (
              <button class="btn" disabled={!gallery || gallery.fileCount === 0} onClick={props.onDownload}>
                开始下载
              </button>
            )}
          </div>
          {progress && gallery && progress.galleryid === gallery.galleryid && progress.total !== gallery.fileCount ? (
            <div class="hint">本次入队 {progress.total} 页（仅计有效、去重后的图片链接）。</div>
          ) : null}
          {progress?.active && gallery && progress.galleryid && progress.galleryid !== gallery.galleryid ? (
            <div class="hint">以下进度属于另一部正在下载的作品（ID：{progress.galleryid}）。</div>
          ) : null}
          {progress && (progress.active || progress.done + progress.failed > 0) ? (
            <>
              <div class="bar">
                <i style={{ width: `${pct}%` }} />
              </div>
              <div class="row between">
                <span class="meta">
                  {progress.phase === 'awaiting-save'
                    ? '等待浏览器保存 ZIP…'
                    : progress.phase === 'zipping'
                    ? '打包中…'
                    : progress.archiveSaveFailed
                    ? 'ZIP 未保存'
                    : `完成 ${progress.done} · 失败 ${progress.failed} · 共 ${progress.total}`}
                  {progress.cancelled ? ' · 已取消' : ''}
                </span>
                <span class="meta">{pct}%</span>
              </div>
              <div class="meta">当前并发 {progress.effectiveConcurrency ?? 0} · 已收 {formatBytes(progress.bytesFetched ?? 0)} · 平均 {speedMBps.toFixed(2)} MB/s · 请求 {progress.attemptsTotal ?? 0} 次</div>
              {progress.phase === 'awaiting-save' ? <div class="hint">请在浏览器下载面板确认保存，或在此取消。</div> : null}
              {progress.lastError ? <div class="hint err">{progress.lastError}</div> : null}
              <div class="row" style={{ paddingTop: '4px' }}>
                <button class="btn" onClick={() => void exportDownloadDebug()}>导出下载诊断日志</button>
              </div>
              {debugMsg ? <div class="hint">{debugMsg}</div> : null}
            </>
          ) : null}

          <div class="row between">
            <span class="lbl">断点续传</span>
            <Toggle
              checked={s.download.resume}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, resume: v } }))}
            />
          </div>
          <div class="hint hint-desc">重跑时跳过已成功页，只补失败页。</div>

          <div class="sec">任务历史</div>
          {(job?.failedNames?.length ?? 0) > 0 && !progress?.active ? (
            <div class="row" style={{ paddingBottom: '6px' }}>
              <button class="btn" onClick={retryFailed}>
                重试失败页（{job?.failedNames?.length}）
              </button>
            </div>
          ) : null}
          {retryMsg ? <div class="hint">{retryMsg}</div> : null}
          {hist.length === 0 ? (
            <div class="hint">暂无记录。</div>
          ) : (
            <ul class="hist">
              {hist.map((h) => (
                <li key={`${h.galleryid}-${h.startedAt}`}>
                  <span class="t" title={h.title}>
                    {h.title}
                  </span>
                  <span class="m">
                    {h.done}/{h.total}
                    {h.failed > 0 ? ` · 失败 ${h.failed}` : ''} · {STATUS_LABEL[h.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div class="row between">
            <span class="lbl">保留条数</span>
            <NumField
              value={s.download.historyLimit}
              min={0}
              max={100}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, historyLimit: v } }))}
            />
          </div>
          {hist.length > 0 ? (
            <button class="btn" onClick={clearHistory}>
              清空历史
            </button>
          ) : null}
        </div>
      ) : null}

      {tab === 'config' ? (
        <div class="bd">
          <div class="row between">
            <span class="lbl">备份</span>
            <span class="meta">筛选 / 高亮 / 翻译 / 下载</span>
          </div>
          <div class="row" style={{ paddingTop: '6px' }}>
            <button class="btn" onClick={exportConfig}>导出 JSON</button>
            <button class="btn" onClick={() => fileRef.current?.click()}>导入 JSON</button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={importConfig}
          />
          <div class="hint hint-desc">导出带日期；导入整体覆盖当前配置。</div>

          <div class="sec">云同步</div>
          <div class="row between">
            <span class="lbl">多设备同步</span>
            <button class="btn" onClick={() => void openOptions()}>
              打开设置页
            </button>
          </div>
          <div class="hint hint-desc">
            在独立标签页里配置 WebDAV 或百度网盘，同步「设置 + 三个标签栏 + 自动翻译的标签译文」。工具栏图标不能做弹窗，否则总开关就失效了。
          </div>

          <div class="sec">界面<em>看板</em></div>
          <div class="row between">
            <span class="lbl">显示功能说明</span>
            <Toggle
              checked={s.ui.showHints}
              onChange={(v) => props.onPatch((prev) => ({ ...prev, ui: { ...prev.ui, showHints: v } }))}
            />
          </div>
          <div class="hint hint-desc">关闭后只留开关；错误与进度仍显示。</div>

          <div class="sec">维护</div>
          {resetAsk ? (
            <>
              <div class="resetwarn">
                <b>确认恢复默认？</b>这一步不可撤销。
                <br />
                <b>高亮 / 喜欢 / 屏蔽的标签清单会被清空</b>，筛选项、阅读器偏好、界面开关也一并回到出厂值。
                翻译缓存、下载记录、云同步凭据不受影响。
              </div>
              <div class="confirm-actions">
                <button
                  class="btn danger"
                  onClick={() => {
                    setResetAsk(false);
                    props.onReplace(structuredClone(DEFAULT_SETTINGS));
                  }}
                >
                  确认恢复
                </button>
                <button class="btn" onClick={() => setResetAsk(false)}>
                  取消
                </button>
              </div>
            </>
          ) : (
            <button class="btn danger" onClick={() => setResetAsk(true)}>
              恢复默认设置
            </button>
          )}
          <div class="hint hint-desc">只重置设置，不清翻译缓存。</div>

          {cfgMsg ? <div class="hint">{cfgMsg}</div> : null}
        </div>
      ) : null}

      {pickTag ? (
        <div
          class="addmask"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickTag(null);
          }}
        >
          <div class="addbox">
            <div class="row between">
              <span class="lbl">把「{pickTag.label}」放到</span>
              <button class="x" title="关闭" onClick={() => setPickTag(null)}>
                ×
              </button>
            </div>
            <div class="pickcats">
              {HL_LISTS.map((L) => (
                <button
                  key={L.key}
                  class={`btn ${L.cls}`}
                  onClick={() => {
                    setTagIn(L.key, pickTag.slug, true);
                    setPickTag(null);
                  }}
                >
                  {L.title}
                  <em>{L.note}</em>
                </button>
              ))}
            </div>
            <div class="hint hint-desc">同一个标签只存一栏；想换栏就再选一次。</div>
          </div>
        </div>
      ) : null}

      {addTarget ? (
        <div
          class="addmask"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setAddTarget(null);
              setAddQuery('');
            }
          }}
        >
          <div class="addbox">
            <div class="row between">
              <span class="lbl">添加到「{addListLabel}」</span>
              <button
                class="x"
                title="关闭"
                onClick={() => {
                  setAddTarget(null);
                  setAddQuery('');
                }}
              >
                ×
              </button>
            </div>
            <input
              class="search"
              type="text"
              placeholder="搜索页面标签（中文或英文）…"
              value={addQuery}
              onInput={(e) => setAddQuery((e.target as HTMLInputElement).value)}
            />
            {allPageTags.length === 0 ? (
              <div class="hint">当前页面没有标签，可先点「拾取」再点网页上的标签。</div>
            ) : addOptions.length === 0 ? (
              <div class="hint">没有匹配的标签。</div>
            ) : (
              <div class="addchips">
                {addGroups.map((g) => {
                  // 一组动辄上百个（标签类实测 91 个），全铺开会把后面的画师/系列组挤到屏幕外，
                  // 所以每组默认只显示前 24 个，超出部分点「展开」再看。
                  const open = !!addOpen[g.kind];
                  const shown = open ? g.tags : g.tags.slice(0, 24);
                  return (
                    <div key={g.kind} class="taggroups">
                      <div class="taggroup-hd">
                        {TAG_KIND_LABEL[g.kind] ?? g.kind}
                        <em>{g.tags.length}</em>
                      </div>
                      <div class="chips">
                        {shown.map((t) => (
                          <button
                            key={`${t.kind}:${t.slug}`}
                            class="chip"
                            title={t.slug}
                            onClick={() => setTagIn(addTarget, t.slug, true)}
                          >
                            {t.label}
                          </button>
                        ))}
                        {g.tags.length > shown.length ? (
                          <button class="more" onClick={() => setAddOpen((prev) => ({ ...prev, [g.kind]: true }))}>
                            展开其余 {g.tags.length - shown.length} 个
                          </button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div class="row" style={{ paddingTop: '8px' }}>
              <button
                class={picking === addTarget ? 'btn' : 'mini'}
                onClick={() => {
                  togglePicking(addTarget);
                  setAddTarget(null);
                }}
              >
                {picking === addTarget ? '拾取已开启：去点网页标签' : '改为从网页上拾取'}
              </button>
            </div>
            <div class="hint hint-desc">点一下加入、再点移除；同一标签只存一栏。</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
