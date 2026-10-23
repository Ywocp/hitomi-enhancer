import type { DownloadFile, DownloadProgress, Settings } from '../shared/types';
import { DEFAULT_SETTINGS } from '../shared/types';
import { clamp } from '../shared/settings';
import { buildZip, type ZipEntry } from '../shared/zip';
import { translateBatch, type TranslateProvider } from '../shared/translate';

const MAX_ATTEMPTS = 8;
const RETRY_DELAY = 1200;
const CHANNEL = 'hitomi-enhancer';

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

async function finalizeZip(): Promise<void> {
  if (cancelled) {
    running = false;
    broadcast();
    return;
  }
  zipping = true;
  broadcast();
  try {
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

function pump(mode: 'none' | 'zip'): void {
  while (!cancelled && active < effective && queue.length > 0) {
    const job = queue.shift()!;
    active++;
    void runWithRetry(job, mode).then((ok) => {
      active--;
      if (ok) {
        done++;
        // 爬坡：成功就试探更高并发，直到贴住限流线或用户上限
        if (effective < baseConcurrency) effective++;
      } else {
        failed++;
      }
      broadcast();
      // 补位调度（两种模式都需要），zip 模式额外在全部完成时打包
      pump(mode);
      if (mode === 'zip' && active === 0 && queue.length === 0 && !cancelled && !finalizing) {
        finalizing = true;
        void finalizeZip().finally(() => {
          finalizing = false;
        });
      }
    });
  }
  if (active === 0 && queue.length === 0 && mode === 'none') {
    running = false;
    broadcast();
  }
}


async function startDownload(
  title: string,
  files: DownloadFile[],
  concurrency?: number,
  archive?: 'none' | 'zip',
  volumeMB?: number
): Promise<void> {
  if (running) return;

  if (!concurrency || !archive || volumeMB === undefined) {
    const cfg = (await chrome.storage.local.get('settings')) as { settings?: Settings };
    concurrency = concurrency ?? cfg.settings?.download?.concurrency ?? DEFAULT_SETTINGS.download.concurrency;
    archive = archive ?? cfg.settings?.download?.archive ?? DEFAULT_SETTINGS.download.archive;
    volumeMB = volumeMB ?? cfg.settings?.download?.volumeMB ?? DEFAULT_SETTINGS.download.volumeMB;
  }
  volumeBytes = Math.max(0, Number(volumeMB) || 0) * 1024 * 1024;
  baseConcurrency = clamp(Number(concurrency) || 8, 1, 512);
  effective = 4; // 慢启动：从 4 爬坡到用户上限
  lastError = '';
  cancelled = false;
  entries = [];

  const name = sanitize(title);
  archiveFolder = `hitomi/${name}`;
  const width = String(files.length).length < 3 ? 3 : String(files.length).length;

  queue = files
    .filter((f) => f.url)
    .map((f, i) => ({
      url: f.url,
      filename: `${String(i + 1).padStart(width, '0')}.${/\.([a-z0-9]{2,5})(?:\?|#|$)/i.exec(f.url)?.[1] ?? 'webp'}`,
      attempts: 0,
    }));

  total = queue.length;
  done = 0;
  failed = 0;
  active = 0;
  running = total > 0;
  broadcast();

  if (running) pump(archive);
}

function cancelDownload(): void {
  cancelled = true;
  queue = [];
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
        msg.volumeMB as number | undefined
      ).catch((e: unknown) => {
        running = false;
        lastError = e instanceof Error ? e.message : String(e);
        broadcast();
      });
      sendResponse({ accepted: true });
      return false;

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
