import type { DownloadFile, DownloadJobRecord, DownloadProgress, Settings } from '../shared/types';
import { DEFAULT_SETTINGS, DL_HISTORY_KEY, DL_JOB_PREFIX } from '../shared/types';
import { clamp } from '../shared/settings';
import { buildZip, type ZipEntry } from '../shared/zip';
import { translateBatch, type TranslateProvider } from '../shared/translate';
import { clearImageCache, translateImageUrl } from './transimage';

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
/**
 * 同步重入闸门。running 要等 launch 的初始化跑完才会变真，而 startDownload / retryFailedPages
 * 在 `if (running) return` 之后还有 chrome.storage.local.get / readJob 的 await 窗口：
 * 站点 #dl-button 与面板「开始下载」几乎同时点两下时，两次都能穿过守卫 → 两个 launch 并发跑
 * 同一份 queue/entries/okNames → 同一批图下两遍、zip 里出现重名条目。
 * 所以 launching 必须**在任何 await 之前**同步置位，finally 清除。
 */
let launching = false;
/** pump 防重入：递归补位与 while 循环交叉时不再超额启动 */
let pumping = false;
/** 本轮已入队/已启动过的文件名（launch 每轮重置），pump 出队时用它保证每文件每轮只跑一次 */
let seenNames = new Set<string>();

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
/** 失败页重试要原始 URL，而面板只发 galleryid。worker iframe 是常驻的（不像 SW 会被回收），所以按 galleryid 缓存本次页面会话的清单就够 */
const fileCache = new Map<
  number,
  { title: string; files: DownloadFile[]; format: 'webp' | 'avif'; archive: 'none' | 'zip'; volumeMB: number; concurrency: number }
>();

/**
 * Blob → base64（不带 data: 前缀）。
 *
 * 为什么不用 FileReader：worker 是 iframe，FileReader 可用但 API 是回调式，
 * 在 node 侧也无法跑单测。这里用 arrayBuffer + 分块 String.fromCharCode，
 * 大图（1-2 MB）也不会撑爆调用栈 —— chunk 取 0x8000 是 V8 参数个数上限的安全区。
 */
async function blobToBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin);
}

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

// Blob 的 MIME 决定**最终落盘的扩展名**（Chromium 会按 MIME 覆盖 filename 里写的后缀）。
// 早先 `new Blob([data])` 不带 type，MIME 退化成 text/plain，于是 001.webp 被存成 001.txt，还会被 Edge 当成未知文本类型再问一次保存位置。
export function mimeFor(filename: string): string {
  const ext = /\.([a-z0-9]{2,5})$/i.exec(filename)?.[1]?.toLowerCase() ?? '';
  switch (ext) {
    case 'webp':
      return 'image/webp';
    case 'avif':
      return 'image/avif';
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'gif':
      return 'image/gif';
    case 'zip':
      return 'application/zip';
    default:
      return 'application/octet-stream';
  }
}

// 浏览器/系统层拒绝落盘：这类错误与页面无关，重试多少次都失败，而每重试一次就会再走一遍下载流程（开着「下载前询问保存位置」时表现为反复弹另存为）。
// 必须立刻停掉整个任务并给可操作提示，不能当成单页抖动去退避重试。
export function isFatalDownload(msg: string): boolean {
  return /FILE_FAILED|USER_CANCELED|FILE_ACCESS_DENIED|FILE_BLOCKED|FILE_NO_SPACE|FILE_VIRUS_INFECTED|保存对话框/i.test(
    msg
  );
}

/** 「用户主动取消」的专用错误。关键点：取消**不是失败**。 */
export class CancelError extends Error {
  constructor(message = '用户已取消下载') {
    super(message);
    this.name = 'HeCancelled';
  }
}

export function isCancelError(e: unknown): boolean {
  return e instanceof Error && e.name === 'HeCancelled';
}

const FATAL_DOWNLOAD_HINT =
  '下载被浏览器拒绝保存。若 Edge 设置了「下载前询问每个文件的保存位置」，请关闭它后重试（扩展无法替你点掉每个对话框）。';

/** 字节已下满却这么久没有任何推进 → 认定被保存对话框/安全扫描卡死 */
const STALL_LIMIT_MS = 12000;

/** 下载落盘看门狗的时间参数。自测要跑「卡死 12 秒」的场景不现实，所以把两个数值暴露出来供测试临时改小 */
export const __heDownloadTiming = { stallLimitMs: STALL_LIMIT_MS, pollMs: 700 };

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

/** zip 的落盘完成靠 onChanged 事件驱动收尾（promise 可能被安全扫描拖住）。提交后 4 秒拿不到 id 时，用 filenameRegex 轮询找回。 */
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
      // 不在卷间等待落盘：Edge 对 zip 的安全扫描会把 in_progress 挂几分钟，串行等待会让队列永远停在「打包中」。提交完即算交付。
      setTimeout(() => URL.revokeObjectURL(blobUrl), 120000);
    }

    lastError =
      groups.length > 1
        ? `已提交 ${submitted} 个分卷（共 ${groups.length} 卷，浏览器安全检查可能延迟落盘）`
        : '';
    if (submitted === 0) lastError = `压缩包未能交给浏览器保存。${FATAL_DOWNLOAD_HINT}`;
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

// 等待一次下载落盘。除了「complete / interrupted」，还必须处理第三种结局：**永远停在 in_progress**。
// 典型场景是浏览器弹出「另存为」对话框（用户开了「下载前询问每个文件的保存位置」）或 Edge 的安全扫描卡住——此时 bytesReceived 已经等于 totalBytes，
// 但 state 永不推进，onChanged 也不会再来。
async function waitComplete(id: number): Promise<void> {
  const [existing] = await chrome.downloads.search({ id });
  if (cancelled) throw new CancelError();
  if (existing?.state === 'complete') return;
  if (existing?.state === 'interrupted') throw new Error(existing.error ?? 'interrupted');

  return new Promise((resolve, reject) => {
    let settled = false;
    let stalledSince = 0;
    const finish = (fn: () => void): void => {
      if (settled) return;
      settled = true;
      chrome.downloads.onChanged.removeListener(listener);
      clearInterval(watchdog);
      fn();
    };
    const listener = (delta: chrome.downloads.DownloadDelta) => {
      if (delta.id !== id) return;
      const state = delta.state?.current;
      if (state === 'complete') finish(resolve);
      else if (state === 'interrupted') {
        // 取消时 downloads.cancel() 会让这里收到 USER_CANCELED；转成取消专用错误，否则 runWithRetry 会把它当成「浏览器拒绝保存」写进 lastError。
        if (cancelled) finish(() => reject(new CancelError()));
        else finish(() => reject(new Error(delta.error?.current ?? 'interrupted')));
      }
    };
    const watchdog = setInterval(() => {
      void (async () => {
        if (settled) return;
        // 用户点了取消：不等浏览器回调、也不等 12s 停滞看门狗，立刻收尾
        if (cancelled) {
          void chrome.downloads.cancel(id).catch(() => undefined);
          finish(() => reject(new CancelError()));
          return;
        }
        let item: chrome.downloads.DownloadItem | undefined;
        try {
          [item] = await chrome.downloads.search({ id });
        } catch {
          return;
        }
        if (!item || settled) return;
        if (item.state === 'complete') return finish(resolve);
        if (item.state === 'interrupted') {
          if (cancelled) return finish(() => reject(new CancelError()));
          return finish(() => reject(new Error(item?.error ?? 'interrupted')));
        }
        const total = Number(item.totalBytes) || 0;
        const got = Number(item.bytesReceived) || 0;
        if (total <= 0 || got < total) {
          stalledSince = 0;
          return;
        }
        if (stalledSince === 0) {
          stalledSince = Date.now();
          return;
        }
        if (Date.now() - stalledSince >= __heDownloadTiming.stallLimitMs) {
          finish(() => reject(new Error(`保存对话框未完成：文件已下载完毕但浏览器没有落盘（${item?.filename || '未知文件'}）`)));
        }
      })();
    }, __heDownloadTiming.pollMs);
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
        // MIME 必须跟着真实类型走，否则 Chromium 会把 .webp 存成 .txt
        const blobUrl = URL.createObjectURL(new Blob([data], { type: mimeFor(job.filename) }));
        try {
          const id = await submitDownload(blobUrl, `${archiveFolder}/${job.filename}`);
          // 散图模式下 downloads.download 正常应在毫秒级返回 id；当成成功会让记录虚报，必须报错。
          if (id == null) throw new Error('提交下载超时：浏览器未受理该文件');
          await waitComplete(id);
        } finally {
          URL.revokeObjectURL(blobUrl);
        }
      }
      return true;
    } catch (e) {
      // 用户主动取消不是失败：不写 lastError、不把这一页记进 failedNames，
      // 也不能让它落进下面的 isFatalDownload 分支（那里会提示「请关闭下载前询问」）。
      if (cancelled || isCancelError(e)) return false;
      const msg = e instanceof Error ? e.message : String(e);
      lastError = msg;
      if (isFatalDownload(msg)) {
        // 浏览器级拒绝（含开着「下载前询问保存位置」）：后面每一页都会同样失败，
        // 继续按页重试就是「一直弹另存为」的观感来源。立刻抽干队列并给出可操作提示。
        lastError = `${FATAL_DOWNLOAD_HINT}（浏览器返回：${msg}）`;
        for (const q of queue) if (!failedNames.includes(q.filename)) failedNames.push(q.filename);
        if (!failedNames.includes(job.filename)) failedNames.push(job.filename);
        queue = [];
        failed = failedNames.length;
        broadcast();
        return false;
      }
      if (isThrottle(msg)) effective = Math.max(1, Math.floor(effective / 2));
      if (job.attempts >= MAX_ATTEMPTS || cancelled) return false;
      await new Promise((r) => setTimeout(r, backoff(job.attempts)));
    }
  }
  return false;
}

// ---------- 任务记录 / 断点续传 / 失败页重试 ----------

/** 兜底 galleryid：content 目前没带 galleryid 时会走这里。用标题的 FNV-1a 保证同一作品每轮映射到同一个键，避免所有任务挤在 dl:job:0 上互相覆盖。 */
export function fallbackGalleryId(title: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < title.length; i++) {
    h ^= title.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h || 1;
}

/** 文件名按「原图序位」生成（001.webp），断点续传与失败页重试全靠它对上号，所以位宽/扩展名规则必须稳定，别按 DOM 顺序或下载完成顺序编号。 */
export function buildJobs(files: DownloadFile[]): Job[] {
  const usable = files.filter((f) => f.url);
  const width = String(usable.length).length < 3 ? 3 : String(usable.length).length;
  return usable.map((f, i) => ({
    url: f.url,
    filename: `${String(i + 1).padStart(width, '0')}.${/\.([a-z0-9]{2,5})(?:\?|#|$)/i.exec(f.url)?.[1] ?? 'webp'}`,
    attempts: 0,
  }));
}

// 同一轮里同一 filename 只保留第一次出现。
// 续传 skip 计算、pump 补位、以及启动竞态叠加都可能把同一个名字塞进队列两次，两遍就是同一张图下两次、zip 里两个同名条目（覆盖成一个，
// 包却少了一页）。
export function dedupeJobs(jobs: Job[]): Job[] {
  const seen = new Set<string>();
  const out: Job[] = [];
  for (const job of jobs) {
    if (seen.has(job.filename)) continue;
    seen.add(job.filename);
    out.push(job);
  }
  return out;
}

/** 出队并去重：返回下一个「本轮还没启动过」的任务；队列抽干或剩下的全是重复名时返回 null。 */
export function takeNextJob(q: Job[], seen: Set<string>): Job | null {
  while (q.length > 0) {
    const job = q.shift()!;
    if (seen.has(job.filename)) continue;
    seen.add(job.filename);
    return job;
  }
  return null;
}

export interface ResumeDecision {
  /** 可跳过、并计入 done 的页 */
  skip: string[];
  /** 本轮真正要下载的页 */
  run: string[];
  applied: boolean;
  reason: 'disabled' | 'no-record' | 'format-mismatch' | 'zip-needs-raw-bytes' | 'applied';
}

// 纯函数：算出哪些页可以凭历史记录跳过。
// zip 模式的取舍（重要）：打包需要**每一页的原始字节**，而 worker 只在内存 entries 里持有它们，落盘的只有最终 zip（分卷后连 zip 都不完整），
// 单页原始字节从来没落过盘。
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

// 把 `hitomi/作品名` 这样的相对目录拼成同时匹配两种分隔符的正则片段。
// 这里踩过一个坑：chrome.downloads 返回的 filename 在 Windows 上是**反斜杠** （`C:\Users\x\Downloads\hitomi\作品\001.webp`），
// 而 archiveFolder 用正斜杠。
export function folderPattern(folder: string): string {
  return folder.split('/').map(escapeRegExp).join('[\\\\/]');
}

// 散图落盘探测：一次 search 拿到该作品目录下所有下载项（不按页循环，600 页也只有一次 IPC）。
// 只认 state==='complete' 且文件仍在磁盘的条目：正在写的 .crdownload、被用户删掉的、以及因浏览器弹「另存为」而卡住的半成品都不能算「已落盘」。
export async function makeLandedProbe(folder: string): Promise<((name: string) => boolean) | undefined> {
  try {
    const items = await chrome.downloads.search({ filenameRegex: folderPattern(folder) });
    const base = new Set<string>();
    for (const it of items) {
      if (it.state !== 'complete') continue;
      if (it.exists === false) continue;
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

// 任务历史：**同一 galleryid 只留最后一条**——记录本身代表该作品最新状态，多留只会让面板出现同 id 的重复行，看不出时间线。
// 最新在前，长度 = historyLimit，0 则清空不记录。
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
  // 防重入：每个 onFulfilled 都会回来补位，而外层 while 可能还在跑；不加闸就可能在同一帧里启动两倍于 effective 的请求。
  if (pumping) return;
  pumping = true;
  try {
    while (!cancelled && active < effective) {
      const job = takeNextJob(queue, seenNames);
      if (job == null) break;
      active++;
      void runWithRetry(job, mode).then((ok) => {
        // 上一轮任务迟到的回调：active / queue 已经是新一轮的状态了，动它就是污染。
        // cancelled 也要挡：取消时 active 已被强制归零，这里再减就成了负数。
        if (token !== runToken || cancelled) return;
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
  } finally {
    pumping = false;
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
  // 慢启动：从 4 爬到用户上限。必须跟用户上限取小，否则用户把并发设成 1 时这里仍然 4 路齐发，
  // 既违背设置、也让「浏览器拒绝保存」这类错误在同一个 tick 里被撞出好几次。
  effective = Math.min(4, baseConcurrency);
  lastError = '';
  cancelled = false;
  entries = [];
  zipping = false;
  finalizing = false;
  jobFinished = false;

  const allJobs = dedupeJobs(buildJobs(opts.files));
  total = allJobs.length;

  let jobs = allJobs;
  const only = opts.onlyNames && opts.onlyNames.length > 0 ? new Set(opts.onlyNames) : null;

  if (only) {
    jobs = allJobs.filter((j) => only.has(j.filename));
    failedNames = failedNames.filter((n) => only.has(n));
    // zip 重试必须另存新名字：conflictAction 是 overwrite，同名会把上一轮的完整包覆盖成「只有失败页」的残包，等于二次损坏。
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
  // 本轮去重表：已成功的（含续传跳过）先占位，其余由 pump 逐个登记
  seenNames = new Set(okNames);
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

// 抢占启动权：**必须在任何 await 之前同步调用**。
// 返回 false 表示已有任务在跑，或另一个 start-download / retry-failed 正在启动途中（后者正是「点两下就下两遍」的来源，光看 running 挡不住）。
function acquireLaunch(): boolean {
  if (running || launching) return false;
  launching = true;
  return true;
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
  if (!acquireLaunch()) return;
  try {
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
  } finally {
    launching = false;
  }
}

/** 失败页重试：只重跑记录里的 failedNames。原始 URL 不在记录里（契约只存文件名），所以只能靠 fileCache */
async function retryFailedPages(
  galleryid: number
): Promise<{ ok: boolean; error?: string; retried?: number }> {
  if (!acquireLaunch()) return { ok: false, error: '已有下载任务在进行中，先等它结束或取消' };
  try {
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
  } finally {
    launching = false;
  }
}

function cancelDownload(): void {
  if (!running && !launching) return;
  cancelled = true;
  queue = [];
  // 取消必须立刻把 running / active 归零：progress() 的 active 直接读 running，
  // 不置 false 的话按钮永远停在「取消下载」、面板永远显示运行中，再点一次又走取消分支，
  // 用户看到的就是「取消下载失效」。active 归零后迟到的 .then 会被 token 守卫挡掉。
  running = false;
  active = 0;
  // 取消不是失败：上一轮可能残留的 lastError（例如某一页真的失败了）不该再挂在取消态上
  lastError = '';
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

    case `${CHANNEL}:translate-image`:
      // 回的是**服务端画好译文的整图**（JPEG），转成 base64 才能过扩展消息。
      // 不传 Blob / ObjectURL：content 与 worker 是两个 document，URL 不通用。
      void translateImageUrl(
        String(msg.url ?? ''),
        Number(msg.maxEdge) || 1568,
        String(msg.from ?? 'auto'),
        String(msg.to ?? 'zh-CHS')
      ).then(
        (blob) => blobToBase64(blob).then((data) => sendResponse({ ok: true, data })),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:translate-image-clear`:
      clearImageCache();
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
