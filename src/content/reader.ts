/**
 * 在线阅读浮层：接管画廊页的「在线阅读」，用扩展自己的图片 URL 直接翻页，
 * 不跳转 /reader/ 页面，也就没有站点那套 calc(100% - 41px) 的布局问题。
 */
import type { GalleryData } from '../shared/types';

const ROOT_CLASS = 'he-reader';
const PRELOAD = 2;

let root: HTMLElement | null = null;
let images: string[] = [];
let index = 0;
let title = '';
let onKey: ((e: KeyboardEvent) => void) | null = null;

function ensureRoot(): HTMLElement {
  if (root) return root;

  const el = document.createElement('div');
  el.className = ROOT_CLASS;
  el.innerHTML = `
    <div class="he-reader-bar">
      <span class="he-reader-title"></span>
      <span class="he-reader-count"></span>
      <button class="he-reader-x" type="button" title="关闭 (Esc)">×</button>
    </div>
    <div class="he-reader-stage">
      <img class="he-reader-img" alt="" />
    </div>
    <button class="he-reader-nav prev" type="button" title="上一页 (←)">‹</button>
    <button class="he-reader-nav next" type="button" title="下一页 (→)">›</button>
  `;
  document.body.appendChild(el);
  root = el;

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
  // 点击画面左右两侧翻页，中间不响应
  el.querySelector('.he-reader-stage')?.addEventListener('click', (e) => {
    const target = e.currentTarget as HTMLElement;
    const x = (e as MouseEvent).clientX - target.getBoundingClientRect().left;
    step(x < target.clientWidth / 2 ? -1 : 1);
  });

  return el;
}

function preload(): void {
  for (let i = index - 1; i <= index + PRELOAD; i++) {
    if (i < 0 || i >= images.length || i === index) continue;
    const img = new Image();
    img.src = images[i];
  }
}

function render(): void {
  if (!root) return;
  const img = root.querySelector<HTMLImageElement>('.he-reader-img');
  if (img) {
    img.src = images[index];
    img.alt = `${title} ${index + 1}`;
  }
  const count = root.querySelector('.he-reader-count');
  if (count) count.textContent = `${index + 1} / ${images.length}`;
  const titleEl = root.querySelector('.he-reader-title');
  if (titleEl) titleEl.textContent = title;

  const prev = root.querySelector<HTMLButtonElement>('.he-reader-nav.prev');
  const next = root.querySelector<HTMLButtonElement>('.he-reader-nav.next');
  if (prev) prev.disabled = index <= 0;
  if (next) next.disabled = index >= images.length - 1;

  preload();
}

function step(delta: number): void {
  const next = Math.min(Math.max(index + delta, 0), images.length - 1);
  if (next === index) return;
  index = next;
  render();
}

export function closeReader(): void {
  root?.remove();
  root = null;
  images = [];
  index = 0;
  if (onKey) {
    window.removeEventListener('keydown', onKey, true);
    onKey = null;
  }
  document.documentElement.classList.remove('he-reading');
}

export function openReader(g: GalleryData, startAt = 0): void {
  const list = g.files.map((f) => f.url).filter(Boolean);
  if (list.length === 0) return;

  images = list;
  index = Math.min(Math.max(startAt, 0), list.length - 1);
  title = g.title;

  const el = ensureRoot();
  el.classList.add('on');
  document.documentElement.classList.add('he-reading');
  render();

  if (!onKey) {
    onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeReader();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        index = 0;
        render();
      } else if (e.key === 'End') {
        e.preventDefault();
        index = images.length - 1;
        render();
      }
    };
    window.addEventListener('keydown', onKey, true);
  }
}

export function isReaderOpen(): boolean {
  return root != null;
}

/** 接管站点「在线阅读」入口。必须用 document 捕获阶段，
 *  否则站点的冒泡阶段处理函数会先执行并直接改 location。 */
let docHooked = false;

function onDocClick(e: MouseEvent): void {
  if (!enabledReader) return;
  const target = e.target as Element | null;
  const a = target?.closest?.('a[href*="/reader/"], #read-online-button');
  if (!a) return;
  const g = (window as unknown as { __heGallery?: GalleryData }).__heGallery;
  if (!g || g.files.length === 0) return;
  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();
  openReader(g);
}

let enabledReader = false;

export function hookReadOnline(on: boolean): void {
  enabledReader = on;
  if (!docHooked) {
    document.addEventListener('click', onDocClick, true);
    docHooked = true;
  }
  // 标记只用于自动化断言，便于确认接管开关已生效
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href*="/reader/"], #read-online-button')) {
    if (on) a.dataset.heReaderHooked = '1';
    else delete a.dataset.heReaderHooked;
  }
}


