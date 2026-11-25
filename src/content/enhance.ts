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
      if (dots) dots.classList.add('he-dots-hidden');
      unfold(ul);
      return;
    }

    if (ul.dataset.heFold === '1') return;
    // 没有真正被藏起来的标签就不做标记（只有省略号不算）
    if (hidden.length === 0) return;

    ul.dataset.heFold = '1';
    const count = hidden.length;
    if (dots) dots.classList.add('he-dots-hidden');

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

/**
 * 列表页「点画廊」在新标签页打开（封面 + 标题）。
 *
 * 选择器必须写成两处精确匹配，不能用 `a[href$=".html"]`：
 *  - 封面是 `.gallery-content > div > a.lillie`（class 在 <a> 自己身上）；
 *  - 标题的 <a> **class 是空串**，`lillie` 挂在父级 `h1` 上 ——
 *    这就是旧 `applyPreviewNewTab`（`.gallery-content a.lillie`）一直没能改到标题的原因。
 *  - 而卡片里的标签链接形如 `/tag/male%3Aanal-all.html`、`/type/doujinshi-all.html`
 *    同样以 .html 结尾，一把抓会把它们也改成新标签打开。
 *
 * 无缝加载追加的卡片不用单独接线：追加会触发 MutationObserver → runAll() → applyEnhance()。
 */
const GALLERY_LINK = '.gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a';

export function applyOpenGalleryInNewTab(root: ParentNode, on: boolean): void {
  root.querySelectorAll<HTMLAnchorElement>(GALLERY_LINK).forEach((a) => {
    if (on) {
      a.target = '_blank';
      // noopener：新标签拿不到 window.opener，避免站点脚本把它导航走
      a.rel = 'noopener';
    } else {
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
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

/** 要不要往标题里插「(N)」徽章。关掉时**照样抓页数**——页数区间过滤要用它，见 observePages 的注释 */
let wantBadge = true;

function setBadge(card: HTMLElement, pages: number): void {
  card.dataset.hePages = String(pages);
  // 页数到位后让 filter 重跑一次：首轮过滤时页数还没回来，区间过滤会漏。scheduleRefilter 内部有节流，且只在设置了区间时才真的重扫。
  scheduleRefilter();
  if (!wantBadge) return;
  if (card.querySelector('.he-pages')) return;
  const h1 = card.querySelector('h1.lillie');
  if (!h1) return;
  const em = document.createElement('em');
  em.className = 'he-pages';
  em.textContent = `(${pages})`;
  // 统一成「(N) 标题」——与详情页 applyDetailPages 的写法一致。必须插在 h1 的第一个子节点位置：插到链接之后会落到译文块后面，被挤到下一行。
  h1.insertBefore(em, h1.firstChild);
}

const pageCache = new Map<number, number>();
const requested = new Set<number>();
/** 要不要顺带补「角色」行（跟 showPages 走：同一份请求、同一套懒加载，不新增设置项） */
let wantChars = false;
let observer: IntersectionObserver | null = null;
let queue: { id: number; card: HTMLElement }[] = [];
let flushing = false;

/** 站点在列表页不渲染角色行，这里按 galleries/<id>.js 里的 characters 补一行 */
interface CharRow {
  name: string;
  url: string;
}

/** 已经补过角色行的卡片（重复 runAll 时不再插第二行）；总开关关闭时整体作废，见 resetEnhance */
let charsDone = new WeakSet<HTMLElement>();

// 往卡片的 `.dj-desc` 表末尾插「角色」行。
// 站点自己在列表页**只渲染 Series / Type / Language / Tags 四行**（实测 `galleryblock/<id>.html`），
// 而 `galleries/<id>.js` 里是有 `characters` 的 —— 数据本来就在手边（页数那次请求顺带带回来），只是站点没画。
function injectCharRow(card: HTMLElement, chars: CharRow[]): void {
  if (chars.length === 0 || charsDone.has(card)) return;
  const table = card.querySelector<HTMLTableElement>('.dj-desc');
  const tbody = table?.querySelector('tbody') ?? table;
  if (!tbody) return;
  charsDone.add(card);

  const tr = document.createElement('tr');
  tr.className = 'he-chars-row';
  const th = document.createElement('td');
  th.textContent = '角色';
  const td = document.createElement('td');
  td.className = 'he-chars';
  const ul = document.createElement('ul');
  for (const c of chars) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = c.url;
    a.textContent = c.name;
    li.appendChild(a);
    ul.appendChild(li);
  }
  td.appendChild(ul);
  tr.appendChild(th);
  tr.appendChild(td);
  tbody.appendChild(tr);
  charsNeedRefresh = true;
}

/** 这一轮插了新行 → 让调用方补一次上色/翻译。不在 flush 里直接跑：那时可能还在 applyEnhance 的循环里，重入会把 DOM 搅乱。 */
let charsNeedRefresh = false;

export function takeCharsDirty(): boolean {
  const v = charsNeedRefresh;
  charsNeedRefresh = false;
  return v;
}

async function flush(): Promise<void> {
  if (flushing || queue.length === 0) return;
  flushing = true;
  const batch = queue.splice(0, 30);
  const ids = [...new Set(batch.map((b) => b.id))];

  try {
    // withChars：让 SW 把 galleries/<id>.js 里的 characters 一起带回来（同一个响应，不多请求）
    const res = (await chrome.runtime.sendMessage({
      type: 'hitomi-enhancer:fetch-pages',
      ids,
      withChars: wantChars,
    })) as { pages?: Record<string, number>; chars?: Record<string, CharRow[]> } | undefined;
    const pages = res?.pages ?? {};
    const chars = res?.chars ?? {};
    for (const { id, card } of batch) {
      const n = pages[String(id)];
      if (n && n > 0) {
        pageCache.set(id, n);
        setBadge(card, n);
        if (firstBadgeAt > 0 && !document.documentElement.dataset.hePagesMs) {
          document.documentElement.dataset.hePagesMs = String(Math.round(performance.now() - firstBadgeAt));
        }
      }
      const cs = chars[String(id)];
      if (cs && cs.length > 0) injectCharRow(card, cs);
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

/**
 * 总开关关闭时把列表增强的注入物全部撤掉，页面回到没装扩展的样子。
 *
 * 逐项都必须是「可逆动作的逆」：
 *  - 页数徽章 `.he-pages` / 详情页 `.he-detail-pages`：纯插入，删除即可；
 *  - 标签折叠按钮 `.he-tag-toggle`：删除，并把之前摘掉的 `hidden-list-item` 装回去
 *    （`refold` 靠 `data-he-was-hidden` 标记，自动展开与手动点开都会留下它）；
 *  - 省略号：改用 class `he-dots-hidden` 隐藏，这里删 class 就还原；
 *  - 跳页输入框 `.he-jump`：删除；
 *  - 角色行 `.he-chars-row`：整行删除（含表头 td）。
 * 页数缓存（pageCache / requested）保留 —— 重新打开开关时不必再请求一遍。
 */
export function resetEnhance(): void {
  resetPages();
  charsDoneRefreshClear();
  document.querySelectorAll<HTMLElement>('.he-pages, .he-detail-pages, .he-tag-toggle, .he-jump').forEach((n) => n.remove());
  document.querySelectorAll<HTMLElement>('.he-chars-row').forEach((tr) => tr.remove());
  document.querySelectorAll<HTMLUListElement>('.relatedtags ul, .artist-list ul, .series-list ul').forEach((ul) => {
    refold(ul);
    delete ul.dataset.heFold;
    delete ul.dataset.heOpen;
  });
  document.querySelectorAll<HTMLElement>('.he-dots-hidden').forEach((n) => n.classList.remove('he-dots-hidden'));
}

// 角色行的「已插过」记录是按 DOM 节点用 WeakSet 记的，节点被删掉后那张卡是同一个元素，
// WeakSet 里还留着它 —— 重新打开开关时 injectCharRow 会以为插过了而跳过。
// 关闭时整体作废（新建一个空 WeakSet），重新打开才会真的插回来。
function charsDoneRefreshClear(): void {
  charsDone = new WeakSet<HTMLElement>();
  charsNeedRefresh = false;
}

/** 首个徽章落地的耗时会写进 dataset.hePagesMs，回归与人工排查都看它 */
let firstBadgeAt = 0;

/**
 * `on` 是「显示页数」开关；`needPages` 是「页数区间过滤要用页数」。
 *
 * 这两件事必须解耦：页数徽章只是展示，而 `card.dataset.hePages` 是 `filter.ts` 里
 * `keepCard()` 判断区间的唯一数据源。之前只在 `on` 为真时才抓页数，
 * 于是「关了显示页数 + 开了页数区间」= 区间完全不起作用，而且界面上没有任何提示
 * （用户看到的是「我开了页数筛选但没生效」）。现在只要求其中之一成立就去抓，
 * 徽章本身仍严格跟 `on` 走。
 */
export function observePages(root: ParentNode, on: boolean, needPages = false): void {
  const badgeChanged = wantBadge !== on;
  wantBadge = on;
  // 角色行跟着「显示页数」走：它是同一个请求顺带带回来的，纯装饰，过滤不需要
  wantChars = on;
  // 关掉「显示页数」要把已插的徽章收回去；重新打开时页数还留在 pageCache 里，下一轮 enqueue 会立刻补回来。
  // 不做这一步的表现：关了开关徽章还在，用户以为开关坏了。
  if (badgeChanged && !on) {
    root.querySelectorAll<HTMLElement>('.he-pages').forEach((n) => n.remove());
  }
  if (badgeChanged && on) {
    root.querySelectorAll<HTMLElement>('[data-he-pages]').forEach((card) => {
      const n = Number((card as HTMLElement).dataset.hePages) || 0;
      if (n > 0 && !card.querySelector('.he-pages')) {
        const h1 = card.querySelector('h1.lillie');
        if (!h1) return;
        const em = document.createElement('em');
        em.className = 'he-pages';
        em.textContent = `(${n})`;
        h1.insertBefore(em, h1.firstChild);
      }
    });
  }
  if (!on && !needPages) {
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
      // 400px 只提前约半屏，视口外的卡片要等用户滚到附近才发请求 —— 实测「不滚动时 25 张卡只有 4 张有徽章」，用户看到的「页数显示有延迟」就是这个。
      // 放宽到 1200px 先覆盖上下各一屏多。
      { rootMargin: '1200px' }
    );
  }

  const cards = [...root.querySelectorAll<HTMLElement>('.gallery-content > *')].filter((card) =>
    card.querySelector('a[href$=".html"]')
  );
  cards.forEach((card) => observer!.observe(card));

  // 再补一轮「整页预取」：首屏通常只有 25 张卡，与其等 IntersectionObserver 逐个入队，不如一次全发出去。
  // 详情页必须跳过**：详情页的 `#related-content` 本身也带 `.gallery-content`，里面是几十张「相关作品」卡片。
  const onDetail = !!document.querySelector('#gallery-brand');
  if (!onDetail) {
    // 计时基准取「卡片第一次出现」的时刻，而不是 observePages 第一次被调用：
    // 首轮 runAll() 在 document_end 就跑，那时列表还是空的，拿它当基准会把这 1–2 秒空白算进去。
    if (cards.length > 0 && firstBadgeAt === 0) firstBadgeAt = performance.now();
    cards.forEach((card) => enqueue(card));
    if (wantChars) watchChars();
  }
}

// 角色行是异步插进来的（要等 fetch-pages 回来）。
// 插完之后新链接必须补上色与翻译，否则用户看到的是英文原文 —— 这里用一个轻量 MutationObserver 盯着 `.he-chars-row`，插一个就通知一次，
// 比在 flush 里直接重入 applyHighlight/translateTags 安全。
let charsObserver: MutationObserver | null = null;
let charsRefreshTimer = 0;

function watchChars(): void {
  if (charsObserver) return;
  charsObserver = new MutationObserver(() => {
    if (charsRefreshTimer) return;
    charsRefreshTimer = window.setTimeout(() => {
      charsRefreshTimer = 0;
      if (takeCharsDirty()) onCharsInjected?.();
    }, 120);
  });
  charsObserver.observe(document.body, { childList: true, subtree: true });
}

/** 由 index.tsx 注入：插完角色行后补跑上色 + 翻译 */
let onCharsInjected: (() => void) | null = null;
export function setCharsRefresh(fn: () => void): void {
  onCharsInjected = fn;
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
export function applyEnhance(root: ParentNode, s: Settings['enhance'], needPages = false): void {
  // 关掉开关也要调一次：上一轮自动摊开的标签得收回去
  applyTagFold(root, s.expandTags);
  applyOpenGalleryInNewTab(root, s.openGalleryInNewTab);
  applyPageJump(root, s.pageJump);
  observePages(root, s.showPages, needPages);
}
