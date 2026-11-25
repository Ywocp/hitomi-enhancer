/**
 * worker iframe 侧的「取图 → 缩放/转码 → 送 vivo → 拿回服务端画好的整图」流水线。
 *
 * 为什么放在 worker 而不是 content：
 *  - content script 的 fetch 受**页面** CORS 约束，vivotrans.vivo.com 不在页面的允许列表里；
 *  - 缩图/转码要 canvas，而 content 侧拿到的是页面里的 img，跨域会污染画布（toBlob 抛 SecurityError）。
 *    worker 有 host_permissions，fetch 回来的 Blob 是干净的，createImageBitmap → canvas → toBlob 全程不脏。
 *
 * 排版完全由服务端负责：本扩展只把回传的 JPEG 贴到原来的图片位置上，不解析 frame、不叠文字层。
 * 因此这里不做任何坐标归一化，也就不再需要 sw/sh。
 *
 * 并发：用户明确要求「进阅读就并发 5-10 页预缓存」。上游是无状态网关，实测单页 1.6–3 s，
 * 并发 4 路即可把首屏等待摊平，同时不至于把 20 页一次性打满（vivo 侧没有公开限流值，
 * 43 次连续请求未见 429，但没必要试探）。
 */
import { vivoTranslateImage } from '../shared/vivo';

/** 缓存按**字节**记账：一页译文图 0.6–1.9 MB，按条数算很容易在长条页上直接吃满内存 */
const CACHE_MAX_BYTES = 96 * 1024 * 1024;
/** 缓存条数上限（短页能多留几页） */
const CACHE_MAX_ITEMS = 160;
/** 同时在飞的请求上限 */
const MAX_CONCURRENT = 4;

const MT_FAIL_LIMIT = 3;
const MT_COOLDOWN_MS = 10 * 60 * 1000;

let failStreak = 0;
let cooldownUntil = 0;
/** url → 服务端重绘好的 JPEG */
const cache = new Map<string, Blob>();
let cacheBytes = 0;

let active = 0;
/** 排队等槽位的 resolve；每次释放只唤醒一个 */
const waiting: Array<() => void> = [];

export function vivoCooldown(): number {
  return Math.max(0, cooldownUntil - Date.now());
}

/**
 * 并发闸门。排队而不是丢弃：用户滚到的那页永远要翻出来，只是晚一点。
 * 注意 `while` 而不是 `if`：被唤醒时槽位可能已被别的排队者抢走（多个 release 交错），
 * 用 if 会超发。
 */
async function withSlot<T>(fn: () => Promise<T>): Promise<T> {
  while (active >= MAX_CONCURRENT) {
    await new Promise<void>((resolve) => waiting.push(resolve));
  }
  active += 1;
  try {
    return await fn();
  } finally {
    active -= 1;
    const next = waiting.shift();
    if (next) next();
  }
}

function touchCache(url: string, blob: Blob): void {
  const old = cache.get(url);
  if (old) cacheBytes -= old.size;
  cache.delete(url);
  cache.set(url, blob);
  cacheBytes += blob.size;
  while (cache.size > CACHE_MAX_ITEMS || cacheBytes > CACHE_MAX_BYTES) {
    const first = cache.keys().next();
    if (first.done) break;
    const victim = cache.get(first.value);
    if (victim) cacheBytes -= victim.size;
    cache.delete(first.value);
  }
}

/**
 * 取 hitomi 的图。
 *
 * CDN 对**裸请求**会回 404（154 / 556 字节的 nginx 错误页，content-type 是 text/html），
 * 而不是 403 —— 若不检查 content-type，这个 HTML 会被当成图片一路送到 vivo，
 * 最后只得到一句 code=10000，排查成本极高（踩过）。
 */
async function fetchImage(url: string): Promise<Blob> {
  const tries: RequestInit[] = [
    { referrer: 'https://hitomi.la/', credentials: 'include' },
    { referrer: 'https://hitomi.la/' },
    {},
  ];
  let last = '';
  for (const init of tries) {
    let res: Response;
    try {
      res = await fetch(url, init);
    } catch (e) {
      last = e instanceof Error ? e.message : String(e);
      continue;
    }
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok || !/^image\//i.test(type)) {
      last = 'HTTP ' + res.status + ' ' + (type || 'no content-type');
      continue;
    }
    const raw = await res.blob();
    if (raw.size > 0) return raw;
    last = 'empty body';
  }
  throw new Error('取图失败：' + (last || 'unknown'));
}

/** 把任意图片 Blob 缩到长边 ≤ maxEdge 并**统一转成 JPEG**，返回 { blob, w, h } */
async function prepare(blob: Blob, maxEdge: number): Promise<{ blob: Blob; w: number; h: number }> {
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(blob);
  } catch {
    // 解不开就当原图（极少数 webp/avif 变体）；此时长边可能超限，服务端会自己处理
    return { blob, w: 0, h: 0 };
  }

  const { width: w0, height: h0 } = bmp;
  const scale = Math.min(1, maxEdge / Math.max(w0, h0));
  const w = Math.max(1, Math.round(w0 * scale));
  const h = Math.max(1, Math.round(h0 * scale));

  // hitomi 下发的是 WEBP/AVIF，vivo 只吃 JPEG：**即使不需要缩放也必须重编码**。
  // 直接把原 Blob 送上去会得到 code=10000（参数错误），报错里不带原因，极难排查（踩过）。
  if (scale >= 1 && blob.type === 'image/jpeg') {
    bmp.close?.();
    return { blob, w: w0, h: h0 };
  }

  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  if (!ctx) {
    bmp.close?.();
    return { blob, w: w0, h: h0 };
  }
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close?.();

  const out = await new Promise<Blob | null>((res) => cv.toBlob(res, 'image/jpeg', 0.92));
  if (!out) return { blob, w: w0, h: h0 };
  return { blob: out, w, h };
}

/**
 * 翻译一张图 → 服务端画好译文的整图。命中缓存直接返回。
 *
 * @param from 源语言，默认 'auto'（服务端识别）。指定错语言时服务端不报错，
 *             而是把原文原样当译文返回 —— 那页就等于没翻，所以别随手写死 'ja'。
 * @param to   目标语言代码（vivo 的写法：zh-CHS / zh-CHT / en / ja…）
 */
export async function translateImageUrl(url: string, maxEdge: number, from = 'auto', to = 'zh-CHS'): Promise<Blob> {
  // 缓存键必须带上语言：同一张图换目标语言是另一张译文图
  const key = from + '|' + to + '|' + url;
  const hit = cache.get(key);
  if (hit) {
    // 命中也要刷新 LRU 次序
    touchCache(key, hit);
    return hit;
  }

  if (Date.now() < cooldownUntil) {
    throw new Error('图片翻译暂时不可用，请稍后再试');
  }

  try {
    const out = await withSlot(async () => {
      const raw = await fetchImage(url);
      const prep = await prepare(raw, maxEdge);
      const res = await vivoTranslateImage(prep.blob, { from, to });
      if (!res.image) {
        // 服务端没画（这页没识别到文字 / 本来就已是中文）：不是错误，但也不该缓存成"有图"
        throw new Error('vivo 未返回译文图（识别到 ' + res.boxes + ' 处文字）');
      }
      return res.image;
    });
    touchCache(key, out);
    failStreak = 0;
    return out;
  } catch (e) {
    failStreak += 1;
    if (failStreak >= MT_FAIL_LIMIT) {
      cooldownUntil = Date.now() + MT_COOLDOWN_MS;
      failStreak = 0;
    }
    throw e;
  }
}

/** 设置变化或关闭功能时清空（译文图与 maxEdge 有关，尺寸改了就得重翻） */
export function clearImageCache(): void {
  cache.clear();
  cacheBytes = 0;
  // 熔断状态也一起清：用户关掉再打开功能，等于明确要求「再试一次」，
  // 这时还压着 10 分钟冷却会让人以为功能坏了（实测踩过）。
  failStreak = 0;
  cooldownUntil = 0;
}
