import type { DownloadFile, DownloadJobRecord, DownloadProgress, Settings } from '../shared/types';
import { DEFAULT_SETTINGS, DL_HISTORY_KEY, DL_JOB_PREFIX } from '../shared/types';
import { clamp } from '../shared/settings';
import { buildZip, type ZipEntry } from '../shared/zip';
import { translateBatch, type TranslateProvider } from '../shared/translate';

const MAX_ATTEMPTS = 8;
const RETRY_DELAY = 1200;
const CHANNEL = 'hitomi-enhancer';
/** 进度落盘节流：600 页的图集逐页写 storage 太吵，500ms 一次足够面板刷新 */
const JOB_SAVE_INTERVAL = 500;
/** zip 模式下「只补失败页」必须换个名字，否则会覆盖掉上一次的完整包 */
const RETRY_FOLDER_SUFFIX = '.retry';

interface Job {
  url: string;
  filename: string;
  attempts: number;
}

let queue: Job[] = [];
let entries: ZipEntry[] = [];
let active = 0;
let done = 0;
let failed = 0;
let total = 0;
let running = false;
let cancelled = false;
let zipping = false;
let finalizing = false;
let archiveFolder = 'hitomi/untitled';
let volumeBytes = 0;
let baseConcurrency = 8;
let effective = 8;
let lastError = '';

// ---------- 任务记录（dl:job:<galleryid> / dl:history）与断点续传状态 ----------
let jobGalleryId = 0;
let jobTitle = '';
let jobFormat: 'webp' | 'avif' = 'webp';
let jobArchive: 'none' | 'zip' = 'none';
let jobStartedAt = 0;
/** 本轮任务是否已收尾（收尾幂等：取消、补位 drain、zip 打包完成都可能来撞同一轮） */
let jobFinished = true;
let historyLimit = DEFAULT_SETTINGS.download.historyLimit;
let okNames: string[] = [];
let failedNames: string[] = [];
let jobSaveTimer: ReturnType<typeof setTimeout> | null = null;
/** 每次 launch 自增；收尾时用它丢弃上一轮任务迟到的回调 */
let runToken = 0;
/**
 * 失败页重试要原始 URL，而面板只发 galleryid。
 * worker iframe 是常驻的（不像 SW 会被回收），所以按 galleryid 缓存本次页面会话的清单就够；
 * 跨会话（刷新页面后）重试拿不到 URL，会如实报错要求重下一次。
 */
const fileCache = new Map<
  number,
  { title: string; files: DownloadFile[]; format: 'webp' | 'avif'; archive: 'none' | 'zip'; volumeMB: number; concurrency: number }
>();

function sanitize(name: string): string {
  return (
    name
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/[\u0000-\u001f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 100) || 'untitled'
  );
}

function progress(): DownloadProgress {
  return {
    type: `${CHANNEL}:progress`,
    total,
    done,
    failed,
    active: running,
    cancelled: cancelled || undefined,
    effectiveConcurrency: effective,
    lastError: lastError || undefined,
    phase: zipping ? 'zipping' : undefined,
  };
}

function broadcast(): void {
  void chrome.storage.local.set({ downloadProgress: progress() });
  void chrome.action.setBadgeText({ text: running ? `${done}/${total}` : '' }).catch(() => undefined);
  void chrome.action.setBadgeBackgroundColor({ color: running ? '#2563eb' : '#1f883d' }).catch(() => undefined);
}

function isThrottle(msg: string): boolean {
  return /HTTP 5\d\d|timeout|Failed to fetch|network/i.test(msg);
}

/** 指数退避：1.2s → 2.4s → 4.8s → 9.6s → 19s → 30s 封顶 */
function backoff(attempts: number): number {
  return Math.min(30000, RETRY_DELAY * 2 ** (attempts - 1));
}

async function fetchToBuffer(url: string): Promise<Uint8Array<ArrayBuffer>> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  if (buf.byteLength === 0) throw new Error('empty body');
  return new Uint8Array(buf);
}

/** 只负责提交下载；Edge 对 zip 的安全扫描会让 promise 拖几分钟，必须限时 */
function submitDownload(blobUrl: string, filename: string): Promise<number | null> {
  return Promise.race([
    chrome.downloads.download({
      url: blobUrl,
      filename,
      conflictAction: 'overwrite',
      saveAs: false,
    }),
    new Promise<null>((r) => setTimeout(() => r(null), 4000)),
  ]);
}

/**
 * zip 的落盘完成靠 onChanged 事件驱动收尾（promise 可能被安全扫描拖住）。
 * 提交后 4 秒拿不到 id 时，用 filenameRegex 轮询找回。
 */
let pendingSaveId: number | null = null;

chrome.downloads.onChanged.addListener((delta) => {
  if (pendingSaveId == null || delta.id !== pendingSaveId) return;
  const state = delta.state?.current;
  if (state === 'complete' || state === 'interrupted') {
    if (state === 'interrupted') lastError = delta.error?.current ?? 'save interrupted';
    pendingSaveId = null;
    entries = [];
    zipping = false;
    running = false;
    broadcast();
  }
});

/** 按累计字节数把条目切成多卷；maxBytes<=0 表示不分卷 */
export function splitEntries(entries: ZipEntry[], maxBytes: number): ZipEntry[][] {
  if (maxBytes <= 0 || entries.length === 0) return [entries];
  const groups: ZipEntry[][] = [];
  let cur: ZipEntry[] = [];
  let size = 0;
  for (const e of entries) {
    if (cur.length > 0 && size + e.data.length > maxBytes) {
      groups.push(cur);
      cur = [];
      size = 0;
    }
    cur.push(e);
    size += e.data.length;
  }
  if (cur.length > 0) groups.push(cur);
  return groups;
}

// 供自动化测试直接调用，避免为了验证分卷真去下载几个 G
(window as unknown as { __heSplitEntries?: typeof splitEntries }).__heSplitEntries = splitEntries;
(window as unknown as { __hePlanResume?: typeof planResume }).__hePlanResume = planResume;
(window as unknown as { __heBuildJobs?: typeof buildJobs }).__heBuildJobs = buildJobs;

async function finalizeZip(): Promise<void> {
  if (cancelled) {
    running = false;
    broadcast();
    return;
  }
  zipping = true;
  broadcast();
  try {
    if (entries.length === 0) {
      // 全页失败时不要提交一个 0 字节的空 zip 去覆盖用户的旧包
      lastError = '没有取到任何页面，已跳过打包';
      return;
    }
    const groups = splitEntries(entries, volumeBytes);
    const urls: string[] = [];
    let submitted = 0;

    for (let i = 0; i < groups.length; i++) {
      const name = groups.length === 1 ? `${archiveFolder}.zip` : `${archiveFolder}.part${i + 1}.zip`;
      const blobUrl = URL.createObjectURL(buildZip(groups[i]));
      urls.push(blobUrl);
      const id = await submitDownload(blobUrl, name);
      if (id != null) submitted++;
      // 不在卷间等待落盘：Edge 对 zip 的安全扫描会把 in_progress 挂几分钟，
      // 串行等待会让队列永远停在「打包中」。提交完即算交付。
      setTimeout(() => URL.revokeObjectURL(blobUrl), 120000);
    }

    lastError =
      groups.length > 1
        ? `已提交 ${submitted} 个分卷（共 ${groups.length} 卷，浏览器安全检查可能延迟落盘）`
        : '';
    if (submitted === 0) lastError = 'None of the archives were accepted by the browser';
  } catch (e) {
    lastError = e instanceof Error ? e.message : String(e);
  } finally {
    if (pendingSaveId == null) {
      entries = [];
      zipping = false;
      running = false;
      broadcast();
    }
  }
}

async function waitComplete(id: number): Promise<void> {
  const [existing] = await chrome.downloads.search({ id });
  if (existing?.state === 'complete') return;
  if (existing?.state === 'interrupted') throw new Error(existing.error ?? 'interrupted');

  return new Promise((resolve, reject) => {
    const listener = (delta: chrome.downloads.DownloadDelta) => {
      if (delta.id !== id) return;
      const state = delta.state?.current;
      if (state === 'complete') {
        chrome.downloads.onChanged.removeListener(listener);
        resolve();
      } else if (state === 'interrupted') {
        chrome.downloads.onChanged.removeListener(listener);
        reject(new Error(delta.error?.current ?? 'interrupted'));
      }
    };
    chrome.downloads.onChanged.addListener(listener);
  });
}

async function runWithRetry(job: Job, mode: 'none' | 'zip'): Promise<boolean> {
  while (job.attempts < MAX_ATTEMPTS && !cancelled) {
    job.attempts++;
    try {
      const data = await fetchToBuffer(job.url);
      if (mode === 'zip') {
        entries.push({ name: job.filename, data });
      } else {
        const blobUrl = URL.createObjectURL(new Blob([data]));
        try {
          const id = await submitDownload(blobUrl, `${archiveFolder}/${job.filename}`);
          if (id != null) await waitComplete(id);
        } finally {
          URL.revokeObjectURL(blobUrl);
        }
      }
      return true;
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      lastError = msg;
      if (isThrottle(msg)) effective = Math.max(1, Math.floor(effective / 2));
      if (job.attempts >= MAX_ATTEMPTS || cancelled) return false;
      await new Promise((r) => setTimeout(r, backoff(job.attempts)));
    }
  }
  return false;
}

// ---------- 任务记录 / 断点续传 / 失败页重试 ----------

/**
 * 兜底 galleryid：content 目前没带 galleryid 时会走这里。
 * 用标题的 FNV-1a 保证同一作品每轮映射到同一个键，避免所有任务挤在 dl:job:0 上互相覆盖。
 */
export function fallbackGalleryId(title: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < title.length; i++) {
    h ^= title.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h || 1;
}

/**
 * 文件名按「原图序位」生成（001.webp），断点续传与失败页重试全靠它对上号，
 * 所以位宽/扩展名规则必须稳定，别按 DOM 顺序或下载完成顺序编号。
 */
export function buildJobs(files: DownloadFile[]): Job[] {
  const usable = files.filter((f) => f.url);
  const width = String(usable.length).length < 3 ? 3 : String(usable.length).length;
  return usable.map((f, i) => ({
    url: f.url,
    filename: `${String(i + 1).padStart(width, '0')}.${/\.([a-z0-9]{2,5})(?:\?|#|$)/i.exec(f.url)?.[1] ?? 'webp'}`,
    attempts: 0,
  }));
}

export interface ResumeDecision {
  /** 可跳过、并计入 done 的页 */
  skip: string[];
  /** 本轮真正要下载的页 */
  run: string[];
  applied: boolean;
  reason: 'disabled' | 'no-record' | 'format-mismatch' | 'zip-needs-raw-bytes' | 'applied';
}

/**
 * 纯函数：算出哪些页可以凭历史记录跳过。
 *
 * zip 模式的取舍（重要）：打包需要**每一页的原始字节**，而 worker 只在内存 entries 里持有它们，
 * 落盘的只有最终 zip（分卷后连 zip 都不完整），单页原始字节从来没落过盘。
 * 所以 zip 下「跳过几页、只重打剩下的」在物理上不成立——skip 掉的页没有字节可打包。
 * 除非调用方提供 landed 探测（将来做磁盘页缓存才谈得上），否则一律忽略续传、全量重跑：
 * 宁可多下一遍，也不能交出一个缺页的压缩包。
 */
export function planResume(
  jobs: { filename: string }[],
  record: Pick<DownloadJobRecord, 'format' | 'okNames'> | null | undefined,
  opts: {
    resume: boolean;
    archive: 'none' | 'zip';
    format: 'webp' | 'avif';
    /** 该页是否还有落盘文件（散图模式用）；返回 false 的页重下 */
    landed?: (name: string) => boolean;
  }
): ResumeDecision {
  const names = jobs.map((j) => j.filename);
  const no = (reason: ResumeDecision['reason']): ResumeDecision => ({ skip: [], run: names, applied: false, reason });
  if (!opts.resume) return no('disabled');
  if (!record || !Array.isArray(record.okNames) || record.okNames.length === 0) return no('no-record');
  if (record.format !== opts.format) return no('format-mismatch');
  if (opts.archive === 'zip') return no('zip-needs-raw-bytes');

  const ok = new Set(record.okNames);
  // 散图：okNames 只说明「历史上某次落盘成功过」，用户可能删了/挪了，所以还要探一遍文件在不在
  const skip = names.filter((n) => ok.has(n) && (opts.landed ? opts.landed(n) : true));
  if (skip.length === 0) return no('no-record');
  const skipSet = new Set(skip);
  return { skip, run: names.filter((n) => !skipSet.has(n)), applied: true, reason: 'applied' };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 散图落盘探测：一次 search 拿到该作品目录下所有下载项（不按页循环，600 页也只有一次 IPC）。
 * 探测失败就返回 undefined，调用方退回「信任记录」。
 */
async function makeLandedProbe(folder: string): Promise<((name: string) => boolean) | undefined> {
  try {
    const items = await chrome.downloads.search({ filenameRegex: escapeRegExp(`${folder}/`) });
    const base = new Set<string>();
    for (const it of items) {
      const fn = String(it.filename ?? '');
      const cut = Math.max(fn.lastIndexOf('/'), fn.lastIndexOf('\\'));
      if (cut >= 0) base.add(fn.slice(cut + 1));
    }
    return (name: string) => base.has(name);
  } catch {
    return undefined;
  }
}

async function readJob(galleryid: number): Promise<DownloadJobRecord | null> {
  try {
    const cfg = await chrome.storage.local.get(DL_JOB_PREFIX + galleryid);
    const rec = cfg[DL_JOB_PREFIX + galleryid];
    return rec && typeof rec === 'object' ? (rec as DownloadJobRecord) : null;
  } catch {
    return null;
  }
}

function jobSnapshot(status: DownloadJobRecord['status']): DownloadJobRecord {
  return {
    galleryid: jobGalleryId,
    title: jobTitle,
    format: jobFormat,
    archive: jobArchive,
    total,
    done,
    failed,
    status,
    startedAt: jobStartedAt,
    ...(status === 'running' ? {} : { finishedAt: Date.now() }),
    okNames: [...okNames],
    failedNames: [...failedNames],
  };
}

async function saveJob(status: DownloadJobRecord['status']): Promise<void> {
  if (!jobGalleryId) return;
  try {
    await chrome.storage.local.set({ [DL_JOB_PREFIX + jobGalleryId]: jobSnapshot(status) });
  } catch {
    /* 记录写失败不影响下载本体 */
  }
}

/** 进度推进的节流落盘（收尾时强制写一次，见 finishJob） */
function scheduleJobSave(): void {
  if (!jobGalleryId || jobFinished || jobSaveTimer != null) return;
  jobSaveTimer = setTimeout(() => {
    jobSaveTimer = null;
    if (!jobFinished) void saveJob('running');
  }, JOB_SAVE_INTERVAL);
}

/**
 * 任务历史：**同一 galleryid 只留最后一条**——记录本身代表该作品最新状态，
 * 多留只会让面板出现同 id 的重复行，看不出时间线。最新在前，长度 = historyLimit，0 则清空不记录。
 */
async function pushHistory(rec: DownloadJobRecord, token: number): Promise<void> {
  if (token !== runToken) return;
  try {
    if (historyLimit <= 0) {
      await chrome.storage.local.set({ [DL_HISTORY_KEY]: [] });
      return;
    }
    const cfg = await chrome.storage.local.get(DL_HISTORY_KEY);
    const raw = cfg[DL_HISTORY_KEY];
    const list = Array.isArray(raw) ? (raw as DownloadJobRecord[]) : [];
    const next = [rec, ...list.filter((i) => i && i.galleryid !== rec.galleryid)].slice(0, historyLimit);
    await chrome.storage.local.set({ [DL_HISTORY_KEY]: next });
  } catch {
    /* 历史写失败不影响下载本体 */
  }
}

function settleStatus(): 'done' | 'failed' | 'cancelled' {
  if (cancelled) return 'cancelled';
  return failedNames.length > 0 ? 'failed' : 'done';
}

async function finishJob(token: number, status: 'done' | 'failed' | 'cancelled'): Promise<void> {
  if (token !== runToken || jobFinished) return;
  jobFinished = true;
  if (jobSaveTimer != null) {
    clearTimeout(jobSaveTimer);
    jobSaveTimer = null;
  }
  const rec = jobSnapshot(status);
  await saveJob(status);
  await pushHistory(rec, token);
}

function pump(mode: 'none' | 'zip', token: number = runToken): void {
  while (!cancelled && active < effective && queue.length > 0) {
    const job = queue.shift()!;
    active++;
    void runWithRetry(job, mode).then((ok) => {
      active--;
      if (ok) {
        if (!okNames.includes(job.filename)) okNames.push(job.filename);
        if (failedNames.length > 0) failedNames = failedNames.filter((n) => n !== job.filename);
        // 爬坡：成功就试探更高并发，直到贴住限流线或用户上限
        if (effective < baseConcurrency) effective++;
      } else if (!failedNames.includes(job.filename)) {
        failedNames.push(job.filename);
      }
      done = okNames.length;
      failed = failedNames.length;
      broadcast();
      scheduleJobSave();
      // 补位调度（两种模式都需要），zip 模式额外在全部完成时打包
      pump(mode, token);
      if (mode === 'zip' && active === 0 && queue.length === 0 && !cancelled && !finalizing) {
        finalizing = true;
        void finalizeZip().finally(() => {
          finalizing = false;
          void finishJob(token, settleStatus());
        });
      }
    });
  }
  if (active === 0 && queue.length === 0 && mode === 'none' && running) {
    running = false;
    broadcast();
    void finishJob(token, settleStatus());
  }
}


interface LaunchOptions {
  galleryid: number;
  title: string;
  files: DownloadFile[];
  format: 'webp' | 'avif';
  archive: 'none' | 'zip';
  volumeMB: number;
  concurrency: number;
  /** 断点续传开关（仅全量启动时生效） */
  resume: boolean;
  /** 失败页重试：只跑这批文件名 */
  onlyNames?: string[];
  /** 继承历史成功页（续传/重试都要计入 done，并保留给下一轮） */
  baseOk: string[];
  baseFailed: string[];
  baseStartedAt?: number;
}

async function launch(opts: LaunchOptions): Promise<void> {
  if (running) return;
  const token = ++runToken;

  jobGalleryId = opts.galleryid;
  jobTitle = opts.title;
  jobFormat = opts.format;
  jobArchive = opts.archive;
  jobStartedAt = opts.baseStartedAt ?? Date.now();
  okNames = [...new Set(opts.baseOk)];
  failedNames = [...new Set(opts.baseFailed)];
  archiveFolder = `hitomi/${sanitize(opts.title)}`;
  volumeBytes = Math.max(0, Number(opts.volumeMB) || 0) * 1024 * 1024;
  baseConcurrency = clamp(Number(opts.concurrency) || 8, 1, 512);
  effective = 4; // 慢启动：从 4 爬坡到用户上限
  lastError = '';
  cancelled = false;
  entries = [];
  zipping = false;
  finalizing = false;
  jobFinished = false;

  const allJobs = buildJobs(opts.files);
  total = allJobs.length;

  let jobs = allJobs;
  const only = opts.onlyNames && opts.onlyNames.length > 0 ? new Set(opts.onlyNames) : null;

  if (only) {
    jobs = allJobs.filter((j) => only.has(j.filename));
    failedNames = failedNames.filter((n) => only.has(n));
    // zip 重试必须另存新名字：conflictAction 是 overwrite，同名会把上一轮的完整包
    // 覆盖成「只有失败页」的残包，等于二次损坏。
    if (opts.archive === 'zip') archiveFolder = `${archiveFolder}${RETRY_FOLDER_SUFFIX}`;
    if (jobs.length === 0) {
      jobFinished = true;
      return;
    }
  } else {
    const record = await readJob(opts.galleryid);
    const landed = opts.archive === 'none' && record ? await makeLandedProbe(archiveFolder) : undefined;
    const plan = planResume(jobs, record, {
      resume: opts.resume,
      archive: opts.archive,
      format: opts.format,
      landed,
    });
    if (plan.applied) {
      const skipSet = new Set(plan.skip);
      jobs = jobs.filter((j) => !skipSet.has(j.filename));
      okNames = [...new Set([...okNames, ...plan.skip])];
    }
  }

  done = okNames.length;
  failed = failedNames.length;
  queue = jobs;
  active = 0;
  running = queue.length > 0;
  broadcast();
  void saveJob('running');

  if (!running) {
    // 全部命中续传（或失败页清单和现有页对不上）：不跑网络也要落一条完成记录
    void finishJob(token, settleStatus());
    return;
  }
  pump(opts.archive, token);
}

async function startDownload(
  title: string,
  files: DownloadFile[],
  concurrency?: number,
  archive?: 'none' | 'zip',
  volumeMB?: number,
  galleryid?: number,
  format?: 'webp' | 'avif'
): Promise<void> {
  if (running) return;

  // 无论调用方给了几项，都要读一次 settings：resume / historyLimit 只有这里能拿到
  const cfg = (await chrome.storage.local.get('settings')) as { settings?: Settings };
  const s = cfg.settings?.download;
  const conc = clamp(Number(concurrency ?? s?.concurrency ?? DEFAULT_SETTINGS.download.concurrency) || 8, 1, 512);
  const arch = archive ?? s?.archive ?? DEFAULT_SETTINGS.download.archive;
  const vol = Math.max(0, Number(volumeMB ?? s?.volumeMB ?? DEFAULT_SETTINGS.download.volumeMB) || 0);
  const fmt = format ?? s?.format ?? DEFAULT_SETTINGS.download.format;
  const resume = s?.resume ?? DEFAULT_SETTINGS.download.resume;
  historyLimit = clamp(Number(s?.historyLimit ?? DEFAULT_SETTINGS.download.historyLimit) || 0, 0, 100);
  const gid = galleryid && galleryid > 0 ? galleryid : fallbackGalleryId(title);

  fileCache.set(gid, { title, files, format: fmt, archive: arch, volumeMB: vol, concurrency: conc });
  await launch({
    galleryid: gid,
    title,
    files,
    format: fmt,
    archive: arch,
    volumeMB: vol,
    concurrency: conc,
    resume,
    baseOk: [],
    baseFailed: [],
  });
}

/**
 * 失败页重试：只重跑记录里的 failedNames。
 * 原始 URL 不在记录里（契约只存文件名），所以只能靠 fileCache；拿不到就明确报错，
 * 而不是悄悄退化成「全量重下」——那会覆盖用户的续传进度。
 */
async function retryFailedPages(
  galleryid: number
): Promise<{ ok: boolean; error?: string; retried?: number }> {
  if (running) return { ok: false, error: '已有下载任务在进行中，先等它结束或取消' };
  if (!galleryid) return { ok: false, error: '缺少 galleryid' };
  const rec = await readJob(galleryid);
  if (!rec) return { ok: false, error: '没有这个作品的任务记录' };
  const names = Array.isArray(rec.failedNames) ? rec.failedNames.filter(Boolean) : [];
  if (names.length === 0) return { ok: false, error: '记录里没有失败页' };
  const cached = fileCache.get(galleryid);
  if (!cached) return { ok: false, error: '失败页的原始链接只在本次会话内保留，请重新发起一次下载' };

  const cfg = (await chrome.storage.local.get('settings')) as { settings?: Settings };
  historyLimit = clamp(Number(cfg.settings?.download?.historyLimit ?? DEFAULT_SETTINGS.download.historyLimit) || 0, 0, 100);

  await launch({
    galleryid,
    title: cached.title,
    files: cached.files,
    format: cached.format,
    archive: cached.archive,
    volumeMB: cached.volumeMB,
    concurrency: cached.concurrency,
    resume: false,
    onlyNames: names,
    baseOk: rec.okNames ?? [],
    baseFailed: [],
    baseStartedAt: rec.startedAt,
  });
  return { ok: true, retried: names.length };
}

function cancelDownload(): void {
  cancelled = true;
  queue = [];
  // 取消也要立刻落一条 cancelled 记录（in-flight 请求还可能回来，但用户已经不想等了）
  void finishJob(runToken, 'cancelled');
  void chrome.downloads
    .search({ state: 'in_progress' })
    .then((items) => items.forEach((i) => void chrome.downloads.cancel(i.id)))
    .catch(() => undefined);
  broadcast();
}

chrome.runtime.onMessage.addListener((msg: Record<string, unknown>, _sender, sendResponse) => {
  (window as unknown as { __heLastMsg?: string }).__heLastMsg = String(msg?.type ?? 'unknown');
  switch (msg?.type) {
    case `${CHANNEL}:start-download`:
      void startDownload(
        String(msg.title ?? 'untitled'),
        (msg.files as DownloadFile[]) ?? [],
        msg.concurrency as number | undefined,
        msg.archive as 'none' | 'zip' | undefined,
        msg.volumeMB as number | undefined,
        Number(msg.galleryid) > 0 ? Number(msg.galleryid) : undefined,
        (msg.format as 'webp' | 'avif' | undefined) ?? undefined
      ).catch((e: unknown) => {
        running = false;
        lastError = e instanceof Error ? e.message : String(e);
        broadcast();
      });
      sendResponse({ accepted: true });
      return false;

    case `${CHANNEL}:retry-failed`:
      void retryFailedPages(Number(msg.galleryid) || 0).then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:cancel-download`:
      cancelDownload();
      sendResponse({ ok: true });
      return false;

    case `${CHANNEL}:translate`:
      void translateBatch(
        (msg.texts as string[]) ?? [],
        String(msg.to ?? 'zh-Hans'),
        (msg.provider as TranslateProvider) ?? 'auto'
      ).then(
        (map) => sendResponse({ ok: true, map }),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    default:
      return false;
  }
});
