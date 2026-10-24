/**
 * 阅读器预热。
 *
 * 目的：在**详情页**就把前几页图片塞进浏览器缓存，用户点封面进浮层时不用再等网络，
 * 同时让滚动模式的「图片加载窗口」第一次命中时直接走缓存。
 *
 * 设计约束：
 * - 只在详情页调用一次（按 gallery 指纹去重），绝不重复预取。
 * - 低优先级：用 requestIdleCallback 让首屏渲染先完成，失败静默。
 * - 上限 WARM_MAX 张，超出按 FIFO 淘汰，避免长驻内存。
 */

interface GalleryLike {
  title?: string;
  files?: { url?: string }[];
}

const WARM_MAX = 12;

const warm = new Map<string, HTMLImageElement>();
const order: string[] = [];
let lastKey = '';

function galleryKey(g: GalleryLike): string {
  const files = g.files ?? [];
  const first = files[0]?.url ?? '';
  const last = files[files.length - 1]?.url ?? '';
  return `${g.title ?? ''}|${files.length}|${first}|${last}`;
}

function runWarm(urls: string[]): void {
  for (const url of urls) {
    if (warm.has(url)) continue;
    const im = new Image();
    im.decoding = 'async';
    // 预取结果不需要保留像素以外的任何东西，交给浏览器缓存即可
    im.src = url;
    warm.set(url, im);
    order.push(url);
  }
  while (order.length > WARM_MAX) {
    const old = order.shift();
    if (old) warm.delete(old);
  }
  // 观测点：verify 用它确认「详情页就已经开始预热」，不参与任何逻辑判断
  try {
    document.documentElement.dataset.heWarm = String(warm.size);
  } catch {
    /* 忽略 */
  }
}

/**
 * 预热一个作品的头部若干页。重复调用同一作品是幂等的。
 * @param count 预取页数，默认 6，上限 WARM_MAX
 */
export function warmGallery(g: GalleryLike | null | undefined, count = 6): void {
  const files = g?.files ?? [];
  if (files.length === 0) return;

  const key = galleryKey(g as GalleryLike);
  if (key === lastKey) return;
  lastKey = key;

  const n = Math.max(1, Math.min(WARM_MAX, Math.floor(count) || 6));
  const urls: string[] = [];
  for (let i = 0; i < n && i < files.length; i++) {
    const url = files[i]?.url;
    if (url) urls.push(url);
  }
  if (urls.length === 0) return;

  const kick = (): void => runWarm(urls);
  // 首屏优先：空闲时再预取，拿不到 requestIdleCallback 就退化成一次短延时
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(kick, { timeout: 2000 });
  } else {
    window.setTimeout(kick, 200);
  }
}

/** 该 url 是否已经预热过（命中说明浏览器缓存里有，不需要再显示「加载中」） */
export function hasWarm(url: string): boolean {
  return warm.has(url);
}

/** 取出预热用的 Image 元素（已 complete 时可直接复用其解码结果） */
export function takeWarm(url: string): HTMLImageElement | undefined {
  return warm.get(url);
}

export function clearWarm(): void {
  warm.clear();
  order.length = 0;
  lastKey = '';
}
