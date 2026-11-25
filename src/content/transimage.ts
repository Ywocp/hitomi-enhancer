/**
 * content 侧的图片翻译调度：把「这一页要不要翻 / 翻不翻得到 / 翻到了怎么换图」管起来。
 *
 * 与 reader.ts 的分工：
 *  - reader.ts 只负责**结构**：把 img 包进 .he-reader-plate、决定尺寸适配、管懒加载与淘汰；
 *  - 本模块负责**内容**：向 worker 要「服务端画好译文的整图」，拿到后把 plate 里那张 img 换成它。
 *
 * 换图而不是叠层，是这一版最重要的决定（用户 m01543 定调「只保留服务端处理」）：
 * 服务端返回的就是排好版的整图，本地再叠文本层只会和服务端画两遍，且必然要自己猜字号与换行。
 * 换来的是缩放 / 暗色 / 自动跟随容器全部由 <img> 与 CSS 天然承担，不需要任何重排代码。
 *
 * 三条与「翻译初期卡顿」直接相关的实现约束（都是实测/踩坑得来，别改回去）：
 *  1. **先给原图，再叠「翻译中」徽标**。原图先照常显示，用户不会看到空白页；
 *     译文就绪后才换 src，换完立刻摘徽标。
 *  2. **换 src 之前必须先 decode**。直接给 img.src 赋一个新的 blob URL，浏览器会先清掉旧位图，
 *     实测有 8–25 ms 的一帧空白（11 张一起换就是连续闪 11 次），这就是"翻译初期卡顿"的视觉来源。
 *     先把 objectURL 灌进一个游离的 Image 并等它 decode 完，再赋给真正的 img，就不会闪。
 *  3. **并发爬坡：从 1 开始，跑顺了再加**。一上来就 13 页同时发，会把 renderer 主线程
 *     （worker.html 是注入到本页的隐藏 iframe，与页面同一个 renderer 进程）占满去跑
 *     canvas 重编码 + JPEG 编码 + base64，正好压垮用户刚打开阅读器时那几帧。
 *     这里做的是**提交侧**的爬坡（1→2→3→4），真正的网络上限仍在 worker 的 MAX_CONCURRENT。
 */
import { type ImageLangPlan, planImageLang } from '../shared/langmap';

const CHANNEL = 'hitomi-enhancer';

/** 缓存键 → 已生成的 objectURL（译文图）。键里带语言，换目标语言就是另一张图 */
const objects = new Map<string, string>();
/** 正在请求中的 URL → Promise，避免同一页被连点/重入翻两遍 */
const inflight = new Map<string, Promise<string | null>>();
/** 已经换过图的 img，用于 reset 时换回原图 */
const swapped = new Set<HTMLImageElement>();
/** 已 decode 过的 objectURL：留在内存里让位图缓存不被回收（换 src 时才能立刻出画） */
const decoded = new Set<string>();

export interface TransImageCfg {
  enabled: boolean;
  maxEdge: number;
  /** 预取窗口：当前页前后各 N 页一起提交（用户要求进阅读就并发 5-10 页） */
  prefetch: number;
  /**
   * 设置项 translate.imageFrom：'gallery' = 按画廊语言 tag 自动决定（默认），
   * 其余值是用户手选的语言代码，直接发给 vivo（覆盖 tag）。
   */
  langMode: string;
  /** 当前作品的 hitomi 语言 tag（galleryinfo.language，如 japanese/chinese）。
   *  由 setGalleryLang 维护，配置侧不必传；传了就以传入值为准。 */
  galleryLang?: string;
  /** 目标语言（vivo 代码：zh-CHS 简体 / zh-CHT 繁体 / en / ja） */
  to: string;
}

let cfg: Required<TransImageCfg> = {
  enabled: false,
  maxEdge: 1568,
  prefetch: 6,
  langMode: 'gallery',
  galleryLang: '',
  to: 'zh-CHS',
};

/**
 * 当前生效的语言计划：决定这次发什么 from、以及要不要直接跳过。
 *
 * 为什么不在 ensureTranslated 里临时算：这个结果同时决定**缓存键**，
 * 必须与最终发出去的语言严格一致，否则会串用别的语种的译文图。
 */
export function transImagePlan(): ImageLangPlan {
  return planImageLang(cfg.galleryLang, cfg.langMode);
}

/** 当前会发给 vivo 的 from；空串 = 这本书不翻译 */
function effFrom(): string {
  return transImagePlan().from;
}

/** 缓存键：语言一起进键，否则改了源/目标语言会拿到上一张译文图 */
function cacheKey(url: string): string {
  return effFrom() + '|' + cfg.to + '|' + url;
}

/**
 * 应用设置。返回「语言是否变了」—— 调用方据此决定要不要补翻已加载的页。
 *
 * galleryLang 不在设置里（它来自当前作品），所以这里不清空它：
 * 否则每次设置刷新都会把语言 tag 抹掉，退回 auto。
 */
export function setTransImageCfg(next: TransImageCfg): boolean {
  const wasOn = cfg.enabled;
  const beforeFrom = effFrom();
  const beforeTo = cfg.to;
  cfg = { ...next, galleryLang: next.galleryLang ?? cfg.galleryLang };
  // 语言变了就等于换了一套缓存：旧译文图（别的语种）不能再用，已换的图也得换回来重翻
  const langChanged = cfg.to !== beforeTo || effFrom() !== beforeFrom;
  if ((wasOn && !next.enabled) || (wasOn && langChanged)) resetTransImage();
  return langChanged;
}

/**
 * 换作品时告诉本模块这本书的 hitomi 语言 tag。
 *
 * 单独一个入口而不是塞进 setTransImageCfg：tag 来自当前作品（openReader 同步就知道），
 * 而 setTransImageCfg 来自设置（异步读 storage），两者触发时机不同。
 */
export function setGalleryLang(lang: string | null | undefined): void {
  const next = String(lang ?? '').trim().toLowerCase();
  if (next === cfg.galleryLang) return;
  const before = effFrom();
  cfg.galleryLang = next;
  // 换了语种就要按新语言重新翻；否则用户上一本看到的会是这一本的原图
  if (cfg.enabled && effFrom() !== before) resetTransImage();
}

export function transImageEnabled(): boolean {
  return cfg.enabled;
}

/** 当前生效的语言对（reader 用来判断「这次设置变化是不是换了语言」） */
export function transImageLang(): { from: string; to: string } {
  return { from: effFrom(), to: cfg.to };
}

// ---------- 并发爬坡 ----------

/** 与 worker 侧 MAX_CONCURRENT 对齐；爬坡只决定「同时提交几个」，不决定网络上限 */
const RAMP_MAX = 4;
/** 当前允许的并发（从 1 起步，成功一次加一档） */
let rampLimit = 1;
/** 当前已提交未完成的条数 */
let rampActive = 0;
/** 待提交队列（FIFO，保证「当前页先翻」的顺序感） */
const rampQueue: Array<() => void> = [];

function rampPump(): void {
  // while 而不是 if：一次成功可能空出多个槽（比如从 1 档连跳到 3 档）
  while (rampActive < rampLimit && rampQueue.length > 0) {
    const run = rampQueue.shift();
    if (run) {
      rampActive += 1;
      run();
    }
  }
}

function rampDone(ok: boolean): void {
  rampActive -= 1;
  if (ok) {
    // 一次成功翻一倍：1 → 2 → 4。用翻倍而不是 +1，是因为预先提交的页数可能到 26 张
    // （prefetch=20 时前后各 20 页），一档一档爬到 4 会让长窗口的总耗时翻倍。
    if (rampLimit < RAMP_MAX) rampLimit = Math.min(RAMP_MAX, rampLimit * 2);
  } else {
    // 失败立刻退回单张：说明网络或服务端在抖，此时并发只会放大问题
    rampLimit = 1;
  }
  rampPump();
}

/**
 * 把一次网络请求排进爬坡队列。
 * fn 内部**必须**在失败时抛错，否则爬坡会把「服务端返回 code≠0」当成成功继续加并发。
 */
function ramp<T>(fn: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    rampQueue.push(() => {
      fn().then(
        (v) => {
          rampDone(true);
          resolve(v);
        },
        (e) => {
          rampDone(false);
          reject(e);
        }
      );
    });
    rampPump();
  });
}

// ---------- 「翻译中」徽标 ----------

const BADGE_CLASS = 'he-reader-trbadge';

function badgeHost(imgEl: HTMLImageElement): HTMLElement | null {
  const plate = imgEl.closest('.he-reader-plate');
  return (plate as HTMLElement | null) ?? (imgEl.parentElement as HTMLElement | null);
}

function showBadge(imgEl: HTMLImageElement): void {
  if (imgEl.dataset.trbadge === '1') return;
  const host = badgeHost(imgEl);
  if (!host) return;
  const b = document.createElement('span');
  b.className = BADGE_CLASS;
  b.textContent = '翻译中';
  host.appendChild(b);
  imgEl.dataset.trbadge = '1';
}

function hideBadge(imgEl: HTMLImageElement): void {
  if (imgEl.dataset.trbadge !== '1') return;
  delete imgEl.dataset.trbadge;
  const host = badgeHost(imgEl);
  host?.querySelector(':scope > .' + BADGE_CLASS)?.remove();
}

// ---------- 主流程 ----------

/** 关闭功能 / 换作品时清空：把已换的图换回原图、释放 objectURL、复位爬坡 */
export function resetTransImage(): void {
  inflight.clear();
  rampQueue.length = 0;
  rampLimit = 1;
  rampActive = 0;
  for (const el of swapped) {
    const orig = el.dataset.orig;
    if (orig) el.src = orig;
    delete el.dataset.orig;
    delete el.dataset.trans;
  }
  for (const el of document.querySelectorAll<HTMLImageElement>('[data-trbadge="1"]')) hideBadge(el);
  swapped.clear();
  for (const u of objects.values()) URL.revokeObjectURL(u);
  objects.clear();
  decoded.clear();
  void chrome.runtime.sendMessage({ type: CHANNEL + ':translate-image-clear' }).catch(() => undefined);
}

/** blob → objectURL（缓存；同一 URL 只生成一次） */
function objectUrlOf(url: string, blob: Blob): string {
  const hit = objects.get(url);
  if (hit) return hit;
  const u = URL.createObjectURL(blob);
  objects.set(url, u);
  // 与 worker 侧缓存同量级即可：worker 只留 160 条，这里多留一点避免来回滚时反复建 URL
  while (objects.size > 200) {
    const first = objects.keys().next();
    if (first.done) break;
    const old = objects.get(first.value);
    objects.delete(first.value);
    decoded.delete(old ?? '');
    if (old) URL.revokeObjectURL(old);
  }
  return u;
}

/**
 * 预解码：把 objectURL 灌进游离 Image 并等位图解码完。
 * 之后给真正的 img 赋同一个 URL 就能立刻出画 —— 这是「换图不闪白」的唯一办法。
 */
function decodeFirst(objectUrl: string): Promise<boolean> {
  if (decoded.has(objectUrl)) return Promise.resolve(true);
  return new Promise<boolean>((res) => {
    const probe = new Image();
    probe.decoding = 'sync';
    probe.onload = () => {
      decoded.add(objectUrl);
      res(true);
    };
    probe.onerror = () => res(false);
    probe.src = objectUrl;
  });
}

/**
 * 要一页的译文图。
 *
 * worker 侧返回的是 base64（扩展消息只能传可序列化数据，Blob 不行）。
 * 把 base64 还原成 Blob 再 createObjectURL，而不是直接给 img.src 一个 data: URL ——
 * data URL 会让图片失去 HTTP 缓存语义、且大图在 src 上反复拼接字符串，滚动时明显掉帧。
 */
async function requestPage(url: string): Promise<string | null> {
  let res: { ok: boolean; data?: string; error?: string } | undefined;
  try {
    // 失败必须在 ramp 内部抛出来，否则爬坡会把失败当成功继续加并发
    res = (await ramp(() =>
      chrome.runtime.sendMessage({
        type: CHANNEL + ':translate-image',
        url,
        maxEdge: cfg.maxEdge,
        // 用 effFrom() 而不是某个固定字段：它已经把「按画廊 tag」解析成具体代码，
        // 且与缓存键用的是同一个来源（两条路径必须完全一致）
        from: effFrom(),
        to: cfg.to,
      })
    )) as { ok: boolean; data?: string; error?: string } | undefined;
  } catch {
    return null;
  }
  if (!res || !res.ok || !res.data) {
    // 失败不上抛：阅读器的第一职责还是看图，翻译挂了不能影响翻页
    return null;
  }

  const bin = atob(res.data);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return objectUrlOf(cacheKey(url), new Blob([bytes], { type: 'image/jpeg' }));
}

/**
 * 确保某一页已换成译文图。幂等：同一 URL 只请求一次。
 *
 * @param imgEl plate 里那张 <img>
 * @param url 原始图片地址
 */
export async function ensureTranslated(imgEl: HTMLImageElement | null, url: string): Promise<void> {
  if (!cfg.enabled || !imgEl || !url) return;
  // 这本书按语言 tag 判定为「不需要翻 / vivo 不支持」：一张都不上传。
  // 判断放在最前面，连「翻译中」角标都不会挂出去 —— 让用户看到角标却等不到译文更糟。
  if (!effFrom()) return;
  if (imgEl.dataset.trans === '1') return;

  const cached = objects.get(cacheKey(url));
  if (cached) {
    await decodedSwap(imgEl, url, cached);
    return;
  }

  // 原图已经在显示，这里只挂一个「翻译中」角标，不遮挡画面、不改尺寸
  showBadge(imgEl);

  const key = cacheKey(url);
  let task = inflight.get(key);
  if (!task) {
    task = requestPage(url).finally(() => inflight.delete(key));
    inflight.set(key, task);
  }

  const objectUrl = await task;
  // await 之后 DOM 可能已经换了（翻页 / 淘汰 / 关浮层）：元素必须仍挂在文档里
  if (!objectUrl || !imgEl.isConnected) {
    hideBadge(imgEl);
    return;
  }
  if (!cfg.enabled) return;

  await decodedSwap(imgEl, url, objectUrl);
  hideBadge(imgEl);
}

/** 先解码再换 src，避免旧位图被清掉造成一帧空白 */
async function decodedSwap(imgEl: HTMLImageElement, url: string, objectUrl: string): Promise<void> {
  if (imgEl.dataset.trans === '1') return;
  await decodeFirst(objectUrl);
  if (!imgEl.isConnected || !cfg.enabled) return;
  swap(imgEl, url, objectUrl);
}

function swap(imgEl: HTMLImageElement, url: string, objectUrl: string): void {
  // 记下原图地址：关闭功能时要换回来（reader 也靠它判断「当前显示的是不是原图」）
  if (!imgEl.dataset.orig) imgEl.dataset.orig = url;
  imgEl.dataset.trans = '1';
  imgEl.src = objectUrl;
  swapped.add(imgEl);
}

/**
 * 预取：当前页前后各 cfg.prefetch 页一起排队。
 *
 * 用户的要求是「进入阅读可以并发 5-10 页，预缓存之后的翻译，等待第一批图片翻译完成后
 * 阅读连续性就能得到保障」。这里只负责**尽早提交**（并按爬坡顺序排队），
 * 真正的网络并发上限在 worker 侧（MAX_CONCURRENT）—— 两处各限一次会互相打架。
 */
export function prefetchAround(urls: string[], center: number): void {
  if (!cfg.enabled) return;
  // 同 ensureTranslated：这本书整体不翻译时，预取也不该发请求
  if (!effFrom()) return;
  const n = Math.max(0, cfg.prefetch);
  for (let d = 0; d <= n; d++) {
    // 距离优先：当前页最先、然后前后各一页、再各两页……
    for (const p of [center + d, center - d]) {
      if (p < 0 || p >= urls.length) continue;
      const url = urls[p];
      const key = url ? cacheKey(url) : '';
      if (!url || objects.has(key) || inflight.has(key)) continue;
      const task = requestPage(url).finally(() => inflight.delete(key));
      inflight.set(key, task);
      // 这里不 await：预取是后台行为，失败也不该冒泡到调用方
      void task.catch(() => undefined);
    }
  }
}
