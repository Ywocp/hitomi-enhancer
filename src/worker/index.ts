import type { DownloadFile, DownloadJobRecord, DownloadProgress, Settings } from '../shared/types';
import { DEFAULT_SETTINGS, DL_DEBUG_KEY, DL_HISTORY_KEY, DL_JOB_PREFIX } from '../shared/types';
import { clamp } from '../shared/settings';
import { buildZip, type ZipEntry } from '../shared/zip';
import { translateBatch, type TranslateProvider } from '../shared/translate';
import { clearImageCache, translateImageUrl } from './transimage';
import { downloadFolder, exactDownloadPath, galleryZipStem, imageExtension } from '../shared/download-path';

const workerId = location.hash.slice(1);
let releaseGlobalLock: (() => void) | undefined;
let inFlightJobs = 0;
let finishPending = false;
let archiveSaveFailed = false;

function releaseIfIdle(): void {
  if (!running && !launching && !finalizing && !finishPending && inFlightJobs === 0) {
    releaseGlobalLock?.();
  }
}

/** Hold one extension-wide lock until the owning iframe has drained its task. */
function withDownloadLock<T>(busy: T, run: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    void navigator.locks.request('hitomi-download-task', { ifAvailable: true }, async (lock) => {
      if (!lock) return resolve(busy);
      const drained = new Promise<void>((release) => { releaseGlobalLock = release; });
      try {
        resolve(await run());
      } catch (e) {
        reject(e);
      } finally {
        releaseIfIdle();
        await drained;
        releaseGlobalLock = undefined;
      }
    }).catch(reject);
  });
}

const MAX_ATTEMPTS = 8;
const RETRY_DELAY = 1200;
const CHANNEL = 'hitomi-enhancer';
const DEBUG_EVENT_LIMIT = 400;
const PROGRESS_WRITE_MS = 120;
const THROTTLE_COOLDOWN_MS = 2500;
let debugEvents: Array<Record<string, unknown>> = [];
let debugDirty = false;
let debugTimer: ReturnType<typeof setTimeout> | null = null;
let progressTimer: ReturnType<typeof setTimeout> | null = null;
let progressWriteChain: Promise<void> = Promise.resolve();
let throttleWindowAt = 0;
let successesSinceIncrease = 0;
let taskSequence = 0;
let currentTaskId = 0;
let taskStartedAt = 0;
/** 长任务记录快照会复制整份 okNames；降低频率，面板独立使用高频轻量 downloadProgress。 */
const JOB_SAVE_INTERVAL = 1500;
/** zip 模式下「只补失败页」必须换个名字，否则会覆盖掉上一次的完整包 */
const RETRY_FOLDER_SUFFIX = '.retry';

interface Job {
  url: string;
  filename: string;
  attempts: number;
}

let queue: Job[] = [];
let entries: ZipEntry[] = [];
const zipEntryNames = new Set<string>();
const activeDownloadIds = new Set<number>();
let bytesFetched = 0;
const FETCH_TIMEOUT_MS = 45000;
const activeFetchControllers = new Set<AbortController>();
let successfulFetches = 0;
let attemptsTotal = 0;
let active = 0;
let done = 0;
let failed = 0;
let total = 0;
let running = false;
let cancelled = false;
let zipping = false;
let awaitingSave = false;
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
  { title: string; files: DownloadFile[]; format: 'webp' | 'avif'; archive: 'none' | 'zip'; volumeMB: number; concurrency: number; zipBase?: string }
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


function progress(): DownloadProgress {
  return {
    type: `${CHANNEL}:progress`,
    galleryid: jobGalleryId,
    total,
    done,
    failed,
    settled: Math.min(total, done + failed),
    active: running,
    cancelled: cancelled || undefined,
    effectiveConcurrency: effective,
    lastError: lastError || undefined,
    phase: running ? (awaitingSave ? 'awaiting-save' : zipping ? 'zipping' : undefined) : undefined,
    archiveSaveFailed: (!cancelled && archiveSaveFailed) || undefined,
    bytesFetched,
    attemptsTotal,
    startedAt: taskStartedAt,
  };
}

function queueStorageWrite(value: Record<string, unknown>): Promise<void> {
  progressWriteChain = progressWriteChain
    .then(() => chrome.storage.local.set(value))
    .then(() => undefined, () => undefined);
  return progressWriteChain;
}

function recordDebug(event: string, details: Record<string, unknown> = {}): void {
  debugEvents.push({
    at: Date.now(),
    taskId: currentTaskId,
    event,
    active,
    queued: queue.length,
    total,
    done,
    failed,
    effectiveConcurrency: effective,
    bytesFetched,
    attemptsTotal,
    ...details,
  });
  if (debugEvents.length > DEBUG_EVENT_LIMIT) debugEvents.splice(0, debugEvents.length - DEBUG_EVENT_LIMIT);
  debugDirty = true;
  if (debugTimer != null) return;
  debugTimer = setTimeout(() => {
    debugTimer = null;
    void flushDebugLog();
  }, 1000);
}

async function flushDebugLog(): Promise<void> {
  if (debugTimer != null) {
    clearTimeout(debugTimer);
    debugTimer = null;
  }
  if (debugDirty) {
    debugDirty = false;
    queueStorageWrite({
      [DL_DEBUG_KEY]: {
        version: 1,
        taskId: currentTaskId,
        galleryid: jobGalleryId,
        title: jobTitle,
        updatedAt: Date.now(),
        events: [...debugEvents],
      },
    });
  }
  await progressWriteChain;
}

/** 合并突发进度并串行写 storage，防止并发完成回调以乱序快照覆盖较新的进度。 */
function broadcast(): void {
  if (progressTimer != null) return;
  progressTimer = setTimeout(flushBroadcast, PROGRESS_WRITE_MS);
}

function flushBroadcast(): void {
  if (progressTimer != null) {
    clearTimeout(progressTimer);
    progressTimer = null;
  }
  queueStorageWrite({ downloadProgress: progress() });
  void chrome.action.setBadgeText({ text: running ? `${done}/${total}` : '' }).catch(() => undefined);
  void chrome.action.setBadgeBackgroundColor({ color: running ? '#2563eb' : '#1f883d' }).catch(() => undefined);
}

function isThrottle(msg: string): boolean {
  return /HTTP (429|5\d\d)|timeout|Failed to fetch|network/i.test(msg);
}

/** 指数退避加入随机抖动，分散大量并发请求在 503 后的重试波峰。 */
function backoff(attempts: number): number {
  const base = Math.min(30000, RETRY_DELAY * 2 ** (attempts - 1));
  return Math.round(base * (0.8 + Math.random() * 0.4));
}
async function fetchToBuffer(url: string, signal?: AbortSignal): Promise<Uint8Array<ArrayBuffer>> {
  const controller = new AbortController();
  const onAbort = () => controller.abort(signal?.reason);
  if (signal?.aborted) onAbort();
  else signal?.addEventListener('abort', onAbort, { once: true });
  const timer = setTimeout(() => controller.abort(new Error('fetch timeout')), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = await res.arrayBuffer();
    if (buf.byteLength === 0) throw new Error('empty body');
    return new Uint8Array(buf);
  } catch (e) {
    if (controller.signal.aborted && !signal?.aborted) throw new Error('network timeout');
    throw e;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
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
const ZIP_SAVE_TIMEOUT_MS = 90_000;

/** Extension downloads use one explicit relative name and a consistent overwrite policy. */
async function submitDownload(blobUrl: string, filename: string): Promise<number> {
  recordDebug('download_submit', { filename });
  const id = await chrome.downloads.download({ url: blobUrl, filename, conflictAction: 'overwrite', saveAs: false });
  recordDebug('download_accepted', { filename, downloadId: id });
  return id;
}
/** Set the title on the DOM download itself, as the original userscript does. */
async function saveArchive(blobUrl: string, filename: string): Promise<void> {
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename.split('/').pop()!;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let onCreated: ((item: chrome.downloads.DownloadItem) => void) | undefined;
  let id: number | undefined;
  const onName = (item: chrome.downloads.DownloadItem, suggest: (value?: chrome.downloads.DownloadFilenameSuggestion) => void) => {
    if (item.url === blobUrl) suggest({ filename, conflictAction: 'overwrite' });
    else suggest();
  };
  chrome.downloads.onDeterminingFilename.addListener(onName);
  try {
    id = await new Promise<number>((resolve, reject) => {
      onCreated = (item) => {
        if (item.url === blobUrl) resolve(item.id);
      };
      chrome.downloads.onCreated.addListener(onCreated);
      timer = setTimeout(() => {
        reject(new Error('浏览器未确认 ZIP 下载。请检查下载面板；扩展没有再次提交。'));
      }, 30000);
      recordDebug('download_submit', { filename, method: 'anchor' });
      document.body.appendChild(anchor);
      awaitingSave = true;
      flushBroadcast();
      anchor.click();
    });
    recordDebug('download_accepted', { filename, downloadId: id, method: 'anchor' });
    activeDownloadIds.add(id);
    if (cancelled) await chrome.downloads.cancel(id).catch(() => undefined);
    await waitComplete(id, ZIP_SAVE_TIMEOUT_MS);
    await logSavedFile(id, filename);
  } finally {
    anchor.remove();
    clearTimeout(timer);
    if (onCreated) chrome.downloads.onCreated.removeListener(onCreated);
    chrome.downloads.onDeterminingFilename.removeListener(onName);
    if (id !== undefined) activeDownloadIds.delete(id);
  }
}
async function logSavedFile(id: number, requested: string): Promise<void> {
  const [item] = await chrome.downloads.search({ id }).catch(() => []);
  if (!item) {
    recordDebug('download_filename_unavailable', { requested, downloadId: id });
    return;
  }
  const matches = exactDownloadPath(item.filename, requested);
  recordDebug('download_saved', {
    requested, downloadId: id, matches, actualName: item.filename.replaceAll('\\', '/').split('/').pop(),
    state: item.state, byThisExtension: item.byExtensionId === chrome.runtime.id,
  });
  if (!matches) lastError = '浏览器保存的文件名或目录与扩展请求不同，请导出下载诊断日志。';
}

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
    const orderedEntries = [...entries].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    const groups = splitEntries(orderedEntries, volumeBytes);
    recordDebug('archive_plan', { volumes: groups.length, entries: orderedEntries.length, partial: failedNames.length > 0 });
    lastError = '';
    const base = archiveFolder.endsWith(RETRY_FOLDER_SUFFIX)
      ? archiveFolder + '-' + fallbackGalleryId(orderedEntries.map((entry) => entry.name).join(','))
      : archiveFolder + (failedNames.length > 0 ? '.partial' : '');
    for (let i = 0; i < groups.length; i++) {
      if (cancelled) throw new CancelError();
      const name = groups.length === 1 ? `${base}.zip` : `${base}.part${i + 1}.zip`;
      const pending = await chrome.downloads.search({ state: 'in_progress', filenameRegex: folderPattern(name) });
      if (cancelled) throw new CancelError();
      if (pending.some((item) => item.byExtensionId === chrome.runtime.id && exactDownloadPath(item.filename, name))) {
        throw new Error('浏览器仍有同名压缩包等待保存，请先完成或取消该下载。');
      }
      awaitingSave = false;
      broadcast();
      const blobUrl = URL.createObjectURL(buildZip(groups[i]));
      try {
        await saveArchive(blobUrl, name);
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
    }

  } catch (e) {
    if (!isCancelError(e)) {
      archiveSaveFailed = true;
      lastError = e instanceof Error ? e.message : String(e);
      recordDebug('archive_save_failed');
    }
  } finally {
    entries = [];
    zipping = false;
    awaitingSave = false;
    broadcast();
  }
}

// 等待一次下载落盘。除了「complete / interrupted」，还必须处理第三种结局：**永远停在 in_progress**。
// 典型场景是浏览器弹出「另存为」对话框（用户开了「下载前询问每个文件的保存位置」）或 Edge 的安全扫描卡住——此时 bytesReceived 已经等于 totalBytes，
// 但 state 永不推进，onChanged 也不会再来。
async function waitComplete(id: number, timeoutMs?: number): Promise<void> {
  if (cancelled) throw new CancelError();
  return new Promise((resolve, reject) => {
    let settled = false;
    let stalledSince = 0;
    const finish = (fn: () => void): void => {
      if (settled) return;
      settled = true;
      chrome.downloads.onChanged.removeListener(listener);
      clearInterval(watchdog);
      clearTimeout(deadline);
      fn();
    };
    const listener = (delta: chrome.downloads.DownloadDelta) => {
      if (delta.id !== id) return;
      const state = delta.state?.current;
      if (state === 'complete') {
        if (lastError === '等待浏览器确认下载保存') lastError = '';
        finish(resolve);
      }
      else if (state === 'interrupted') {
        // 取消时 downloads.cancel() 会让这里收到 USER_CANCELED；转成取消专用错误，否则 runWithRetry 会把它当成「浏览器拒绝保存」写进 lastError。
        if (cancelled) finish(() => reject(new CancelError()));
        else finish(() => reject(new Error(delta.error?.current ?? 'interrupted')));
      }
    };
    const check = async () => {
      if (settled) return;
      // 用户点了取消：不等浏览器回调、也不等 12s 停滞看门狗，立刻收尾
      if (cancelled) {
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
        if (lastError !== '等待浏览器确认下载保存') {
          lastError = '等待浏览器确认下载保存';
          broadcast();
        }
        stalledSince = Date.now();
      }
    };
    const watchdog = setInterval(() => void check(), __heDownloadTiming.pollMs);
    const deadline = timeoutMs === undefined ? undefined : setTimeout(() => {
      recordDebug('download_save_timeout', { downloadId: id, timeoutMs });
      void chrome.downloads.cancel(id).catch(() => undefined);
      finish(() => reject(new Error('浏览器在 90 秒内未完成 ZIP 保存，任务已结束，未自动重试。请检查浏览器下载面板。')));
    }, timeoutMs);
    chrome.downloads.onChanged.addListener(listener);
    void check();
  });
}

async function runWithRetry(job: Job, mode: 'none' | 'zip'): Promise<boolean> {
  while (job.attempts < MAX_ATTEMPTS && !cancelled) {
    job.attempts++;
    attemptsTotal++;
    let saving = false;
    const controller = new AbortController();
    activeFetchControllers.add(controller);
    const attemptStartedAt = Date.now();
    try {
      const data = await fetchToBuffer(job.url, controller.signal);
      if (cancelled) throw new CancelError();
      const durationMs = Date.now() - attemptStartedAt;
      bytesFetched += data.byteLength;
      successfulFetches++;
      if (successfulFetches % 25 === 0) {
        recordDebug('fetch_sample', { sampleCount: 25, lastPageBytes: data.byteLength, lastPageDurationMs: durationMs });
      }
      if (mode === 'zip') {
        if (!zipEntryNames.has(job.filename)) {
          zipEntryNames.add(job.filename);
          entries.push({ name: job.filename, data });
        }
      } else {
        // MIME 必须跟着真实类型走，否则 Chromium 会把 .webp 存成 .txt
        const blobUrl = URL.createObjectURL(new Blob([data], { type: mimeFor(job.filename) }));
        try {
          saving = true;
          const filename = `${archiveFolder}/${job.filename}`;
          const id = await submitDownload(blobUrl, filename);
          if (cancelled) await chrome.downloads.cancel(id).catch(() => undefined);
          activeDownloadIds.add(id);
          try {
            await waitComplete(id);
            await logSavedFile(id, filename);
          } finally {
            activeDownloadIds.delete(id);
          }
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
      recordDebug('attempt_failed', { filename: job.filename, attempt: job.attempts, error: msg, durationMs: Date.now() - attemptStartedAt });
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
      // Do not assume a browser save error means it is safe to submit another download.
      if (saving || /^HTTP (400|401|403|404|410)$/.test(msg)) return false;
      if (isThrottle(msg)) {
        const now = Date.now();
        if (now - throttleWindowAt >= THROTTLE_COOLDOWN_MS) {
          const previous = effective;
          throttleWindowAt = now;
          successesSinceIncrease = 0;
          effective = Math.max(1, Math.floor(effective * 0.7));
          recordDebug('throttle', { filename: job.filename, attempt: job.attempts, error: msg, previousConcurrency: previous });
        }
      }
      const delay = backoff(job.attempts);
      recordDebug('retry_scheduled', { filename: job.filename, attempt: job.attempts, error: msg, delayMs: delay });
      if (job.attempts >= MAX_ATTEMPTS || cancelled) return false;
      await new Promise((r) => setTimeout(r, delay));
    }
    finally {
      activeFetchControllers.delete(controller);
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
export function buildJobs(files: DownloadFile[], format: 'webp' | 'avif' = 'webp'): Job[] {
  const urls = new Set<string>();
  const jobs: Job[] = [];
  for (const file of files) {
    try {
      const url = new URL(file.url.trim());
      if (url.protocol !== 'https:' && url.protocol !== 'http:') continue;
      url.hash = '';
      if (urls.has(url.href)) continue;
      urls.add(url.href);
    } catch { /* Missing or malformed source URL. */ }
  }
  const width = Math.max(3, String(urls.size).length);
  for (const url of urls) {
    const ext = imageExtension(new URL(url), format);
    jobs.push({ url, filename: `${String(jobs.length + 1).padStart(width, '0')}.${ext}`, attempts: 0 });
  }
  return jobs;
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
      if (it.state !== 'complete' || it.exists !== true) continue;
      if (it.byExtensionId && it.byExtensionId !== chrome.runtime.id) continue;
      const fn = String(it.filename ?? '').replaceAll('\\', '/');
      const name = fn.split('/').pop() ?? '';
      if (name && exactDownloadPath(fn, folder + '/' + name)) base.add(name);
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
    await queueStorageWrite({ [DL_JOB_PREFIX + jobGalleryId]: jobSnapshot(status) });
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
  return failedNames.length > 0 || archiveSaveFailed ? 'failed' : 'done';
}

async function finishJob(token: number, status: 'done' | 'failed' | 'cancelled'): Promise<void> {
  if (token !== runToken || jobFinished) return;
  recordDebug('task_finished', { status, durationMs: taskStartedAt ? Date.now() - taskStartedAt : 0 });
  flushBroadcast();
  jobFinished = true;
  if (jobSaveTimer != null) {
    clearTimeout(jobSaveTimer);
    jobSaveTimer = null;
  }
  finishPending = true;
  try {
    const rec = jobSnapshot(status);
    await saveJob(status);
    await pushHistory(rec, token);
  } finally {
    finishPending = false;
    releaseIfIdle();
  }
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
      inFlightJobs++;
      void runWithRetry(job, mode).then((ok) => {
        // 上一轮任务迟到的回调：active / queue 已经是新一轮的状态了，动它就是污染。
        // cancelled 也要挡：取消时 active 已被强制归零，这里再减就成了负数。
        if (token !== runToken || cancelled) return;
        active--;
        if (ok) {
          if (!okNames.includes(job.filename)) okNames.push(job.filename);
          if (failedNames.length > 0) failedNames = failedNames.filter((n) => n !== job.filename);
          successesSinceIncrease++;
          if (successesSinceIncrease >= 4 && effective < baseConcurrency) {
            const previous = effective;
            effective++;
            successesSinceIncrease = 0;
            recordDebug('concurrency_increase', { previousConcurrency: previous });
          }
        } else if (!failedNames.includes(job.filename)) {
          failedNames.push(job.filename);
        }
        done = okNames.length;
        failed = failedNames.length;
        if ((done + failed) > 0 && (done + failed) % 25 === 0) {
          recordDebug('progress_checkpoint', { settled: Math.min(total, done + failed), bytesFetched });
        }
        broadcast();
        scheduleJobSave();
        // 补位调度（两种模式都需要），zip 模式额外在全部完成时打包
        pump(mode, token);
        if (mode === 'zip' && active === 0 && queue.length === 0 && !cancelled && !finalizing) {
          finalizing = true;
          void finalizeZip().finally(() => {
            finalizing = false;
            running = false;
            activeDownloadIds.clear();
            broadcast();
            void finishJob(token, settleStatus());
            releaseIfIdle();
          });
        }
      }).finally(() => {
        inFlightJobs--;
        releaseIfIdle();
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
  zipBase?: string;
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
  taskStartedAt = Date.now();
  currentTaskId = ++taskSequence;
  debugEvents = [];
  bytesFetched = 0;
  attemptsTotal = 0;
  successfulFetches = 0;
  done = 0;
  failed = 0;
  total = 0;
  successesSinceIncrease = 0;
  throttleWindowAt = 0;
  okNames = [...new Set(opts.baseOk)];
  failedNames = [...new Set(opts.baseFailed)];
  archiveFolder = opts.zipBase ?? downloadFolder(opts.title, opts.galleryid);
  archiveSaveFailed = false;
  zipEntryNames.clear();
  volumeBytes = Math.max(0, Number(opts.volumeMB) || 0) * 1024 * 1024;
  baseConcurrency = clamp(Number(opts.concurrency) || 8, 1, 512);
  // 64 线程以前被这里硬性压成 4，导致用户设置几乎不起作用。直接使用设置值，
  // 发生服务端限速时 runWithRetry 会动态减半，成功后再逐步恢复。
  effective = baseConcurrency;
  lastError = '';
  recordDebug('task_started', { requestedConcurrency: opts.concurrency, archive: opts.archive, format: opts.format, fileCount: opts.files.length });
  cancelled = false;
  entries = [];
  zipping = false;
  finalizing = false;
  jobFinished = false;

  const allJobs = dedupeJobs(buildJobs(opts.files, opts.format));
  total = allJobs.length;
  recordDebug('queue_ready', { uniquePages: total, firstBatchConcurrency: Math.min(total, effective) });

  let jobs = allJobs;
  const only = opts.onlyNames && opts.onlyNames.length > 0 ? new Set(opts.onlyNames) : null;
  const available = new Set(allJobs.map((job) => job.filename));
  okNames = okNames.filter((name) => available.has(name) && !only?.has(name));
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
      landed: landed ?? (() => false),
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
  if (cancelled) return;
  active = 0;
  // 本轮去重表：已成功的（含续传跳过）先占位，其余由 pump 逐个登记
  seenNames = new Set(okNames);
  running = queue.length > 0;
  broadcast();
  recordDebug('worker_pool_started', { plannedPages: queue.length, resumeSkipped: okNames.length });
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
  if (running || launching || finalizing || finishPending || inFlightJobs > 0 || activeDownloadIds.size > 0) return false;
  cancelled = false;
  launching = true;
  return true;
}

// Web Locks already serialize download launches across tabs. Persist ownership so a different
// gallery with the same visible filename gets its own directory, not an overwrite.
type ZipNaming = { author: string; language: string; pageCount?: number; multipleAuthors: boolean };

async function reserveZipBase(gid: number, title: string, naming: ZipNaming): Promise<string> {
  const stem = galleryZipStem(naming.author, title, naming.language, naming.pageCount, naming.multipleAuthors);
  const key = 'dl:zip-owner:' + stem.toLowerCase().normalize('NFC');
  try {
    const stored = await chrome.storage.local.get(key);
    const owner = stored[key];
    if (owner === gid) return 'hitomi/' + stem;
    if (owner === undefined) {
      await chrome.storage.local.set({ [key]: gid });
      return 'hitomi/' + stem;
    }
  } catch {
    // Without ownership metadata, isolate by ID instead of risking an overwrite.
  }
  return 'hitomi/' + gid + '/' + stem;
}

async function startDownload(
  title: string,
  files: DownloadFile[],
  concurrency?: number,
  archive?: 'none' | 'zip',
  volumeMB?: number,
  galleryid?: number,
  format?: 'webp' | 'avif',
  naming?: ZipNaming
): Promise<boolean> {
  if (!acquireLaunch()) return false;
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
    if (cancelled) return false;
    const gid = galleryid && galleryid > 0 ? galleryid : fallbackGalleryId(title);

    const zipBase = arch === 'zip' && naming
      ? await reserveZipBase(gid, title, naming)
      : undefined;
    if (cancelled) return false;
    fileCache.set(gid, { title, files, format: fmt, archive: arch, volumeMB: vol, concurrency: conc, zipBase });
    await launch({
      galleryid: gid,
      title,
      zipBase,
      files,
      format: fmt,
      archive: arch,
      volumeMB: vol,
      concurrency: conc,
      resume,
      baseOk: [],
      baseFailed: [],
    });
    return !cancelled;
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
    if (cancelled) return { ok: false, error: '已取消' };
    await launch({
      galleryid,
      title: cached.title,
      zipBase: cached.zipBase,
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
  if (!running && !launching && !finalizing) return;
  cancelled = true;
  queue = [];
  running = false;
  active = 0;
  lastError = '';
  void finishJob(runToken, 'cancelled');
  for (const controller of activeFetchControllers) controller.abort(new CancelError());
  for (const id of activeDownloadIds) void chrome.downloads.cancel(id).catch(() => undefined);
  recordDebug('task_cancelled');
  broadcast();
}

chrome.runtime.onMessage.addListener((msg: Record<string, unknown>, _sender, sendResponse) => {
  (window as unknown as { __heLastMsg?: string }).__heLastMsg = String(msg?.type ?? 'unknown');
  switch (msg?.type) {
    case `${CHANNEL}:start-download`:
      if (!workerId || msg.workerId !== workerId) return false;
      void withDownloadLock(false, () => startDownload(
        String(msg.title ?? ''),
        (msg.files as DownloadFile[]) ?? [],
        msg.concurrency as number | undefined,
        msg.archive as 'none' | 'zip' | undefined,
        msg.volumeMB as number | undefined,
        Number(msg.galleryid) > 0 ? Number(msg.galleryid) : undefined,
        msg.format as 'webp' | 'avif' | undefined,
        typeof msg.author === 'string'
          ? { author: msg.author, language: typeof msg.language === 'string' ? msg.language : '',
              pageCount: typeof msg.pageCount === 'number' ? msg.pageCount : undefined, multipleAuthors: msg.multipleAuthors === true }
          : undefined
      )).then(
        (accepted) => sendResponse({ accepted }),
        (e: unknown) => sendResponse({ accepted: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:retry-failed`:
      if (!workerId || msg.workerId !== workerId) return false;
      void withDownloadLock<{ ok: boolean; error?: string; retried?: number }>(
        { ok: false, error: '已有下载任务在进行中' },
        () => retryFailedPages(Number(msg.galleryid) || 0)
      ).then(sendResponse, (e: unknown) => sendResponse({ ok: false, error: String(e) }));
      return true;

    case `${CHANNEL}:cancel-download`:
      cancelDownload();
      sendResponse({ ok: true });
      return false;

    case `${CHANNEL}:download-debug-flush`:
      if (!workerId || msg.workerId !== workerId) return false;
      void flushDebugLog().then(() => sendResponse({ ok: true, taskId: currentTaskId }));
      return true;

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
        (msg.provider as TranslateProvider) ?? 'auto',
        4,
        msg.purpose === 'tag' ? 'tag' : undefined
      ).then(
        (map) => sendResponse({ ok: true, map }),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    default:
      return false;
  }
});
