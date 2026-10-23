/**
 * 滚轮快滑自动翻页（对齐 567226 的交互）
 * 只在底部翻页条进入视口时生效：连续两次快速下滑 → 跳到下一页。
 */
const FAST_MS = 300;
const RESET_MS = 600;
const MIN_COUNT = 2;

let enabled = false;
let installed = false;
let processing = false;
let lastTime = 0;
let fastCount = 0;
let resetTimer = 0;

function currentPageItem(box: Element): HTMLElement | null {
  const items = [...box.querySelectorAll<HTMLElement>('ul > li')];
  return items.find((li) => !li.querySelector('a') && /^\d+$/.test((li.textContent ?? '').trim())) ?? null;
}

function nextPageHref(box: Element): string | null {
  const cur = currentPageItem(box);
  if (!cur) return null;
  const items = [...box.querySelectorAll<HTMLElement>('ul > li')];
  const start = items.indexOf(cur) + 1;
  for (let i = start; i < items.length; i++) {
    const a = items[i].querySelector<HTMLAnchorElement>('a');
    if (a?.href) return a.href;
  }
  return null;
}

function goNext(): void {
  const box = document.querySelector('.page-container:not(.page-top)');
  if (!box) return;
  const href = nextPageHref(box);
  if (!href || href === location.href) return;

  processing = true;
  location.href = href;
  window.setTimeout(() => {
    processing = false;
  }, 1500);
}

function onWheel(e: WheelEvent): void {
  if (!enabled || processing || e.deltaY <= 0) return;

  const box = document.querySelector('.page-container:not(.page-top)');
  if (!box) return;
  const r = box.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) return;

  const now = Date.now();
  fastCount = now - lastTime < FAST_MS ? fastCount + 1 : 0;
  lastTime = now;

  window.clearTimeout(resetTimer);
  resetTimer = window.setTimeout(() => {
    fastCount = 0;
  }, RESET_MS);

  if (fastCount >= MIN_COUNT - 1) {
    fastCount = 0;
    goNext();
  }
}

export function initWheelNav(): void {
  if (installed) return;
  installed = true;
  window.addEventListener('wheel', onWheel, { passive: true });
}

export function setWheelNav(on: boolean): void {
  enabled = on;
}
