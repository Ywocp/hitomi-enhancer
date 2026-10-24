/**
 * 无缝加载（infinite scroll）：滚到列表底部自动抓下一页并追加。
 *
 * 站点自己的列表页是纯前端拼出来的（curl 直接拿到的 HTML 里
 * `.gallery-content` 是空壳），所以这里照抄站点的两步：
 *
 *   1. `galleryblock.js:fetch_nozomi()` —— 对 `*.nozomi` 发一个
 *      `Range: bytes=(page-1)*25*4 - page*25*4-1` 的请求，
 *      响应是 25 个大端 int32（每个 4 字节一个 galleryid）。
 *   2. `galleryblock.js:put_results_on_page()` —— 对每个 id 取
 *      `//<domain>/galleryblock/<id>.html` 得到一张卡片的 HTML 片段。
 *
 * 关键点：**只追加，不重排**。站点自己是 `.html(datas.join(''))` 整块替换，
 * 我们追加到现有容器末尾，既不打乱已渲染的卡片，也不会让滚动位置跳动。
 *
 * 取代了原来的 `wheel.ts`（滚轮快滑翻页）：那个是整页跳转，
 * 这个是原地追加，翻页不再白屏。
 */


/** 站点常量，见 galleryblock.js:8 与 common.js:4-6 */
const GALLERIES_PER_PAGE = 25;
const NOZOMI_EXT = '.nozomi';
const BLOCK_DIR = 'galleryblock';
const BLOCK_EXT = '.html';

/** 距底部多少像素开始预取 */
const TRIGGER_PX = 900;
/** 追加前的最小间隔，避免连续触发 */
const MIN_GAP_MS = 700;
/** 最多自动加载多少页，防止无限滚动把内存吃满 */
const MAX_AUTO_PAGES = 20;

interface ListState {
  tag: string;
  language: string;
  area: string;
  orderby: string;
  orderbykey: string;
  page: number;
}

let enabled = false;
let installed = false;
let busy = false;
let lastAt = 0;
let loadedPages = 0;
let lastPage = 0;
let lastHref = '';
let scrollTimer = 0;
const seenIds = new Set<string>();
const blockCache = new Map<string, string>();

/** 站点 CDN 域名：从页面上的脚本/图片地址反推，拿不到就退回 ltn.hitomi.la */
function cdnDomain(): string {
  const hit = document.querySelector<HTMLImageElement>('.gallery-content img[data-src], .gallery-content img[src]');
  const raw = hit?.getAttribute('data-src') ?? hit?.getAttribute('src') ?? '';
  const m = /^\/\/([^/]+)\//.exec(raw);
  if (m) return m[1];
  for (const s of document.querySelectorAll<HTMLScriptElement>('script[src]')) {
    const mm = /^\/\/([^/]+)\//.exec(s.getAttribute('src') ?? '');
    if (mm && /gold-usergeneratedcontent\.net$/.test(mm[1])) return mm[1];
  }
  return 'ltn.hitomi.la';
}

/**
 * 从 location 反解出 nozomi 需要的几个字段。
 * **逐行对齐** `galleryblock.js:fetch_nozomi()`（:82-143），不要"更宽容"：
 * 站点的规则是先把 filepath 按 `-` 切，再把前面各段依次合并到 elements[1]，
 * 直到只剩两段 —— 这样 `female:yuri`、`sole male`（解码后含空格）等
 * 自带分隔符的 tag 才不会被切坏。首页（空 filepath）等价于 index-all。
 */
export function parseListState(href: string): ListState | null {
  let filepath = href.replace(/^[a-z]+:\/\/[^/]+/i, '').replace(/^\/+/, '');
  try {
    filepath = decodeURIComponent(filepath);
  } catch {
    /* 保留原样 */
  }

  // 首页：站点把空 filepath 当作 index-all
  if (!filepath) return { tag: 'index', language: 'all', area: '', orderby: '', orderbykey: '', page: 1 };

  let page = 1;
  const q = /[?&]page=(\d+)$/.exec(filepath);
  if (q) {
    page = Math.max(1, Number(q[1]) || 1);
    filepath = filepath.slice(0, q.index);
  }

  // 只剩 `?page=N` 的也是首页
  if (!filepath) return { tag: 'index', language: 'all', area: '', orderby: '', orderbykey: '', page };

  // 搜索页走另一套（search.js 的 compressed_nozomi_prefix），不接管
  if (/^search(\.html)?$/i.test(filepath)) return null;

  const elements = filepath.replace(/\.html$/i, '').split('-');
  if (elements.length < 2) return null;
  while (elements.length > 2) {
    elements[1] = `${elements[0]}-${elements[1]}`;
    elements.shift();
  }

  let tag = elements[0];
  let area = '';
  let orderby = '';
  let orderbykey = '';
  if (tag.includes('/')) {
    const areaElements = tag.split('/');
    if (['popular', 'date'].includes(areaElements[1] ?? '')) {
      orderby = areaElements[1];
      orderbykey = areaElements[2] ?? '';
      areaElements.splice(1, 2);
    } else if (['popular', 'date'].includes(areaElements[0] ?? '')) {
      orderby = areaElements[0];
      orderbykey = areaElements[1] ?? '';
    }
    if (areaElements.length !== 2) return null;
    area = areaElements[0];
    if (!area || /[^A-Za-z0-9_]/.test(area)) return null;
    tag = areaElements[1];
  }

  const language = elements[1];
  if (!language || /[^A-Za-z]/.test(language)) return null;
  // 详情页 slug 是 `...-1234567`，末段是数字 → 上面 language 校验已经挡住了
  return { tag, language, area, orderby, orderbykey, page };
}

/** 拼 nozomi 地址，对齐 `galleryblock.js:150-156` */
export function nozomiUrl(state: ListState, page: number): string {
  const domain = cdnDomain();
  const pair = [state.tag, state.language].join('-');
  if (state.orderby && state.orderbykey) {
    return `//${domain}/${state.area}/${state.orderby}/${state.orderbykey}/${pair}${NOZOMI_EXT}`;
  }
  if (state.area) return `//${domain}/${state.area}/${pair}${NOZOMI_EXT}`;
  return `//${domain}/${pair}${NOZOMI_EXT}`;
}

/** 把 Range 响应里的 25 个大端 int32 解成 id 列表 */
export function decodeNozomi(buf: ArrayBuffer): string[] {
  const view = new DataView(buf);
  const out: string[] = [];
  for (let i = 0; i + 3 < view.byteLength; i += 4) {
    const id = view.getInt32(i, false);
    if (id > 0) out.push(String(id));
  }
  return out;
}

async function fetchNozomiPage(state: ListState, page: number): Promise<string[]> {
  const start = (page - 1) * GALLERIES_PER_PAGE * 4;
  const end = start + GALLERIES_PER_PAGE * 4 - 1;
  const res = await fetch(nozomiUrl(state, page), {
    headers: { Range: `bytes=${start}-${end}` },
    cache: 'no-store',
  });
  // 200 = 服务端忽略了 Range，整份返回；206 = 正常分片
  if (res.status !== 200 && res.status !== 206) throw new Error(`nozomi HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  const ids = decodeNozomi(buf);
  // 200 时拿到的是整份，需要自己切出这一页
  if (res.status === 200 && ids.length > GALLERIES_PER_PAGE) {
    return ids.slice((page - 1) * GALLERIES_PER_PAGE, page * GALLERIES_PER_PAGE);
  }
  return ids;
}

async function fetchBlock(domain: string, id: string): Promise<string> {
  const cached = blockCache.get(id);
  if (cached != null) return cached;
  const res = await fetch(`//${domain}/${BLOCK_DIR}/${id}${BLOCK_EXT}`, { cache: 'force-cache' });
  if (!res.ok) throw new Error(`galleryblock HTTP ${res.status}`);
  const html = await res.text();
  blockCache.set(id, html);
  return html;
}

/** 记下页面上已有的作品 id，追加时跳过，避免重复卡片 */
function collectSeenIds(): void {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('.gallery-content a[href]')) {
    const m = /-(\d+)\.html$/.exec(a.getAttribute('href') ?? '');
    if (m) seenIds.add(m[1]);
  }
}

function container(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.gallery-content');
}

/** 页面上的分页条一共多少页；拿不到返回 0（表示未知，不设上限） */
function totalPages(): number {
  let max = 0;
  for (const li of document.querySelectorAll<HTMLElement>('.page-container:not(.page-top) ul > li')) {
    const n = Number((li.textContent ?? '').trim());
    if (Number.isFinite(n) && n > max) max = n;
    const a = li.querySelector<HTMLAnchorElement>('a[href*="page="]');
    const m = a && /\?page=(\d+)/.exec(a.getAttribute('href') ?? '');
    if (m && Number(m[1]) > max) max = Number(m[1]);
  }
  return max;
}

/**
 * 把懒加载占位图「翻转」成真图 —— 站点渲染完卡片后自己做的一步
 * （`common.js:151-162 flip_lazy_images()`）。
 *
 * 必要性：`galleryblock/<id>.html` 片段里的图片**只有 `data-src` / `data-srcset`，
 * 没有 `src` / `srcset`**（实测片段原文）：
 *
 *   <img class="lazyload" loading="lazy" data-src="//tn…/xxx.webp">
 *   <source class="picturelazyload" data-srcset="//tn…/xxx.avif 2x, …">
 *
 * 站点在首屏渲染后会统一 flip 一遍；我们追加的新卡片没人替它做，不做就是一片空白。
 * 与原站一致：搬过去后**保留** data-* 属性（站点也保留），只扫新节点，避免全页重扫。
 */
function flipLazyImages(root: ParentNode): number {
  let flipped = 0;
  root.querySelectorAll<HTMLSourceElement>('source.picturelazyload[data-srcset]').forEach((el) => {
    const set = el.getAttribute('data-srcset');
    if (set && el.getAttribute('srcset') !== set) {
      el.setAttribute('srcset', set);
      flipped++;
    }
  });
  root.querySelectorAll<HTMLImageElement>('img.lazyload[data-src]').forEach((el) => {
    const src = el.getAttribute('data-src');
    if (src && el.getAttribute('src') !== src) {
      el.setAttribute('src', src);
      flipped++;
    }
  });
  return flipped;
}

async function loadNext(): Promise<void> {
  if (!enabled || busy) return;
  const box = container();
  if (!box) return;
  const state = parseListState(location.href);
  if (!state) return;

  const total = totalPages();
  if (total > 0 && state.page + loadedPages >= total) {
    document.documentElement.dataset.heSeamless = 'end';
    return;
  }
  if (loadedPages >= MAX_AUTO_PAGES) {
    document.documentElement.dataset.heSeamless = 'cap';
    return;
  }

  busy = true;
  const now = Date.now();
  lastAt = now;
  try {
    const nextPage = state.page + loadedPages + 1;
    const ids = await fetchNozomiPage(state, nextPage);
    if (ids.length === 0) {
      document.documentElement.dataset.heSeamless = 'end';
      return;
    }
    const domain = cdnDomain();
    const fresh = ids.filter((id) => !seenIds.has(id));
    if (fresh.length === 0) {
      // 整页都是重复（站点分页有重叠），记下来避免反复请求同一页
      loadedPages++;
      document.documentElement.dataset.heSeamless = 'dup';
      return;
    }
    const htmls = await Promise.all(fresh.map((id) => fetchBlock(domain, id).catch(() => '')));
    const frag = document.createElement('div');
    frag.innerHTML = htmls.join('');
    const cards = [...frag.children];
    for (const el of cards) {
      box.appendChild(el);
      const a = el.querySelector<HTMLAnchorElement>('a[href]');
      const m = a && /-(\d+)\.html$/.exec(a.getAttribute('href') ?? '');
      if (m) seenIds.add(m[1]);
    }
    // 新卡片的图片还是 data-src 占位（见 flipLazyImages 注释），必须自己翻一遍
    const flipped = cards.reduce<number>((n, el) => n + flipLazyImages(el), 0);
    loadedPages++;
    lastPage = nextPage;
    document.documentElement.dataset.heSeamless = `page:${nextPage}`;
    document.documentElement.dataset.heSeamlessAdded = String(
      Number(document.documentElement.dataset.heSeamlessAdded ?? '0') + cards.length
    );
    document.documentElement.dataset.heSeamlessImg = String(
      Number(document.documentElement.dataset.heSeamlessImg ?? '0') + flipped
    );
  } catch (err) {
    document.documentElement.dataset.heSeamless = 'error';
    console.warn('[hitomi-enhancer] 无缝加载失败', err);
  } finally {
    busy = false;
  }
}

function nearBottom(): boolean {
  const doc = document.documentElement;
  const scrolled = window.scrollY + window.innerHeight;
  const height = Math.max(doc.scrollHeight, document.body?.scrollHeight ?? 0);
  return height - scrolled <= TRIGGER_PX;
}

function onScroll(): void {
  if (!enabled || busy) return;
  if (Date.now() - lastAt < MIN_GAP_MS) return;
  if (!nearBottom()) return;
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => void loadNext(), 120);
}

export function initSeamless(): void {
  if (installed) return;
  installed = true;
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function setSeamless(on: boolean): void {
  enabled = on;
  if (!on) {
    document.documentElement.dataset.heSeamless = 'off';
    return;
  }
  if (!installed) initSeamless();
  collectSeenIds();
  // runAll() 会被 MutationObserver 反复调用，而追加卡片本身又会触发它 ——
  // 所以不能无条件重置计数，否则刚追加一页就被清零、一直从第 2 页重抓。
  // 只有真的换了页面（href 变了）才重置。
  if (lastHref !== location.href) {
    lastHref = location.href;
    const state = parseListState(location.href);
    loadedPages = 0;
    lastPage = state?.page ?? 1;
    document.documentElement.dataset.heSeamless = 'on';
    // 首屏不足一屏时不会触发 scroll，主动检查一次
    window.setTimeout(() => {
      if (enabled && nearBottom()) void loadNext();
    }, 600);
  } else {
    // 别覆盖掉 loadNext 刚写的 page:N / end / cap，runAll 会被频繁调用
    const cur = document.documentElement.dataset.heSeamless;
    if (!cur || cur === 'off') document.documentElement.dataset.heSeamless = 'on';
  }
}

/** 供调试/verify 读取内部状态 */
export function seamlessState(): { enabled: boolean; loadedPages: number; lastPage: number; seen: number } {
  return { enabled, loadedPages, lastPage, seen: seenIds.size };
}
