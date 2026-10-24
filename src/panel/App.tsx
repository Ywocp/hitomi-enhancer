import { useEffect, useRef, useState } from 'preact/hooks';
import { normalizeSettings } from '../shared/settings';
import { DEFAULT_SETTINGS } from '../shared/types';
import {
  ADBLOCK_SUBS_KEY,
  CHANNEL,
  DL_HISTORY_KEY,
  DL_JOB_PREFIX,
  EHTAG_KEY,
  GALLERY_TYPES,
  LANGUAGES,
  splitList,
  type DownloadJobRecord,
  type DownloadProgress,
  type EhtagCache,
  type GalleryData,
  type PageStats,
  type Settings,
} from '../shared/types';

type TabId = 'filter' | 'highlight' | 'enhance' | 'translate' | 'download' | 'config';

export interface AppProps {
  settings: Settings;
  stats: PageStats;
  gallery: GalleryData | null;
  progress: DownloadProgress | null;
  mode: 'embedded' | 'drawer';
  position?: { top: number; left: number };
  onPatch: (fn: (s: Settings) => Settings) => void;
  /** 整体替换配置（导入 / 恢复默认） */
  onReplace: (s: Settings) => void;
  onDownload: () => void;
  onCancel: () => void;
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

/**
 * 数字输入框：输入过程只写本地字符串 state，失焦 / 回车才提交。
 * 这样中间态（空串、`-`）不会立刻被 normalizeSettings 的 clamp 改写成 1，
 * 用户才能把 8 删空后逐位敲出 300。外部值变化（导入配置 / 恢复默认）在未聚焦时同步回来。
 */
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

export function App(props: AppProps) {
  const [tab, setTab] = useState<TabId>('filter');
  const [langQuery, setLangQuery] = useState('');
  const [showAllLang, setShowAllLang] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [cfgMsg, setCfgMsg] = useState('');
  const [dictBusy, setDictBusy] = useState(false);
  const [dictMsg, setDictMsg] = useState('');
  const [dictInfo, setDictInfo] = useState('读取中…');
  const [hist, setHist] = useState<DownloadJobRecord[]>([]);
  const [job, setJob] = useState<DownloadJobRecord | null>(null);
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

  // 进度变化时刷新任务历史（worker 每次落盘都会更新 dl:history）
  useEffect(() => {
    void (async () => {
      try {
        const keys = [DL_HISTORY_KEY];
        if (props.gallery) keys.push(`${DL_JOB_PREFIX}${props.gallery.galleryid}`);
        const cfg = await chrome.storage.local.get(keys);
        const list = cfg[DL_HISTORY_KEY] as DownloadJobRecord[] | undefined;
        setHist(Array.isArray(list) ? list : []);
        const cur = props.gallery
          ? (cfg[`${DL_JOB_PREFIX}${props.gallery.galleryid}`] as DownloadJobRecord | undefined)
          : undefined;
        setJob(cur ?? null);
      } catch {
        setHist([]);
        setJob(null);
      }
    })();
  }, [props.progress, props.gallery]);

  async function retryFailed(): Promise<void> {
    if (!props.gallery) return;
    setRetryMsg('');
    try {
      await chrome.runtime.sendMessage({
        type: `${CHANNEL}:retry-failed`,
        galleryid: props.gallery.galleryid,
      });
      setRetryMsg('已提交失败页重试，进度见上方。');
    } catch (e) {
      setRetryMsg(`重试失败：${e instanceof Error ? e.message : String(e)}`);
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
      settings: props.settings,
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
      const raw = JSON.parse(await file.text()) as { settings?: unknown };
      const next = normalizeSettings(raw.settings ?? raw);
      props.onReplace(next);
      setCfgMsg('配置已导入并生效。');
    } catch {
      setCfgMsg('导入失败：文件不是有效的配置 JSON。');
    }
  }

  const s = props.settings;
  const { stats, gallery, progress } = props;
  const pct = progress && progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  const patchFilter = (k: keyof Settings['filter'], v: unknown) =>
    props.onPatch((prev) => ({ ...prev, filter: { ...prev.filter, [k]: v } }));
  const patchEnhance = (k: keyof Settings['enhance'], v: boolean) =>
    props.onPatch((prev) => ({ ...prev, enhance: { ...prev.enhance, [k]: v } }));
  const patchReader = <K extends keyof Settings['reader']>(k: K, v: Settings['reader'][K]) =>
    props.onPatch((prev) => ({ ...prev, reader: { ...prev.reader, [k]: v } }));
  const patchAdblock = <K extends keyof Settings['adblock']>(k: K, v: Settings['adblock'][K]) =>
    props.onPatch((prev) => ({ ...prev, adblock: { ...prev.adblock, [k]: v } }));
  const patchHighlight = <K extends keyof Settings['highlight']>(k: K, v: Settings['highlight'][K]) =>
    props.onPatch((prev) => ({ ...prev, highlight: { ...prev.highlight, [k]: v } }));
  const toggleIn = (list: string[], key: string) =>
    list.includes(key) ? list.filter((x) => x !== key) : [...list, key];

  /** 标签选择器：清空当前正在拾取的那个列表（off 时清收藏，作为默认） */
  const picking = s.highlight.picking;
  const clearPickTarget: 'favorite' | 'disliked' = picking === 'disliked' ? 'disliked' : 'favorite';
  const clearPicked = () => {
    const n = s.highlight[clearPickTarget].length;
    const name = clearPickTarget === 'favorite' ? '收藏' : '屏蔽';
    if (n === 0) return;
    if (!confirm(`确定清空${name}标签吗？共 ${n} 个，清空后不可恢复。`)) return;
    patchHighlight(clearPickTarget, []);
  };

  const langQ = langQuery.trim().toLowerCase();
  const langs = LANGUAGES.filter(
    (l) => !langQ || l.label.toLowerCase().includes(langQ) || l.key.includes(langQ)
  );
  const visibleLangs = showAllLang || langQuery ? langs : langs.slice(0, 8);

  return (
    <div
      class={props.mode === 'embedded' ? 'panel embedded' : 'panel drawer'}
      style={props.mode === 'drawer' && props.position ? { top: `${props.position.top}px`, left: `${props.position.left}px` } : undefined}
    >
      <div class="hd">
        <h2>Hitomi 增强</h2>
        <div class="hd-right">
          <button
            class={s.enabled ? 'master on' : 'master off'}
            onClick={() => props.onPatch((prev) => ({ ...prev, enabled: !prev.enabled }))}
            title="也可以直接点工具栏上的扩展图标切换总开关"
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
          <div class="hint">0 表示不限。页数未知的作品不会被过滤，页数一到位就立即按区间裁剪。</div>

          <div class="sec">标签选择器<em>点网页标签即可加入</em></div>
          <div class="seg">
            <button class={picking === 'off' ? 'on' : ''} onClick={() => patchHighlight('picking', 'off')}>
              关闭
            </button>
            <button class={picking === 'favorite' ? 'on' : ''} onClick={() => patchHighlight('picking', 'favorite')}>
              高亮收藏
            </button>
            <button class={picking === 'disliked' ? 'on' : ''} onClick={() => patchHighlight('picking', 'disliked')}>
              高亮屏蔽
            </button>
          </div>
          <div class="hint">开启后，网页上的标签会变成可点状态：点一下即加入对应列表，再点一下移除。</div>
          <div class="row between">
            <span class="meta">
              收藏 {s.highlight.favorite.length} 个 / 屏蔽 {s.highlight.disliked.length} 个
            </span>
            <button
              class="mini danger"
              disabled={s.highlight[clearPickTarget].length === 0}
              onClick={clearPicked}
              title={
                clearPickTarget === 'favorite'
                  ? '清空收藏标签列表（需确认）'
                  : '清空屏蔽标签列表（需确认）'
              }
            >
              清空{clearPickTarget === 'favorite' ? '收藏' : '屏蔽'}
            </button>
          </div>

          <div class="sec">标签黑名单</div>
          <textarea
            placeholder="例：sole male, guro, 男性向"
            defaultValue={s.filter.blacklist.join(', ')}
            onInput={(e) => patchFilter('blacklist', splitList((e.target as HTMLTextAreaElement).value))}
          />
          <div class="hint">匹配标签 / 作者 / 系列 / 角色 / 类型 / 语言，支持裸名（apron）和全 slug（female:apron）。</div>

          <div class="row between">
            <span class="lbl">全部被过滤时自动下一页</span>
            <Toggle checked={s.filter.autoNext} onChange={(v) => patchFilter('autoNext', v)} />
          </div>
        </div>
      ) : null}

      {tab === 'highlight' ? (
        <div class="bd">
          <div class="sec">喜好标签<em>绿色高亮</em></div>
          <textarea
            placeholder="例：females only, stockings"
            defaultValue={s.highlight.favorite.join(', ')}
            onInput={(e) =>
              props.onPatch((prev) => ({ ...prev, highlight: { ...prev.highlight, favorite: splitList((e.target as HTMLTextAreaElement).value) } }))
            }
          />
          <div class="sec">厌恶标签<em>红色高亮</em></div>
          <textarea
            placeholder="例：guro, scat"
            defaultValue={s.highlight.disliked.join(', ')}
            onInput={(e) =>
              props.onPatch((prev) => ({ ...prev, highlight: { ...prev.highlight, disliked: splitList((e.target as HTMLTextAreaElement).value) } }))
            }
          />
          <div class="hint">
            支持 <code>a &amp; b</code>（同时满足）与 <code>a | b</code>（任一满足），例如 <code>stockings &amp; maid | kimono</code>。
          </div>
        </div>
      ) : null}

      {tab === 'enhance' ? (
        <div class="bd">
          <div class="row between">
            <span class="lbl">展开被省略的标签</span>
            <Toggle checked={s.enhance.expandTags} onChange={(v) => patchEnhance('expandTags', v)} />
          </div>
          <div class="hint">列表卡片默认只显示 10 个标签，开启后移除末尾省略号并全部展开。</div>

          <div class="row between">
            <span class="lbl">列表显示总页数</span>
            <Toggle checked={s.enhance.showPages} onChange={(v) => patchEnhance('showPages', v)} />
          </div>
          <div class="hint">按需请求作品元数据（懒加载，滚动到可见才取），每页最多额外 25 个请求。</div>

          <div class="row between">
            <span class="lbl">预览图新标签打开</span>
            <Toggle checked={s.enhance.previewNewTab} onChange={(v) => patchEnhance('previewNewTab', v)} />
          </div>

          <div class="row between">
            <span class="lbl">非搜索页显示选页器</span>
            <Toggle checked={s.enhance.pageJump} onChange={(v) => patchEnhance('pageJump', v)} />
          </div>
          <div class="hint">在分页条插入页码输入框，回车直达。</div>

          <div class="row between">
            <span class="lbl">无缝加载（滚到底部自动加载下一页）</span>
            <Toggle checked={s.enhance.seamless} onChange={(v) => patchEnhance('seamless', v)} />
          </div>
          <div class="hint">替代原来的滚轮快滑翻页；列表页滚到接近底部时自动抓取下一页并追加。</div>

          <div class="row between">
            <span class="lbl">接管在线阅读</span>
            <Toggle checked={s.enhance.readerOverlay} onChange={(v) => patchEnhance('readerOverlay', v)} />
          </div>
          <div class="hint">开启后用扩展的浮层阅读器替代站点原始阅读页，支持翻页 / 缩放 / 预加载。</div>

          <div class="sec">广告拦截<em>第三方整域</em></div>
          <div class="row between">
            <span class="lbl">屏蔽站点广告</span>
            <Toggle checked={s.adblock.enabled} onChange={(v) => patchAdblock('enabled', v)} />
          </div>
          <div class="hint">
            用 declarativeNetRequest 拦掉 hitomi.la 页面上所有第三方脚本 / 广告位，并清理已插入的占位节点。
            站内资源（hitomi.la 与图片 CDN）不受影响，切换后立即生效、无需刷新。
          </div>

          <div class="row between">
            <span class="lbl">叠加公用订阅清单</span>
            <Toggle checked={s.adblock.useSubscriptions} onChange={(v) => patchAdblock('useSubscriptions', v)} />
          </div>
          <div class="hint">
            复用 uBlock / AdBlock / AdGuard 那批公开订阅（EasyList、AdGuard Base、Peter Lowe），
            只取其中的域名规则——元素隐藏类规则 DNR 用不了。和上面的整域拦截叠加，能多拦站外跳转页与公共统计域。
          </div>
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
          <div class="hint">「整页」让一屏放得下完整一页（桌面端滑动阅读推荐）；「宽度」按栏宽铺满，长页需上下滚动。</div>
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
          <div class="hint">预加载前后各 N 页（1–50，默认 10）。数值越大越流畅、越费流量。</div>
          <div class="row between">
            <span class="lbl">键盘快捷键</span>
            <Toggle checked={s.reader.shortcuts} onChange={(v) => patchReader('shortcuts', v)} />
          </div>
          <div class="hint">← → 翻页，+ − 缩放，Esc 关闭，F 全屏。</div>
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
          <div class="hint">内置字典（Order by / Search / tags…），不走网络，即时生效。</div>

          <div class="row between">
            <span class="lbl">标签 / 画师 / 系列</span>
            <Toggle
              checked={s.translate.tags}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, tags: v } }))}
            />
          </div>
          <div class="hint">按需翻译并本地缓存，同一标签只请求一次；鼠标悬停显示原文。</div>

          <div class="row between">
            <span class="lbl">作品标题</span>
            <Toggle
              checked={s.translate.titles}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, titles: v } }))}
            />
          </div>
          <div class="hint">显示在原版标题下方；列表页最多处理当前页前 15 个卡片。</div>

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
          <div class="hint">
            自动 = Bing 优先，失败转 Google。Google 在部分网络下会要求人机验证（302），此时请用 Bing 或自备代理。
          </div>

          <div class="sec">离线词库<em>EhTagTranslation</em></div>
          <div class="row between">
            <span class="lbl">标签优先查本地词库</span>
            <Toggle
              checked={s.translate.offlineDict}
              onChange={(v) => props.onPatch((p) => ({ ...p, translate: { ...p.translate, offlineDict: v } }))}
            />
          </div>
          <div class="hint">
            命中本地词库的标签直接显示中文，零网络请求；未命中才走在线机翻。词库约 1.5 万条，
            首次需手动更新一次，之后随扩展缓存长期可用。
          </div>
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
        </div>
      ) : null}

      {tab === 'download' ? (
        <div class="bd">
          <div class="row between">
            <span class="lbl">当前作品</span>
            <span class="meta">{gallery ? `${gallery.fileCount} 页` : '非详情页'}</span>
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
          <div class="hint">
            开启后不在下载列表里出现散图：后台静默取完全部图片，打包成单个
            <code>作品名.zip</code> 落盘。超大图集内存占用约等于作品总体积。
          </div>
          <div class="hint">关闭时逐张落盘到 <code>下载/hitomi/&lt;作品名&gt;/001.webp</code>，重名覆盖。</div>

          <div class="row between">
            <span class="lbl">并发线程</span>
            <NumField
              value={s.download.concurrency}
              min={1}
              max={512}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, concurrency: v } }))}
            />
          </div>
          <div class="hint">
            1–512。慢启动从 4 爬坡，贴住服务端限流线跑满带宽；遇到 503 自动减半并指数退避，不会丢单。
          </div>

          <div class="row between">
            <span class="lbl">分卷体积（MB）</span>
            <NumField
              value={s.download.volumeMB}
              min={0}
              max={4096}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, volumeMB: v } }))}
            />
          </div>
          <div class="hint">
            0 = 不分卷。设为 100–2048 时按体积切成 <code>作品名.part1.zip</code>、<code>.part2.zip</code>…
            卷内不拆分单个文件，适合几百页的大图集。
          </div>

          <div class="row" style={{ paddingTop: '6px' }}>
            {progress?.active ? (
              <button class="btn danger" onClick={props.onCancel}>取消下载</button>
            ) : (
              <button class="btn" disabled={!gallery || gallery.fileCount === 0} onClick={props.onDownload}>
                开始下载
              </button>
            )}
          </div>

          {progress && (progress.active || progress.done + progress.failed > 0) ? (
            <>
              <div class="bar">
                <i style={{ width: `${pct}%` }} />
              </div>
              <div class="row between">
                <span class="meta">
                  {progress.phase === 'zipping'
                    ? '打包中…'
                    : `完成 ${progress.done} · 失败 ${progress.failed} · 共 ${progress.total}`}
                  {progress.cancelled ? ' · 已取消' : ''}
                </span>
                <span class="meta">{pct}%</span>
              </div>
              {progress.effectiveConcurrency ? (
                <div class="meta">当前并发 {progress.effectiveConcurrency}</div>
              ) : null}
              {progress.lastError ? <div class="hint err">{progress.lastError}</div> : null}
            </>
          ) : null}

          <div class="row between">
            <span class="lbl">断点续传</span>
            <Toggle
              checked={s.download.resume}
              onChange={(v) => props.onPatch((p) => ({ ...p, download: { ...p.download, resume: v } }))}
            />
          </div>
          <div class="hint">
            重跑同一作品时跳过上次已成功的页，只补失败的；配合失败重试可续传被打断的大图集。
          </div>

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
          <div class="hint">导出文件名带日期；导入会整体覆盖当前配置，旧版 0.1.x 配置也能迁移。</div>

          <div class="sec">维护</div>
          <button class="btn danger" onClick={() => props.onReplace(structuredClone(DEFAULT_SETTINGS))}>
            恢复默认设置
          </button>
          <div class="hint">只重置设置，不清空标签与标题的翻译缓存。</div>

          {cfgMsg ? <div class="hint">{cfgMsg}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
