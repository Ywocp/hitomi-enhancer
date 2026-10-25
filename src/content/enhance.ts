import type { GalleryData, Settings } from '../shared/types';
import { scheduleRefilter } from './filter';

const GID_RE = /-(\d+)\.html$/;

const FOLD_LISTS = '.relatedtags ul, .artist-list ul, .series-list ul';

/** 展开被隐藏的标签（`hidden-list-item` 由站点写，这里只摘 class 并记一笔，方便收回） */
function unfold(ul: HTMLUListElement): number {
  const list = ul.querySelectorAll<HTMLElement>('li.hidden-list-item');
  list.forEach((li) => {
    li.classList.remove('hidden-list-item');
    li.dataset.heWasHidden = '1';
  });
  return list.length;
}

function refold(ul: HTMLUListElement): void {
  ul.querySelectorAll<HTMLElement>('li[data-he-was-hidden]').forEach((li) => {
    li.classList.add('hidden-list-item');
    delete li.dataset.heWasHidden;
  });
}

/**
 * 接管站点的「...」折叠。
 *
 * 两种模式：
 * - `on=true`（设置里「展开被省略的标签」开着）：**直接把隐藏项摊开**，不再生成按钮。
 *   以前这里只建按钮不展开，于是开关打开后页面上仍是一排「展开 +N」，等于没生效。
 * - `on=false`：建一个可点击的展开/收起按钮。
 *
 * 站点自己在第 11 个标签起就打 `hidden-list-item`，所以「有没有真的藏东西」看这个
 * class 的数量就够了。**没有任何隐藏项时不生成按钮** —— 用户看到的「标签没超过 10 个
 * 却出现展开标记」就是旧代码只看「有没有 `...`」造成的：站点偶尔会给个 `...` 但实际
 * 没藏内容。
 */
export function applyTagFold(root: ParentNode, on: boolean): void {
  root.querySelectorAll<HTMLUListElement>(FOLD_LISTS).forEach((ul) => {
    // 上一轮是自动展开、这一轮关掉了开关 → 收回并重建按钮
    if (!on && ul.dataset.heFold === 'auto') {
      refold(ul);
      delete ul.dataset.heFold;
      ul.querySelector('.he-tag-toggle')?.remove();
    }
    if (on && ul.dataset.heFold === '1') {
      // 上一轮是按钮模式、这一轮打开了开关 → 摊开且撤掉按钮
      unfold(ul);
      ul.dataset.heFold = 'auto';
      ul.querySelector('.he-tag-toggle')?.remove();
      return;
    }

    const items = [...ul.children] as HTMLElement[];
    const dots = items.find((li) => (li.textContent ?? '').trim().replace(/\./g, '') === '' && (li.textContent ?? '').includes('.'));
    const hidden = items.filter((li) => li.classList.contains('hidden-list-item'));

    if (on) {
      if (ul.dataset.heFold === 'auto') return;
      ul.dataset.heFold = 'auto';
      if (dots) dots.style.display = 'none';
      unfold(ul);
      return;
    }

    if (ul.dataset.heFold === '1') return;
    // 没有真正被藏起来的标签就不做标记（只有省略号不算）
    if (hidden.length === 0) return;

    ul.dataset.heFold = '1';
    const count = hidden.length;
    if (dots) dots.style.display = 'none';

    const wrap = document.createElement('li');
    wrap.className = 'he-tag-toggle';
    const a = document.createElement('a');
    a.setAttribute('role', 'button');
    a.tabIndex = 0;
    a.textContent = `展开 +${count}`;

    const setOpen = (open: boolean) => {
      if (open) unfold(ul);
      else refold(ul);
      a.textContent = open ? '收起 −' : `展开 +${count}`;
    };

    a.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const next = ul.dataset.heOpen !== '1';
      ul.dataset.heOpen = next ? '1' : '0';
      setOpen(next);
    });

    wrap.appendChild(a);
    ul.appendChild(wrap);
  });
}

export function applyPreviewNewTab(root: ParentNode, on: boolean): void {
  root.querySelectorAll<HTMLAnchorElement>('.gallery-content a.lillie').forEach((a) => {
    if (on) a.target = '_blank';
    else a.removeAttribute('target');
  });
}

/** 非搜索页在分页条插入跳页输入框 */
export function applyPageJump(root: ParentNode, on: boolean): void {
  const existing = root.querySelector('.he-jump');
  if (!on) {
    existing?.remove();
    return;
  }
  if (existing) return;
  if (location.pathname.includes('search')) return;

  const container = root.querySelector('.page-container');
  if (!container) return;

  const input = document.createElement('input');
  input.className = 'he-jump';
  input.type = 'number';
  input.min = '1';
  input.placeholder = '跳页';
  input.title = '输入页码后回车';
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const n = Number(input.value);
    if (!n || n < 1) return;
    const url = new URL(location.href);
    url.searchParams.set('page', String(n));
    location.href = url.toString();
  });
  container.appendChild(input);
}

function galleryIdOf(card: HTMLElement): number {
  const a = card.querySelector<HTMLAnchorElement>('a[href$=".html"]');
  const m = a ? GID_RE.exec(a.getAttribute('href') ?? '') : null;
  return m ? Number(m[1]) : 0;
}

function setBadge(card: HTMLElement, pages: number): void {
  card.dataset.hePages = String(pages);
  // 页数到位后让 filter 重跑一次：首轮过滤时页数还没回来，区间过滤会漏。
  // scheduleRefilter 内部有节流，且只在设置了区间时才真的重扫。
  scheduleRefilter();
  if (card.querySelector('.he-pages')) return;
  const h1 = card.querySelector('h1.lillie');
  if (!h1) return;
  const em = document.createElement('em');
  em.className = 'he-pages';
  em.textContent = `(${pages})`;
  // 统一成「(N) 标题」——与详情页 applyDetailPages 的写法一致。
  // 必须插在 h1 的第一个子节点位置：插到链接之后会落到译文块后面，被挤到下一行。
  h1.insertBefore(em, h1.firstChild);
}

const pageCache = new Map<number, number>();
const requested = new Set<number>();
let observer: IntersectionObserver | null = null;
let queue: { id: number; card: HTMLElement }[] = [];
let flushing = false;

async function flush(): Promise<void> {
  if (flushing || queue.length === 0) return;
  flushing = true;
  const batch = queue.splice(0, 20);
  const ids = [...new Set(batch.map((b) => b.id))];

  try {
    const res = (await chrome.runtime.sendMessage({ type: 'hitomi-enhancer:fetch-pages', ids })) as
      | { pages?: Record<string, number> }
      | undefined;
    const pages = res?.pages ?? {};
    for (const { id, card } of batch) {
      const n = pages[String(id)];
      if (n && n > 0) {
        pageCache.set(id, n);
        setBadge(card, n);
      }
    }
  } catch {
    // 网络失败不重试，保留未标注状态
  } finally {
    flushing = false;
    if (queue.length > 0) void flush();
  }
}

function enqueue(card: HTMLElement): void {
  const id = galleryIdOf(card);
  if (!id || requested.has(id)) return;

  if (pageCache.has(id)) {
    setBadge(card, pageCache.get(id)!);
    return;
  }

  requested.add(id);
  queue.push({ id, card });
  void flush();
}

/** 列表被替换（翻页/筛选）时重建观察器 */
export function resetPages(): void {
  observer?.disconnect();
  observer = null;
  queue = [];
}

export function observePages(root: ParentNode, on: boolean): void {
  if (!on) {
    observer?.disconnect();
    observer = null;
    return;
  }

  // 每次 runAll 都补观察新卡片：列表异步渲染，首次调用时往往还没有卡片
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            enqueue(e.target as HTMLElement);
            observer?.unobserve(e.target);
          }
        }
      },
      { rootMargin: '400px' }
    );
  }

  root.querySelectorAll<HTMLElement>('.gallery-content > *').forEach((card) => {
    if (card.querySelector('a[href$=".html"]')) observer!.observe(card);
  });
}

/** 详情页标题旁标出总页数（对齐 430203 的 (36) 做法） */
export function applyDetailPages(root: ParentNode, gallery: GalleryData | null): void {
  if (!gallery || gallery.fileCount <= 0) return;
  const brand = root.querySelector<HTMLElement>('#gallery-brand');
  if (!brand || brand.dataset.hePages) return;
  brand.dataset.hePages = '1';
  const span = document.createElement('span');
  span.className = 'he-detail-pages';
  span.textContent = `(${gallery.fileCount})`;
  brand.prepend(span);
}

/** 应用所有列表增强，返回是否需要重新过滤（页数会影响过滤结果） */
export function applyEnhance(root: ParentNode, s: Settings['enhance']): void {
  // 关掉开关也要调一次：上一轮自动摊开的标签得收回去
  applyTagFold(root, s.expandTags);
  applyPreviewNewTab(root, s.previewNewTab);
  applyPageJump(root, s.pageJump);
  observePages(root, s.showPages);
}
