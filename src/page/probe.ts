/** MAIN world 探针：在页面上下文运行，读取 isolated world 拿不到的全局变量。只做采集与转发，不操作 DOM、不注入 UI。 */
import { CHANNEL, type DownloadFile } from '../shared/types';

interface RawFile {
  hash: string;
  name: string;
  /** 原图宽高：阅读器靠它预留 aspect-ratio，缺了就会「懒加载到位时跳高」 */
  width?: number;
  height?: number;
  haswebp?: number;
  hasavif?: number;
}

interface PageWindow {
  galleryinfo?: {
    id?: string | number;
    galleryid?: string | number;
    title?: string;
    japanese_title?: string;
    artists?: { artist: string }[];
    groups?: { group: string }[];
    files?: RawFile[];
    /** 站点给的语言 tag（英文小写名）。图片翻译按它选 from，比让服务端猜更准 */
    language?: string;
    language_url?: string;
    language_localname?: string;
  };
  galleryid?: string | number;
  url_from_url_from_hash?: (
    galleryid: number,
    image: RawFile,
    dir: string,
    ext: string,
    base?: string
  ) => string;
}

const w = window as unknown as PageWindow;

function galleryId(): number {
  const pathId = /-(\d+)\.html$/i.exec(location.pathname)?.[1];
  for (const raw of [w.galleryinfo?.galleryid, w.galleryinfo?.id, w.galleryid, pathId]) {
    const id = Number(raw);
    if (Number.isSafeInteger(id) && id > 0) return id;
  }
  return 0;
}

function build(dir: 'webp' | 'avif'): DownloadFile[] {
  const gi = w.galleryinfo;
  const fn = w.url_from_url_from_hash;
  if (!gi?.files?.length || typeof fn !== 'function') return [];

  const gid = galleryId();
  return gi.files.map((f) => {
    let url = '';
    try {
      url = fn(gid, f, dir, dir, undefined) || '';
    } catch {
      url = '';
    }
    const name = f.name || `${f.hash}.${dir}`;
    // 只在站点真给了尺寸时才带：undefined 进消息体没有意义，接收侧也不好判空
    const out: DownloadFile = { name, url, hash: f.hash };
    if (f.width && f.width > 0) out.width = f.width;
    if (f.height && f.height > 0) out.height = f.height;
    return out;
  });
}


/** 搜索页的完整 id 列表：站点把全部结果放在 window.results 里，靠 hash 分页渲染。 */
interface SearchWindow {
  results?: number[];
}
const sw = window as unknown as SearchWindow;

function isSearchPage(): boolean {
  return /^\/search(\.html)?$/i.test(location.pathname);
}

/** 搜索页把全部 id 转发给 isolated world，供无缝加载按 25 个一批追加 */
function emitSearch(): void {
  if (!isSearchPage() || !Array.isArray(sw.results) || sw.results.length === 0) return;
  window.postMessage(
    {
      channel: CHANNEL,
      type: 'hitomi-enhancer:searchids',
      ids: sw.results.map((n) => String(n)),
    },
    '*'
  );
}

function emit(): void {
  const gi = w.galleryinfo;
  if (!gi) return;
  window.postMessage(
    {
      channel: CHANNEL,
      type: 'hitomi-enhancer:gallery',
      galleryid: galleryId(),
      title: gi.title || document.title,
      originalTitle: gi.japanese_title,
      artists: (gi.artists ?? []).map((a) => a.artist),
      groups: (gi.groups ?? []).map((g) => g.group),
      // 语言 tag 原样透传（不做映射：映射表在 shared/langmap.ts，只有一个来源）
      language: String(gi.language ?? '').trim().toLowerCase(),
      fileCount: gi.files?.length ?? 0,
      files: build('webp'),
      filesAvif: build('avif'),
    },
    '*'
  );
}

// galleryinfo 由页面脚本异步写入，且慢网时可能晚于 10s 才出现：轮询窗口给到 120s，收到 query 时也无条件重试一次（emit 幂等）。
function tryEmit(): boolean {
  if (w.galleryinfo && typeof w.url_from_url_from_hash === 'function') {
    emit();
    return true;
  }
  return false;
}

tryEmit();
let searchSent = false;
const timer = window.setInterval(() => {
  if (tryEmit()) window.clearInterval(timer);
  // 搜索页的 window.results 是异步填的（要等 galleriesindex 拉回版本号），单独轮询
  if (!searchSent) {
    emitSearch();
    if (isSearchPage() && Array.isArray(sw.results) && sw.results.length > 0) searchSent = true;
  }
}, 250);
window.setTimeout(() => window.clearInterval(timer), 120000);

window.addEventListener('message', (e) => {
  if (e.source !== window) return;
  const d = e.data;
  if (d?.channel === CHANNEL && d?.type === 'hitomi-enhancer:query') {
    tryEmit();
    emitSearch();
  }
});
