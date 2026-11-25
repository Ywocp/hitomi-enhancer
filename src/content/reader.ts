/**
 * 在线阅读浮层：接管画廊页的「在线阅读」，用扩展自己的图片 URL 直接翻页，
 * 不跳转 /reader/ 页面，也就没有站点那套 calc(100% - 41px) 的布局问题。
 *
 * 两条阅读路径（settings.reader.mode）：
 *   - paged：单页居中，点击左/右半屏、←/→、滚轮翻页，首尾页给边界提示
 *   - scroll：纵向长图流，IntersectionObserver 滚到附近才取图（懒加载）
 *
 * settings.reader.fit 决定尺寸：width=图宽占满视口 / height=图高占满视口 /
 * original=原始像素尺寸（容器可滚动、可拖拽平移）。
 *
 * 注意：本文件是 content script 的 ISOLATED world 模块，浮层用**独立容器 + 自己注入的
 * <style>**，宿主结构保持 light DOM，便于 tools/verify.mjs 直接断言。
 */
import { DEFAULT_SETTINGS, type GalleryData, type Settings } from '../shared/types';
import { clamp, loadSettings } from '../shared/settings';
import { READER_ENTRY_SELECTOR, entryStartIndex, isPagerAnchor } from '../shared/reader-entry';
import { hasWarm } from './preload';
import {
  ensureTranslated,
  prefetchAround,
  resetTransImage,
  setGalleryLang,
  setTransImageCfg,
  transImageEnabled,
  transImagePlan,
} from './transimage';

const ROOT_CLASS = 'he-reader';
const STYLE_ID = 'hitomi-enhancer-reader-css';

const ZOOM_MIN = 0.5;
const ZOOM_MAX = 4;
const ZOOM_STEP = 0.1;
/** 滚轮翻页的冷却时间，避免一次快滑连翻多页 */
const WHEEL_GAP = 380;
/** 缓存的 Image 对象上限，防止预加载把内存吃满 */
const PRELOAD_CACHE_MAX = 40;
/**
 * 单页加载失败后的自动重试。
 *
 * 为什么需要：hitomi 的图床是 CDN 池，某一次请求会随机落到一个暂时不可用的节点，
 * 表现就是「图片加载失败」但刷新又能出。以前只在占位上写「点击重试」，用户得手动点。
 *
 * 用户要求「默认重试到加载成功为止」，并且觉得原来的 1.2s 太慢 —— 所以：
 *  - **不限次数**：只要这一页还在等（没被换掉、没关浮层），就一直重试；
 *  - 间隔快速起步、缓慢退避：300ms → 600ms → 1.2s → 2.4s → 封顶 5s，
 *    既不会一上来就打满坏节点，也不会让人干等；
 *  - 每轮的 URL 都带 `he_retry=N` 递增，绕开上一次失败的那份缓存。
 *
 * 不会失控的两个兜底：① 换页 / 关闭浮层时 `resetRetries()` 清掉所有定时器；
 * ② 占位文字会写「已重试 N 次」，用户随时知道它在干什么。
 * 作品被删（404）时理论上该停，但 <img> 拿不到 response status —— 由封顶 5s 的间隔慢慢磨，
 * 代价可以接受（真删了的作品用户也不会一直停在那一页）。
 */
const RETRY_STEPS_MS = [300, 600, 1200, 2400, 5000];
/** 退避封顶（超过表长后一直用这个间隔） */
const RETRY_MAX_MS = 5000;
/** 每页已经重试过的次数（key 用「图片 url」，换页 / 重开浮层都从 0 算） */
const retryCount = new Map<string, number>();
/** 挂起的重试定时器（key 同上，用来在关闭浮层 / 手动重试时取消） */
const retryTimers = new Map<string, number>();

function clearRetry(url: string): void {
  const t = retryTimers.get(url);
  if (t) window.clearTimeout(t);
  retryTimers.delete(url);
}

/** 关浮层 / 换作品时清空，避免旧页的定时器打到新 DOM 上 */
function resetRetries(): void {
  for (const t of retryTimers.values()) window.clearTimeout(t);
  retryTimers.clear();
  retryCount.clear();
}

/** 带重试计数的 URL：命中 CDN 缓存的同时绕开「这次失败的那一份」 */
function retryUrl(url: string, attempt: number): string {
  if (attempt <= 0) return url;
  return url + (url.includes('?') ? '&' : '?') + `he_retry=${attempt}`;
}

type ReaderCfg = Settings['reader'];
type PagedState = 'none' | 'loading' | 'error';

// ---------- 模块状态 ----------

let root: HTMLElement | null = null;
let stage: HTMLElement | null = null;
let streamEl: HTMLElement | null = null;
let img: HTMLImageElement | null = null;
let stateEl: HTMLElement | null = null;
let hintEl: HTMLElement | null = null;

let images: string[] = [];
/** 与 images 一一对应的原始宽高（同下标），用于提前锁定 aspect-ratio；缺失为 undefined */
let sizes: ({ w: number; h: number } | undefined)[] = [];
let title = '';
let index = 0;
/** 缩放只在本次会话记忆，绝不写 storage */
let zoom = 1;
let cfg: ReaderCfg = { ...DEFAULT_SETTINGS.reader };

let onKey: ((e: KeyboardEvent) => void) | null = null;
let onStore: ((changes: Record<string, chrome.storage.StorageChange>, area: string) => void) | null = null;
let onResize: (() => void) | null = null;
let onVVResize: (() => void) | null = null;
/** resize 防抖句柄与「上一次的宽度」：只拿宽度变化当真，高度变化多半是安卓地址栏伸缩 */
let resizeTimer = 0;
let lastViewW = 0;
let io: IntersectionObserver | null = null;

let hintTimer = 0;
let lastWheelAt = 0;
let suppressClick = false;
/** 滚动模式下的 scroll 事件节流句柄 */
let scrollRaf = 0;
/** 程序化滚动后短暂锁住「当前页」推算，避免计数抖动 */
let scrollLockUntil = 0;

/** 小图预加载缓存：url → Image，按需淘汰 */
const preloaded = new Map<string, HTMLImageElement>();

// ---------- 样式（自己注入，不碰 panel.css） ----------

const CSS = `
.${ROOT_CLASS}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${ROOT_CLASS}.on{display:flex}
.he-reading{overflow:hidden !important}
.${ROOT_CLASS} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${ROOT_CLASS} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${ROOT_CLASS} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${ROOT_CLASS} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${ROOT_CLASS} .he-reader-btn,.${ROOT_CLASS} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${ROOT_CLASS} .he-reader-btn:hover,.${ROOT_CLASS} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${ROOT_CLASS} .he-reader-x{font-size:22px;line-height:1}

/* 舞台：分页模式下是唯一可见区域，图片超尺寸时内部滚动 + 拖拽平移 */
.${ROOT_CLASS} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y;container-type:size}
/* 图片显示盒：译文层的定位基准。
   尺寸规则从 img 上移到这一层，img 只负责「填满并保持比例」（object-fit:contain）。
   为什么必须分两层：译文要按 plate 的宽高百分比定位，plate 的盒子就是「图片实际显示区域」；
   只有 plate 的尺寸确定，百分比才有意义 —— 挂在 img 上的话，img 的 max-width/max-height 是百分比，
   会和浮动层互相牵制。
   容器单位 cqh 用于 fit=page / fit=height：1cqh = 舞台高度的 1%，与 plate 自身尺寸无关，
   所以不会因为「plate 宽取决于图、图宽取决于 plate」而循环。 */
.${ROOT_CLASS} .he-reader-plate{position:relative;display:block;margin:auto;container-type:size;line-height:0}
.${ROOT_CLASS} .he-reader-plate > img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;margin:0;user-select:none;-webkit-user-drag:none}
.${ROOT_CLASS}[data-fit="width"] .he-reader-plate{width:calc(100% * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
.${ROOT_CLASS}[data-fit="height"] .he-reader-plate{width:calc(100cqh * var(--he-zoom) * var(--he-ar,1));height:calc(100% * var(--he-zoom))}
.${ROOT_CLASS}[data-fit="original"] .he-reader-plate{width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* 整页适配：宽与（高 × 比例）取小者，图片永远完整可见 */
.${ROOT_CLASS}[data-fit="page"] .he-reader-plate{width:min(calc(100% * var(--he-zoom)),calc(100cqh * var(--he-zoom) * var(--he-ar,1)));height:auto;aspect-ratio:var(--he-ar,1)}
/* ── 译文图 ──
   **这里没有文本层了**（v0.8.0 起）。排版交给 vivo 服务端：它回传的是一张已经画好中文的整图，
   我们只把 <img> 的 src 换掉（见 content/transimage.ts 的 swap）。

   因此读图相关的能力由 <img> 与现有 CSS 天然承担，不需要专门的规则：
     - 缩放：plate 的 width/height 规则照旧，译文图跟着一起放大缩小，字形由位图重采样
     - 暗色：不再有"译文框底色"这回事，服务端画的就是成品
     - 长按/拖动/懒加载：仍是同一个 <img> 元素，行为不变
   换图时用 object-fit:contain，与原始图一致，不会变形。 */

/* 加载中 / 失败占位：任何情况下都不会白屏 */
.${ROOT_CLASS} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${ROOT_CLASS} .he-reader-state.on{display:flex}
.${ROOT_CLASS} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${ROOT_CLASS} .he-reader-tip{font-size:12px;opacity:.8}
.${ROOT_CLASS} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* 滚动模式的长图流 */
.${ROOT_CLASS} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${ROOT_CLASS}[data-mode="scroll"] .he-reader-stream{display:block}
.${ROOT_CLASS}[data-mode="scroll"] .he-reader-stage{display:none}
.${ROOT_CLASS}[data-mode="scroll"] .he-reader-nav{display:none}
/* 每一页现在是「图片显示盒」：figure 只做流水线容器，尺寸规则全部落在 .he-reader-plate 上。
   译文层挂在 plate 里，所以 plate 的尺寸必须**正好等于图片显示区域** —— 这就是把它从 img 拆出来的原因。 */
.${ROOT_CLASS} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
/* 有原始宽高时由 JS 写 aspect-ratio + data-ar 锁住高度，图片没到也不会从 200px 跳到真实高度（断层的根因） */
.${ROOT_CLASS} .he-reader-page[data-ar]{min-height:0}
.${ROOT_CLASS} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${ROOT_CLASS} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${ROOT_CLASS} .he-reader-plate{position:relative;display:block;margin:auto;container-type:size;line-height:0}
.${ROOT_CLASS} .he-reader-plate > img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;user-select:none;-webkit-user-drag:none}
/* 「翻译中」角标：原图照常显示，只在角落提示一句。绝不能遮挡画面中心，
   也不能参与布局（position:absolute + pointer-events:none），否则换图时会抖一下。 */
.${ROOT_CLASS} .he-reader-trbadge{position:absolute;top:8px;right:8px;z-index:2;pointer-events:none;
  background:rgba(20,26,36,.82);color:#e6ebf2;font-size:12px;line-height:1;
  padding:5px 9px;border-radius:999px;letter-spacing:.04em;
  box-shadow:0 2px 8px rgba(0,0,0,.28);animation:he-trbadge-in .16s ease-out}
/* 缩到很小的页（fit=height 的长条图）上角标会挤占画面，直接藏掉：状态提示不值得破坏观感 */
@media (max-width:520px){.${ROOT_CLASS} .he-reader-trbadge{font-size:11px;padding:4px 7px}}
@keyframes he-trbadge-in{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.${ROOT_CLASS}[data-mode="scroll"][data-fit="width"] .he-reader-plate{width:calc(100% * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* 高度基准用 --he-page-h（已扣掉顶部工具条）而不是 100vh：否则图高比可视区高一截、被裁掉；
   容器允许横向滚动，跨页宽图不再被 overflow:hidden 切掉。 */
.${ROOT_CLASS}[data-mode="scroll"][data-fit="height"] .he-reader-page{overflow-x:auto;overflow-y:hidden;min-height:0}
.${ROOT_CLASS}[data-mode="scroll"][data-fit="height"] .he-reader-plate{height:calc(var(--he-page-h,100vh) * var(--he-zoom));width:calc(var(--he-page-h,100vh) * var(--he-zoom) * var(--he-ar,1))}
.${ROOT_CLASS}[data-mode="scroll"][data-fit="original"] .he-reader-plate{width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* 整页适配（滚动模式）：每页占满一屏（--he-page-h 由 JS 按流容器实测高度写入），
   图片宽高同时受限，一屏正好看完整一页；放大后单页高度跟着长，不会裁切。 */
.${ROOT_CLASS}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${ROOT_CLASS}[data-mode="scroll"][data-fit="page"] .he-reader-plate{width:min(calc(100% * var(--he-zoom)),calc(var(--he-page-h,100vh) * var(--he-zoom) * var(--he-ar,1)));height:auto;aspect-ratio:var(--he-ar,1)}

/* 翻页按钮 */
.${ROOT_CLASS} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${ROOT_CLASS}:hover .he-reader-nav{opacity:1}
.${ROOT_CLASS} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${ROOT_CLASS} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${ROOT_CLASS} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${ROOT_CLASS} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* 边界提示 */
.${ROOT_CLASS} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${ROOT_CLASS} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* 被接管的站点入口（封面 <a> 原本没有 href，默认不可点，这里补上指针样式） */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${ROOT_CLASS} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${ROOT_CLASS} .he-reader-badge{display:none}
}
`;

function ensureStyle(): void {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);
}

// ---------- DOM ----------

function ensureRoot(): HTMLElement {
  ensureStyle();
  if (root) return root;

  const el = document.createElement('div');
  el.className = ROOT_CLASS;
  el.dataset.mode = cfg.mode;
  el.dataset.fit = cfg.fit;
  el.style.setProperty('--he-zoom', String(zoom));
  el.innerHTML = `
    <div class="he-reader-bar">
      <span class="he-reader-badge"></span>
      <span class="he-reader-title"></span>
      <span class="he-reader-count"></span>
      <button class="he-reader-btn zoom-out" type="button" title="缩小 (-)">−</button>
      <button class="he-reader-btn zoom-in" type="button" title="放大 (+)">+</button>
      <button class="he-reader-btn fs" type="button" title="全屏 (F)">⛶</button>
      <button class="he-reader-x" type="button" title="关闭 (Esc)">×</button>
    </div>
    <div class="he-reader-stage">
      <div class="he-reader-plate"><img class="he-reader-img" alt="" decoding="async" /></div>
      <div class="he-reader-state"></div>
    </div>
    <div class="he-reader-stream"></div>
    <button class="he-reader-nav prev" type="button" title="上一页 (←)">‹</button>
    <button class="he-reader-nav next" type="button" title="下一页 (→)">›</button>
    <div class="he-reader-hint" role="status" aria-live="polite"></div>
  `;
  document.body.appendChild(el);
  root = el;

  stage = el.querySelector<HTMLElement>('.he-reader-stage');
  streamEl = el.querySelector<HTMLElement>('.he-reader-stream');
  img = el.querySelector<HTMLImageElement>('.he-reader-img');
  stateEl = el.querySelector<HTMLElement>('.he-reader-state');
  hintEl = el.querySelector<HTMLElement>('.he-reader-hint');

  el.querySelector('.he-reader-x')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeReader();
  });
  el.querySelector('.prev')?.addEventListener('click', (e) => {
    e.stopPropagation();
    step(-1);
  });
  el.querySelector('.next')?.addEventListener('click', (e) => {
    e.stopPropagation();
    step(1);
  });
  el.querySelector('.zoom-in')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setZoom(zoom + ZOOM_STEP);
  });
  el.querySelector('.zoom-out')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setZoom(zoom - ZOOM_STEP);
  });
  el.querySelector('.fs')?.addEventListener('click', (e) => {
    e.stopPropagation();
    void toggleFullscreen();
  });

  if (img) bindImage(img);
  if (stage) bindStage(stage);
  if (streamEl) bindStream(streamEl);

  return el;
}

/** 当前页图片的加载 / 失败回调（只关心「还是不是当前页」） */
function bindImage(el: HTMLImageElement): void {
  el.addEventListener('load', () => {
    if (!root || el.dataset.want !== String(index)) return;
    el.style.visibility = '';
    setState('none');
    // 译文图换上来会再触发一次 load：此时 naturalWidth 是**译文图**的宽度（上传时缩过），
    // 拿它重算 --he-nat-w 会让 fit=original 的页面横向跳一下。原图状态已经量过了，直接跳过。
    if (el.dataset.trans !== '1') applyNaturalSize();
    // 分页模式：尺寸此刻才真的定下来，这时候再换译文图
    void ensureTranslated(el, images[index] ?? '');
    prefetchAround(images, index);
  });
  el.addEventListener('error', () => {
    if (!root || el.dataset.want !== String(index)) return;
    // 藏起破图元素，只显示文字占位
    el.style.visibility = 'hidden';
    const url = images[index] ?? '';
    if (!url) {
      setState('error');
      return;
    }
    // 与滚动模式同一套策略：不限次数，间隔 300ms 起步退避到 5s（用户要求「重试到成功为止」）
    const tried = retryCount.get(url) ?? 0;
    retryCount.set(url, tried + 1);
    const delay = RETRY_STEPS_MS[Math.min(tried, RETRY_STEPS_MS.length - 1)] ?? RETRY_MAX_MS;
    setState('loading');
    // 让占位条带上「已重试 N 次」，否则无限重试看起来就是卡死
    if (stateEl && tried > 0) {
      stateEl.innerHTML = `<div class="he-reader-spin"></div><div>第 ${index + 1} 页加载失败，已重试 ${tried} 次…</div>`;
    }
    clearRetry(url);
    retryTimers.set(
      url,
      window.setTimeout(() => {
        retryTimers.delete(url);
        if (!root || url !== images[index]) return;
        el.dataset.want = '';
        el.dataset.want = String(index);
        el.src = retryUrl(url, tried + 1);
      }, delay)
    );
  });
}

// ---------- 舞台交互（点击 / 滚轮 / 拖拽 / 触摸） ----------

function bindStage(el: HTMLElement): void {
  let downX = 0;
  let downY = 0;
  let downAt = 0;
  let moved = false;
  let dragging = false;
  let startLeft = 0;
  let startTop = 0;

  const canPan = (): boolean => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1;

  el.addEventListener('pointerdown', (e) => {
    suppressClick = false;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as Element | null)?.closest?.('button')) return;
    dragging = true;
    moved = false;
    downX = e.clientX;
    downY = e.clientY;
    downAt = Date.now();
    startLeft = el.scrollLeft;
    startTop = el.scrollTop;
  });

  el.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerType !== 'mouse' || !canPan()) return;
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    if (!moved && Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (!moved) return;
    el.scrollLeft = startLeft - dx;
    el.scrollTop = startTop - dy;
  });

  el.addEventListener('pointercancel', () => {
    dragging = false;
    moved = false;
  });

  el.addEventListener('pointerup', (e) => {
    const wasDragging = dragging;
    dragging = false;
    if (!wasDragging) return;

    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    const quick = Date.now() - downAt < 600;

    if (e.pointerType === 'mouse') {
      // 拖拽平移不算点击翻页
      if (moved) suppressClick = true;
      return;
    }

    // 触摸 / 触控笔：滚动模式交给原生滚动，分页模式支持左右滑与左右半屏点按
    if (cfg.mode !== 'paged') return;
    if (Math.abs(dx) > Math.abs(dy) * 1.2 && Math.abs(dx) > 40 && quick) {
      suppressClick = true;
      step(dx < 0 ? 1 : -1);
      return;
    }
    if (!moved && quick) {
      suppressClick = true;
      const rect = el.getBoundingClientRect();
      step(e.clientX - rect.left < rect.width / 2 ? -1 : 1);
    }
  });

  el.addEventListener('click', (e) => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if ((e.target as Element | null)?.closest?.('button')) return;
    if (stateEl?.classList.contains('err')) {
      retryCurrent();
      return;
    }
    if (cfg.mode !== 'paged') return;
    const rect = el.getBoundingClientRect();
    step(e.clientX - rect.left < rect.width / 2 ? -1 : 1);
  });

  // 滚轮：页面本身能滚就先滚（长页不丢内容），滚到底/顶再翻页
  el.addEventListener(
    'wheel',
    (e) => {
      if (cfg.mode !== 'paged') return;
      const dy = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!dy) return;

      const scrollable = el.scrollHeight > el.clientHeight + 1;
      if (scrollable) {
        const atTop = el.scrollTop <= 0;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        if (dy > 0 && !atBottom) return;
        if (dy < 0 && !atTop) return;
      }

      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelAt < WHEEL_GAP) return;
      lastWheelAt = now;
      step(dy > 0 ? 1 : -1);
    },
    { passive: false }
  );
}

// ---------- 滚动模式 ----------

function bindStream(el: HTMLElement): void {
  el.addEventListener('click', (e) => {
    const fig = (e.target as Element | null)?.closest?.('.he-reader-page') as HTMLElement | null;
    if (!fig || fig.dataset.state !== 'error') return;
    fig.dataset.state = '';
    fig.classList.remove('err');
    fig.querySelector('img')?.remove();
    const ph = fig.querySelector('.he-reader-ph');
    if (ph) ph.textContent = `第 ${Number(fig.dataset.index) + 1} 页`;
    loadScrollPage(fig);
  });

  el.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = window.requestAnimationFrame(() => {
      scrollRaf = 0;
      syncScrollIndex();
    });
  });
}

function observeStream(): void {
  if (!streamEl) return;
  io?.disconnect();
  const ahead = Math.round(600 * clamp(cfg.preload, 1, 50));
  io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        loadScrollPage(en.target as HTMLElement);
      }
    },
    { root: streamEl, rootMargin: `${ahead}px 0px`, threshold: 0 }
  );
  for (const fig of streamEl.querySelectorAll('.he-reader-page')) io.observe(fig);
}

function loadScrollPage(fig: HTMLElement): void {
  const state = fig.dataset.state;
  if (state === 'loaded' || state === 'loading') return;
  const i = Number(fig.dataset.index);
  const url = images[i];
  if (!url) return;

  fig.dataset.state = 'loading';
  const ph = fig.querySelector<HTMLElement>('.he-reader-ph');
  // 详情页已经预热过的页直接走浏览器缓存，不必闪一下「加载中」
  if (ph && !hasWarm(url)) ph.textContent = `第 ${i + 1} 页加载中…`;

  // 重试时这里会再走一遍：上一次失败留下的 plate 里 img 已经被摘掉，但 plate 还挂在 fig 上，
  // 直接再插一个就会一页两个 plate（还会把上一次的「翻译中」角标一起留在画面上）。
  // 所以先清干净再建。
  fig.querySelectorAll('.he-reader-plate').forEach((el) => el.remove());

  // 图片显示盒：尺寸规则全部在 CSS 里按 plate 写，img 只填满它。
  // 译文层就挂在这个 plate 里（百分比定位），所以 plate 必须精确等于图片显示区域。
  const plate = document.createElement('div');
  plate.className = 'he-reader-plate';
  setPlateRatio(plate, i);

  const im = document.createElement('img');
  im.alt = `${title} ${i + 1}`;
  im.decoding = 'async';
  plate.appendChild(im);

  im.addEventListener('load', () => {
    fig.dataset.state = 'loaded';
    rememberLive(i);
    fig.classList.remove('err');
    fig.querySelector('.he-reader-ph')?.remove();
    // 译文图（换过 src 的那次 load）不能用来量尺寸：它的像素尺寸和原图不一定一致，
    // 拿它写 sizes[] / --he-nat-w 会让后续所有页的占位高度跟着错，滚动时整列重排。
    if (im.dataset.trans === '1') return;
    // 已经有站点原始宽高锁好高度了，就别再让图片实测尺寸改一遍盒子（否则滚动中又跳一次）
    if (fig.dataset.ar) {
      delete fig.dataset.ar;
      fig.style.removeProperty('aspect-ratio');
    } else if (cfg.fit !== 'original') {
      // 站点没给尺寸：图到了才知道高度，这里补一次，后续页面才有稳定占位
      const nw = im.naturalWidth || 0;
      const nh = im.naturalHeight || 0;
      if (nw > 0 && nh > 0) sizes[i] = { w: nw, h: nh };
    }
    if (cfg.fit === 'original') {
      const nw = im.naturalWidth || 0;
      if (nw > 0) plate.style.setProperty('--he-nat-w', `${nw}px`);
    }
  });
  im.addEventListener('error', () => {
    im.dataset.trbadge = '0';
    plate.querySelector(':scope > .he-reader-trbadge')?.remove();
    im.remove();
    const tried = retryCount.get(url) ?? 0;
    // 用户要求「重试到成功为止」：不再有次数上限，只是间隔逐步退避到 RETRY_MAX_MS。
    // 兜底是 resetRetries()（换页 / 关浮层）——那之后这一页就不归这次点击管了。
    retryCount.set(url, tried + 1);
    const delay = RETRY_STEPS_MS[Math.min(tried, RETRY_STEPS_MS.length - 1)] ?? RETRY_MAX_MS;
    fig.dataset.state = 'loading';
    fig.classList.remove('err');
    let p = fig.querySelector<HTMLElement>('.he-reader-ph');
    if (!p) {
      p = document.createElement('span');
      p.className = 'he-reader-ph';
      fig.appendChild(p);
    }
    // 无限重试必须把状态写清楚，否则用户会以为卡死了
    p.textContent =
      tried === 0
        ? `第 ${i + 1} 页加载失败，${Math.round(delay / 100) / 10}s 后重试…`
        : `第 ${i + 1} 页加载失败，已重试 ${tried} 次，${Math.round(delay / 100) / 10}s 后再试…`;
    clearRetry(url);
    retryTimers.set(
      url,
      window.setTimeout(() => {
        retryTimers.delete(url);
        fig.dataset.state = '';
        loadScrollPage(fig);
      }, delay)
    );
  });

  const attempt = retryCount.get(url) ?? 0;
  im.src = retryUrl(url, attempt);
  fig.insertBefore(plate, fig.firstChild);
  // 译文一定要等图真的画出来再请求（loading 状态由 img 自己管），
  // 顺便把前后几页一起提交，等用户滚到时已经翻好了
  void ensureTranslated(im, url);
  prefetchAround(images, i);
}

// 千页级长图流：同时在内存里保留的 <img> 数量上限。
// 1000+ 页全量驻留会让解码后的位图吃掉数百 MB，滚动反而更卡，所以只保留当前页附近的窗口，远端页把 img 摘掉、退回占位态（滚回来会重新加载，
// 命中浏览器 HTTP 缓存所以很快）。
const MAX_LIVE_IMGS = 120;
/** 按加载顺序记录已加载页的下标，用于淘汰 */
const livePages: number[] = [];

function rememberLive(i: number): void {
  const at = livePages.indexOf(i);
  if (at >= 0) livePages.splice(at, 1);
  livePages.push(i);
  if (livePages.length <= MAX_LIVE_IMGS) return;

  // 淘汰离当前页最远、且已经离屏足够远的一页
  const keepAhead = Math.max(4, cfg.preload * 3);
  let worstAt = -1;
  let worstDist = -1;
  for (let k = 0; k < livePages.length; k++) {
    const dist = Math.abs(livePages[k] - index);
    if (dist <= keepAhead) continue;
    if (dist > worstDist) {
      worstDist = dist;
      worstAt = k;
    }
  }
  if (worstAt < 0) return;
  const victim = livePages.splice(worstAt, 1)[0];
  unloadScrollPage(victim);
}

function unloadScrollPage(i: number): void {
  const fig = streamEl?.querySelector<HTMLElement>(`.he-reader-page[data-index="${i}"]`);
  if (!fig) return;
  if (fig.dataset.state !== 'loaded') return;
  // 摘掉 img 后高度会塌回 200px，把比例补回去，否则下方所有页的 offsetTop 一起变、滚动位置漂移
  applyAspect(fig, i);
  fig.querySelector('.he-reader-plate')?.remove();
  fig.dataset.state = '';
  if (!fig.querySelector('.he-reader-ph')) {
    const ph = document.createElement('span');
    ph.className = 'he-reader-ph';
    ph.textContent = `第 ${i + 1} 页`;
    fig.appendChild(ph);
  }
}

/** 首屏附近主动取图，不依赖 IntersectionObserver 首次回调的时序 */
function loadNearbyScrollPages(center: number): void {
  if (!streamEl) return;
  const span = Math.max(1, Math.round(clamp(cfg.preload, 1, 50)));
  for (let d = -span; d <= span; d++) {
    const fig = streamEl.querySelector<HTMLElement>(`.he-reader-page[data-index="${center + d}"]`);
    if (fig) loadScrollPage(fig);
  }
}

function buildStream(): void {
  if (!streamEl) return;
  const keep = index;
  io?.disconnect();
  io = null;

  // 同一份图集重复应用配置时不必重建 DOM，只对齐位置即可
  if (images.length > 0 && streamEl.children.length === images.length) {
    // 换了作品但页数恰好相同时 DOM 会复用，比例必须按新尺寸重刷，否则沿用上一部的
    for (const fig of streamEl.querySelectorAll<HTMLElement>('.he-reader-page')) {
      applyAspect(fig, Number(fig.dataset.index));
    }
    observeStream();
    const cur = streamEl.querySelector<HTMLElement>(`.he-reader-page[data-index="${keep}"]`);
    if (cur) streamEl.scrollTop = Math.max(0, cur.offsetTop - 8);
    loadNearbyScrollPages(keep);
    return;
  }

  streamEl.innerHTML = '';
  livePages.length = 0;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < images.length; i++) {
    const fig = document.createElement('figure');
    fig.className = 'he-reader-page';
    fig.dataset.index = String(i);
    // 建 DOM 时就锁高度：懒加载是滚到附近才取图，不预留就会在取到图那一刻整条流跳高
    applyAspect(fig, i);
    const ph = document.createElement('span');
    ph.className = 'he-reader-ph';
    ph.textContent = `第 ${i + 1} 页`;
    fig.appendChild(ph);
    frag.appendChild(fig);
  }
  streamEl.appendChild(frag);
  observeStream();

  window.requestAnimationFrame(() => {
    if (!streamEl) return;
    const fig = streamEl.querySelector<HTMLElement>(`.he-reader-page[data-index="${keep}"]`);
    if (fig) streamEl.scrollTop = Math.max(0, fig.offsetTop - 8);
    loadNearbyScrollPages(keep);
  });
}

/** 滚动模式下用视口中线推算当前页，仅用于顶部计数 */
function syncScrollIndex(): void {
  if (!streamEl || cfg.mode !== 'scroll') return;
  if (Date.now() < scrollLockUntil) return;
  const figs = streamEl.children;
  const n = figs.length;
  if (n === 0) return;

  const mid = streamEl.scrollTop + streamEl.clientHeight / 2;
  // offsetTop 随 data-index 单调递增，用二分代替线性扫描：1000+ 页时每帧读上千次 offsetTop 会反复强制重排，这是千页卡顿的主因之一。
  let lo = 0;
  let hi = n - 1;
  let best = 0;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    const f = figs[m] as HTMLElement;
    if (f.offsetTop <= mid) {
      best = m;
      lo = m + 1;
    } else {
      hi = m - 1;
    }
  }

  if (best !== index) {
    index = best;
    updateBar();
  }
}

/** frac>0 时按页内相对位置还原（resize 锚定用）；否则对齐页首，与翻页行为一致 */
function scrollToIndex(frac = 0): void {
  if (!streamEl) return;
  const fig = streamEl.querySelector<HTMLElement>(`.he-reader-page[data-index="${index}"]`);
  if (!fig) return;
  scrollLockUntil = Date.now() + 160;
  const next = frac > 0 ? fig.offsetTop + frac * fig.offsetHeight : Math.max(0, fig.offsetTop - 8);
  if (Math.abs(streamEl.scrollTop - next) > 4) streamEl.scrollTop = next;
}

// ---------- 分页渲染 ----------

function setState(kind: PagedState): void {
  if (!stateEl) return;
  stateEl.classList.toggle('on', kind !== 'none');
  stateEl.classList.toggle('err', kind === 'error');
  if (kind === 'loading') {
    stateEl.innerHTML = '<div class="he-reader-spin"></div><div>加载中…</div>';
  } else if (kind === 'error') {
    stateEl.innerHTML = `<div>第 ${index + 1} 页加载失败</div><div class="he-reader-tip">点击重试 · 请检查网络或原作是否被删除</div>`;
  } else {
    stateEl.innerHTML = '';
  }
}

function applyNaturalSize(): void {
  if (!root || !img || cfg.fit !== 'original') return;
  const w = img.naturalWidth || 0;
  if (w > 0) root.style.setProperty('--he-nat-w', `${w}px`);
}

// 把「一屏可用高度」写进 --he-page-h，供 fit=page / fit=height 使用。
// 用长图流容器的实测高度而不是 100vh：浮层顶部有工具条，100vh 会让单页超出一屏，正是「单页显示不全」的成因。
function syncPageHeight(): void {
  if (!root) return;
  const h = streamEl?.clientHeight || stage?.clientHeight || window.innerHeight;
  if (h > 0) root.style.setProperty('--he-page-h', `${Math.round(h)}px`);
}

/** 当前可视宽度：visualViewport 才是手机上的真实值（地址栏收起时它和 innerWidth 会短暂不一致） */
function viewWidth(): number {
  return Math.round(window.visualViewport?.width || window.innerWidth || 0);
}

/** 给一页写上宽高比；站点没给尺寸时清掉，别把上一部作品的旧值留在 DOM 上。
 *  只有「以宽度为准」的高度是由宽度推出来的，其余适配（高度/原始/整页）写死比例反而会裁图，故不锁。 */
/** 把某一页的宽高比写到它的 plate 上（CSS 用 var(--he-ar) 算宽高）。
 *  拿不到尺寸就移除，避免沿用上一部作品的比例。 */
function setPlateRatio(plate: HTMLElement, i: number): void {
  const s = sizes[i];
  if (s && s.w > 0 && s.h > 0) plate.style.setProperty('--he-ar', String(s.w / s.h));
  else plate.style.removeProperty('--he-ar');
}

function applyAspect(fig: HTMLElement, i: number): void {
  const s = sizes[i];
  if (cfg.fit !== 'width' || !s || s.w <= 0 || s.h <= 0) {
    if (fig.dataset.ar) {
      delete fig.dataset.ar;
      fig.style.removeProperty('aspect-ratio');
    }
    return;
  }
  fig.dataset.ar = '1';
  // 乘上缩放：宽度适配下图片宽是 100%*zoom，比例不跟着放大会把放大后的图裁掉
  fig.style.aspectRatio = `${s.w} / ${s.h * zoom}`;
  // plate 自己的比例是不含 zoom 的裸比值：它的宽已经按 zoom 算过了，再乘一次就重复了
  const plate = fig.querySelector<HTMLElement>('.he-reader-plate');
  if (plate) setPlateRatio(plate, i);
}

function renderPaged(): void {
  if (!root || !img) return;
  if (index < 0 || index >= images.length) return;

  const url = images[index];
  img.dataset.want = String(index);
  img.alt = `${title} ${index + 1}`;
  root.style.setProperty('--he-nat-w', '100%');

  const already = img.getAttribute('src') === url && img.complete && img.naturalWidth > 0;
  if (already) {
    setState('none');
    applyNaturalSize();
  } else {
    setState('loading');
    img.src = url;
  }

  // plate 的宽高比要先写好，否则图没到之前 plate 是 0 高，译文层百分比全落到 0 上
  const plate = stage?.querySelector<HTMLElement>('.he-reader-plate');
  if (plate) {
    setPlateRatio(plate, index);
    if (already) void ensureTranslated(img, url);
  }

  if (stage) {
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }
  updateBar();
  preloadAround(index);
}

function retryCurrent(): void {
  if (!img) return;
  const url = images[index] ?? '';
  // 手动点重试等于「再给一次完整机会」：清零计数并从无参数 URL 重新要
  retryCount.delete(url);
  clearRetry(url);
  img.removeAttribute('src');
  img.dataset.want = '';
  setState('loading');
  img.dataset.want = String(index);
  img.src = url;
}

// ---------- 预加载 ----------

function preloadAround(center: number): void {
  if (!root) return;
  const n = clamp(cfg.preload, 1, 50);
  for (let d = 1; d <= n; d++) {
    for (const p of [center + d, center - d]) {
      if (p < 0 || p >= images.length) continue;
      const url = images[p];
      if (!url || preloaded.has(url)) continue;
      const im = new Image();
      im.decoding = 'async';
      im.src = url;
      preloaded.set(url, im);
    }
  }
  // 只保留最近的一批，避免长作品把内存堆满
  while (preloaded.size > PRELOAD_CACHE_MAX) {
    const first = preloaded.keys().next();
    if (first.done) break;
    preloaded.delete(first.value);
  }
}

// ---------- 顶栏 / 提示 ----------

function updateBar(): void {
  if (!root) return;
  const count = root.querySelector('.he-reader-count');
  if (count) count.textContent = `${index + 1} / ${images.length}`;

  const t = root.querySelector('.he-reader-title');
  if (t) t.textContent = title;

  const badge = root.querySelector('.he-reader-badge');
  if (badge) {
    const fitLabel =
      cfg.fit === 'page' ? '整页' : cfg.fit === 'width' ? '宽度' : cfg.fit === 'height' ? '高度' : '原始';
    let text = `${cfg.mode === 'paged' ? '分页' : '滚动'} · ${fitLabel} · ${Math.round(zoom * 100)}%`;
    // 图片翻译开着时把「按哪种语言在翻 / 跳过了」写进顶栏：
    // 中文作品被跳过时页面本来就不会有任何变化，不写出来用户会一直等译文
    if (transImageEnabled()) {
      const plan = transImagePlan();
      text += ' · 图文 ' + (plan.skip ? '跳过' : plan.label);
    }
    badge.textContent = text;
  }

  const prev = root.querySelector<HTMLButtonElement>('.he-reader-nav.prev');
  const next = root.querySelector<HTMLButtonElement>('.he-reader-nav.next');
  if (prev) prev.disabled = index <= 0;
  if (next) next.disabled = index >= images.length - 1;
}

function hint(msg: string): void {
  if (!hintEl) return;
  hintEl.textContent = msg;
  hintEl.classList.add('on');
  window.clearTimeout(hintTimer);
  hintTimer = window.setTimeout(() => hintEl?.classList.remove('on'), 1200);
}

// ---------- 导航 / 缩放 / 全屏 ----------

function gotoPage(next: number, silent = false): boolean {
  if (images.length === 0) return false;
  const target = clamp(next, 0, images.length - 1);
  if (target === index) {
    if (!silent) hint(next <= 0 ? '已经是第一页' : '已经是最后一页');
    return false;
  }
  index = target;
  if (cfg.mode === 'scroll') {
    scrollToIndex();
    updateBar();
    loadNearbyScrollPages(index);
  } else {
    renderPaged();
  }
  return true;
}

function step(delta: number): void {
  gotoPage(index + delta);
}

function setZoom(next: number): void {
  const z = clamp(Math.round(next * 10) / 10, ZOOM_MIN, ZOOM_MAX);
  if (z === zoom) {
    if (next > ZOOM_MAX) hint('最大 4 倍');
    else if (next < ZOOM_MIN) hint('最小 0.5 倍');
    return;
  }
  zoom = z;
  root?.style.setProperty('--he-zoom', String(zoom));
  // 宽度适配的占位高度含 zoom，缩放后必须重刷，否则放大即裁切
  if (cfg.mode === 'scroll' && cfg.fit === 'width' && streamEl) {
    for (const fig of streamEl.querySelectorAll<HTMLElement>('.he-reader-page')) {
      applyAspect(fig, Number(fig.dataset.index));
    }
  }
  // 滚动模式的 original 尺寸是 plate 上的 px 变量，需要逐张重算（译文层不动：cqh 自动跟随）
  if (cfg.mode === 'scroll' && cfg.fit === 'original' && streamEl) {
    for (const fig of streamEl.querySelectorAll<HTMLElement>('.he-reader-page')) {
      const plate = fig.querySelector<HTMLElement>('.he-reader-plate');
      if (!plate) continue;
      const nw = sizes[Number(fig.dataset.index)]?.w ?? 0;
      if (nw > 0) plate.style.setProperty('--he-nat-w', `${Math.round(nw * zoom)}px`);
    }
  }
  updateBar();
}

async function toggleFullscreen(): Promise<void> {
  const el = root;
  if (!el) return;
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await el.requestFullscreen();
    }
  } catch {
    hint('当前环境不允许全屏');
  }
}

// ---------- 配置 ----------

/** 已经提示过「这本书按语言跳过」的文案，避免每次刷新设置都弹一遍 */
let skipHinted = '';

function applyCfg(): void {
  if (!root) return;
  root.dataset.mode = cfg.mode;
  root.dataset.fit = cfg.fit;
  root.style.setProperty('--he-zoom', String(zoom));
  if (cfg.mode === 'scroll') {
    buildStream();
  } else {
    renderPaged();
  }
  syncPageHeight();
  if (cfg.mode === 'scroll' && streamEl) {
    for (const fig of streamEl.querySelectorAll<HTMLElement>('.he-reader-page')) {
      applyAspect(fig, Number(fig.dataset.index));
    }
  }
  updateBar();
}

async function refreshCfg(): Promise<void> {
  try {
    const s = await loadSettings();
    cfg = {
      mode: s.reader.mode === 'scroll' ? 'scroll' : 'paged',
      fit: s.reader.fit,
      preload: clamp(Number(s.reader.preload) || 10, 1, 50),
      shortcuts: !!s.reader.shortcuts,
    };
    // 图片翻译的配置与阅读器分开传：transimage 需要知道「开没开」「上传长边」「预取窗口」，
    // 但它不属于 reader 段（那一段全是显示适配），所以单独一条通道
    const before = transImageEnabled();
    const nextTo = s.translate.target === 'zh-Hant' ? 'zh-CHT' : s.translate.target === 'en' ? 'en' : 'zh-CHS';
    // langMode：'gallery' = 按画廊语言 tag 决定（含「中文跳过 / 无语言走 auto / 不支持则跳过」）；
    // 其余是用户强制指定。目标语言直接复用 translate.target 的三档。
    const langChanged = setTransImageCfg({
      enabled: s.translate.image === true,
      maxEdge: clamp(Number(s.translate.imageMaxEdge) || 1568, 512, 4096),
      prefetch: clamp(Number(s.translate.imagePrefetch) || 6, 0, 20),
      langMode: s.translate.imageFrom ?? 'gallery',
      to: nextTo,
    });
    // 刚打开开关时，当前已经加载出来的页不会自动重跑（它们的 load 早就过去了）。
    // 不补这一次，用户会以为「开了没用，要翻页才生效」—— 实测踩过。
    // 打开开关、或改了源/目标语言，都要把已经加载出来的页重新提交一次
    if ((!before && s.translate.image === true) || (before && langChanged)) retranslateLoaded();
    // 按语言 tag 判定不翻译时，明确说一句原因（否则用户只会看到「开了但一点没变」）
    if (s.translate.image === true) {
      const plan = transImagePlan();
      if (plan.skip && skipHinted !== plan.skip) {
        skipHinted = plan.skip;
        hint(plan.skip);
      }
      if (!plan.skip) skipHinted = '';
    }
  } catch {
    /* 读不到设置就沿用缓存 */
  }
  if (root) applyCfg();
}

/** 把当前已经加载的页补翻一遍（开关刚打开 / 上传尺寸刚改时用） */
function retranslateLoaded(): void {
  if (!root) return;
  for (const fig of root.querySelectorAll<HTMLElement>('.he-reader-page')) {
    const i = Number(fig.dataset.index);
    const el = fig.querySelector<HTMLImageElement>('.he-reader-plate img');
    if (el && images[i]) void ensureTranslated(el, images[i]);
  }
  const cur = stage?.querySelector<HTMLImageElement>('.he-reader-plate img');
  if (cur && images[index]) void ensureTranslated(cur, images[index]);
  prefetchAround(images, index);
}

// ---------- 生命周期 ----------

export function closeReader(): void {
  if (onKey) {
    window.removeEventListener('keydown', onKey, true);
    onKey = null;
  }
  if (onStore) {
    try {
      chrome.storage.onChanged.removeListener(onStore);
    } catch {
      /* 扩展上下文失效时忽略 */
    }
    onStore = null;
  }
  io?.disconnect();
  io = null;
  window.clearTimeout(hintTimer);
  hintTimer = 0;
  if (scrollRaf) {
    window.cancelAnimationFrame(scrollRaf);
    scrollRaf = 0;
  }
  if (onResize) {
    window.removeEventListener('resize', onResize);
    onResize = null;
  }
  if (onVVResize) {
    window.visualViewport?.removeEventListener('resize', onVVResize);
    onVVResize = null;
  }
  window.clearTimeout(resizeTimer);
  resizeTimer = 0;
  preloaded.clear();
  livePages.length = 0;
  resetRetries();
  // 译文层随浮层一起走：不清的话下次打开会在旧 plate 上残留（plate 已经不在 DOM 里，但 map 还会说 done）
  resetTransImage();

  root?.remove();
  root = null;
  stage = null;
  streamEl = null;
  img = null;
  stateEl = null;
  hintEl = null;

  images = [];
  sizes = [];
  index = 0;
  title = '';
  lastViewW = 0;
  suppressClick = false;
  lastWheelAt = 0;

  document.documentElement.classList.remove('he-reading');
  if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
}

export function openReader(g: GalleryData, startAt = 0): void {
  // 保留原始 file 对象：尺寸只在打开时取一次，之后 images / sizes 同下标一一对应
  const picked = g.files.filter((f) => f.url);
  const list = picked.map((f) => f.url);
  if (list.length === 0) return;

  images = list;
  sizes = picked.map((f) =>
    f.width && f.height && f.width > 0 && f.height > 0 ? { w: f.width, h: f.height } : undefined
  );
  title = g.title;
  // 图片翻译按画廊的语言 tag 决定参数：这一步必须在 applyCfg/refreshCfg 之前，
  // 否则首批 ensureTranslated 会先用上一本书的语言发出去
  setGalleryLang(g.language);
  index = clamp(startAt, 0, list.length - 1);
  // 换作品：上一部作品的重试计数不该带到这一部上
  resetRetries();

  const el = ensureRoot();
  el.classList.add('on');
  document.documentElement.classList.add('he-reading');

  // 打开时按最新设置渲染，之后异步补一次刷新（storage 读取是异步的）
  lastViewW = viewWidth();
  applyCfg();
  void refreshCfg();

  if (!onKey) {
    onKey = (e: KeyboardEvent) => {
      if (!root) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;

      // Esc 永远可用，不能被 shortcuts 关掉，否则有卡死的风险
      if (e.key === 'Escape') {
        e.preventDefault();
        closeReader();
        return;
      }
      if (!cfg.shortcuts) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          if (cfg.mode === 'scroll') streamEl?.scrollBy({ top: window.innerHeight * 0.9 });
          else step(1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          if (cfg.mode === 'scroll') streamEl?.scrollBy({ top: -window.innerHeight * 0.9 });
          else step(-1);
          break;
        case 'Home':
          e.preventDefault();
          gotoPage(0);
          break;
        case 'End':
          e.preventDefault();
          gotoPage(images.length - 1);
          break;
        case '+':
        case '=':
          e.preventDefault();
          setZoom(zoom + ZOOM_STEP);
          break;
        case '-':
        case '_':
          e.preventDefault();
          setZoom(zoom - ZOOM_STEP);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          void toggleFullscreen();
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', onKey, true);
  }

  if (!onStore) {
    onStore = (changes, area) => {
      if (area !== 'local' || !changes.settings || !root) return;
      void refreshCfg();
    };
    try {
      chrome.storage.onChanged.addListener(onStore);
    } catch {
      onStore = null;
    }
  }

  if (!onResize) {
    // 先按宽度定锚点：resize 后各页高度会变，只有把「当前页顶部」重新滚回去，手指下的内容才不会漂走
    onResize = () => {
      if (!root) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = 0;
        if (!root) return;
        const w = viewWidth();
        // 宽度没变就是地址栏在伸缩（安卓常态）：重排只会把当前位置顶跑，直接忽略
        const changed = Math.abs(w - lastViewW) > 1;
        lastViewW = w;
        if (!changed) return;
        // 先记下页内相对位置：宽度变了每页高度都会变，只对齐页首会让长页里的位置直接丢
        const fig = streamEl?.querySelector<HTMLElement>(`.he-reader-page[data-index="${index}"]`);
        const frac =
          fig && fig.offsetHeight > 0
            ? clamp((streamEl!.scrollTop - fig.offsetTop) / fig.offsetHeight, 0, 1)
            : 0;
        syncPageHeight();
        if (cfg.mode === 'scroll') scrollToIndex(frac);
      }, 150);
    };
    window.addEventListener('resize', onResize);
    // visualViewport 比 window.resize 更早更准地反映地址栏收放，有就追一份
    if (window.visualViewport) {
      onVVResize = onResize;
      window.visualViewport.addEventListener('resize', onVVResize);
    }
  }
}

export function isReaderOpen(): boolean {
  return root != null;
}

// ---------- 接管站点「在线阅读」入口 ----------

/** 入口选择器与页码推算都放在 shared：`guard.ts` 在 document_start 就要用同一份，
 *  但不能为了一个常量 import 整个阅读器。 */
const ENTRY_SELECTOR = READER_ENTRY_SELECTOR;

/**
 * 接管站点「在线阅读」入口。必须用 document 捕获阶段，
 * 否则站点的冒泡阶段处理函数会先执行并直接改 location。
 *
 * v0.6.4 改成「先拦再问」：
 *  - 命中入口就**无条件** preventDefault + stopPropagation —— 哪怕 gallery 还没到。
 *    以前这里拿不到 gallery 就 `return`，站点原生跳转照走，于是「有时加载到原生阅读」。
 *  - 拿不到数据就去 `requestGallery(1500)` 要一次（会 postMessage 让探针立刻重发）；
 *    1500ms 还没拿到才退回原生跳转 —— 宁可跳原生，也不能让点击静默失效。
 */
let docHooked = false;
/** main() 注入的取数函数（避免这里 import 整个 index.tsx 造成循环依赖） */
let galleryGetter: (() => Promise<GalleryData | null>) | null = null;

export function setGalleryGetter(fn: () => Promise<GalleryData | null>): void {
  galleryGetter = fn;
}

/** 已经有一次 pending 的点击在等数据时的去重标记，避免连点堆出多个定时器 */
let pendingClick = false;

async function handleEntryClick(a: HTMLAnchorElement): Promise<void> {
  if (pendingClick) return;
  pendingClick = true;
  try {
    let g: GalleryData | null | undefined = (window as unknown as { __heGallery?: GalleryData }).__heGallery;
    if (!g || g.files.length === 0) {
      if (galleryGetter) {
        g = await galleryGetter();
      } else {
        // guard 存下的 pending 点击可能在 setGalleryGetter 之前就到这里（两者都在模块顶层执行，
        // 顺序稍一错开就会拿到 null，然后直接退回原生 —— 那正是「有时加载到原生阅读」）。这里等一小会儿，给主脚本把取数函数接上。
        g = await new Promise<GalleryData | null>((resolve) => {
          const started = Date.now();
          const timer = window.setInterval(() => {
            const now = (window as unknown as { __heGallery?: GalleryData }).__heGallery;
            if (now && now.files.length > 0) {
              window.clearInterval(timer);
              resolve(now);
            } else if (galleryGetter) {
              window.clearInterval(timer);
              resolve(null);
              void galleryGetter().then(resolve);
            } else if (Date.now() - started > 1500) {
              window.clearInterval(timer);
              resolve(null);
            }
          }, 50);
        });
      }
    }
    if (g && g.files.length > 0) {
      openReader(g, entryStartIndex(a));
      return;
    }
    // 数据真的拿不到：退回站点原生阅读页，绝不静默吞掉这次点击
    const href = a.getAttribute('href');
    if (href) location.href = href;
  } finally {
    pendingClick = false;
  }
}

/** 排障观测点：手机上「点缩略图没接管」时，先看 dataset.heReaderLast 停在哪一步。
 *  只写一次字符串，开销可以忽略；比让用户翻控制台现实得多。 */
function noteLast(v: string): void {
  try {
    document.documentElement.dataset.heReaderLast = v;
  } catch {
    /* 文档还没 element 时忽略 */
  }
  // 点完往往就是一次导航，dataset 会随页面一起没了；sessionStorage 才留得住。
  try {
    sessionStorage.setItem('heReaderLast', v);
  } catch {
    /* 隐私模式下 storage 可能不可用 */
  }
}

function onDocClick(e: MouseEvent): void {
  if (!enabledReader) return;
  // 只处理左键主点击；中键 / Ctrl+click 交给浏览器开新标签
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const target = e.target as Element | null;
  const a = target?.closest?.(ENTRY_SELECTOR) as HTMLAnchorElement | null;
  if (!a) return;
  // 分页条（详情页缩略图网格的 1/2/3/4）不是阅读入口，必须放行给站点自己翻页
  if (isPagerAnchor(a)) {
    noteLast('pager:' + (a.closest('.simplePagerNav') ? 'nav' : 'other'));
    return;
  }
  noteLast('hit:' + (a.getAttribute('href') ?? ''));
  // 先拦下来：这一步不能有条件，否则站点会在冒泡阶段把 location 改掉
  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();
  void handleEntryClick(a);
}

let enabledReader = false;

/** 探针是否已经把画廊数据送过来了（只用于观测标记，不再决定是否拦截） */
function hasGallery(): boolean {
  const g = (window as unknown as { __heGallery?: GalleryData }).__heGallery;
  return !!g && g.files.length > 0;
}

// 主脚本就绪后正式接管。与 `guard.ts`（document_start 注入）的交接：guard 在主脚本还不存在时先无条件拦下一次点击、
// 把节点存进 `window.__heReaderGuard.pending`。
// 这里接管时先置 `mainReady`（guard 立刻退场），再把那次 pending 的点击补上 —— 否则用户点了没反应，比跳原生还糟。
export function primeReaderHook(): void {
  enabledReader = DEFAULT_SETTINGS.enhance.readerOverlay;
  const guard = (window as unknown as { __heReaderGuard?: { mainReady?: boolean; pending?: { el: HTMLAnchorElement } } })
    .__heReaderGuard;
  if (guard) {
    guard.mainReady = true;
    const pending = guard.pending;
    guard.pending = undefined;
    if (pending?.el) void handleEntryClick(pending.el);
  }
  if (docHooked) return;
  document.addEventListener('click', onDocClick, true);
  docHooked = true;
  void refreshCfg();
}

export function hookReadOnline(on: boolean): void {
  enabledReader = on;
  if (!docHooked) {
    document.addEventListener('click', onDocClick, true);
    docHooked = true;
    // 预热设置，点击时能立刻按用户配置渲染
    void refreshCfg();
  }
  if (!on && root) closeReader();
  // 标记只用于自动化断言与鼠标指针样式：
  //  - `data-he-reader-hooked` = 接管生效且数据已就位
  //  - `data-he-reader-pending` = 接管生效但数据还在路上（CSS 给 progress 光标）
  const ready = on && hasGallery();
  for (const a of document.querySelectorAll<HTMLAnchorElement>(ENTRY_SELECTOR)) {
    // 分页条不归我们管：既不标「已接管」，也别给它 progress 光标
    if (isPagerAnchor(a)) continue;
    if (ready) a.dataset.heReaderHooked = '1';
    else delete a.dataset.heReaderHooked;
    if (on && !ready) a.dataset.heReaderPending = '1';
    else delete a.dataset.heReaderPending;
  }
}