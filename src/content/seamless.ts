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
// 自动加载页数的兜底值（真实上限来自 settings.enhance.seamlessPages）。
// 注意语义：设置项是**总页数**（含当前页），内部的 `cap` 是「还能再追加几页」，换算关系 cap = 总页数 - 1，对外观测点 `heSeamlessCap` 一律报总页数。
const DEFAULT_CAP = 10;
interface ListState {
  tag: string;
  language: string;
  area: string;
  /** 站点只在 area 段后面出现过 popular 这一层（`/date/popular/${tag}-${lang}.html`），非空时插在 area 与 tag 之间 */
  popular: string;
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
/** 自动加载上限：到顶后不再随滚动追加，交给末页按钮手动加 */
let cap = DEFAULT_CAP;
/** 上次应用的设置值（settings.enhance.seamlessPages），用来识别「用户改了页数」 */
let appliedCap = -1;
/** 上一轮拉取失败，末页按钮要显示「重试」 */
let lastFailed = false;
// 我们自己追加进 .gallery-content 的卡片节点。
// 为什么要留这份引用：站点的分页列表本来就只该有第 1 页的 25 张，
// 追加是无缝加载的副作用 —— 关掉无缝加载（或关掉总开关）时页面必须回到「只有第 1 页」的样子，否则用户看到的是「关了还在，只是不再追加」。
const appended: HTMLElement[] = [];
/** 底部页码条 `<ul>` 的原始 HTML 快照（首次改它之前存下，用于还原） */
let pagerSnapshot: string | null = null;
const seenIds = new Set<string>();
const blockCache = new Map<string, string>();

/** 站点 CDN 域名：从页面上的脚本/图片地址反推，拿不到就退回 ltn.hitomi.la */
/**
 * 站点 CDN 域名。
 *
 * **必须先看 script[src]，不能先看图片**：图片主机是 `tn.gold-usergeneratedcontent.net`，
 * 而 galleryblock 片段里的图地址是相对 `//tn.hitomi.la/…` 写的 —— 站点自己会过一道
 * `common.js:rewrite_tn_paths()` 把它们改到 gold 域。我们拿到片段后没做这一步，
 * 于是搜索页追加出来的卡片全部指向 `tn.hitomi.la`（该域已不可用，连接直接失败），
 * 表现为「预览图一片空白」。脚本主机 `ltn.gold-usergeneratedcontent.net` 返回的片段
 * 与站点同源，正常。
 */
function cdnDomain(): string {
  // 脚本主机优先（ltn.*）：它才是 galleryblock / nozomi 的真实来源
  for (const s of document.querySelectorAll<HTMLScriptElement>('script[src]')) {
    const mm = /^\/\/([^/]+)\//.exec(s.getAttribute('src') ?? '');
    if (mm && /gold-usergeneratedcontent\.net$/.test(mm[1]) && !/^tn\./.test(mm[1])) return mm[1];
  }
  const hit = document.querySelector<HTMLImageElement>('.gallery-content img[data-src], .gallery-content img[src]');
  const raw = hit?.getAttribute('data-src') ?? hit?.getAttribute('src') ?? '';
  const m = /^\/\/([^/]+)\//.exec(raw);
  if (m) return m[1];
  return 'ltn.hitomi.la';
}

/** 把片段里的 `//tn.hitomi.la/` 改到 gold 域 —— 等价于站点的 rewrite_tn_paths() */
function rewriteTnHosts(html: string): string {
  return html.replace(/\/\/tn\.hitomi\.la\//g, '//tn.gold-usergeneratedcontent.net/');
}

// 从 location 反解出 nozomi 需要的几个字段。
// **逐行对齐** `galleryblock.js:fetch_nozomi()`（:82-143），不要"更宽容"：站点的规则是先把 filepath 按 `-` 切，再把前面各段依次合并到 elements[1]，
// 直到只剩两段 —— 这样 `female:yuri`、`sole male`（解码后含空格）等自带分隔符的 tag 才不会被切坏。
export function parseListState(href: string): ListState | null {
  let filepath = href.replace(/^[a-z]+:\/\/[^/]+/i, '').replace(/^\/+/, '');
  try {
    filepath = decodeURIComponent(filepath);
  } catch {
    /* 保留原样 */
  }

  // 首页：站点把空 filepath 当作 index-all
  if (!filepath) return { tag: 'index', language: 'all', area: '', popular: '', page: 1 };

  let page = 1;
  const q = /[?&]page=(\d+)$/.exec(filepath);
  if (q) {
    page = Math.max(1, Number(q[1]) || 1);
    filepath = filepath.slice(0, q.index);
  }

  // 只剩 `?page=N` 的也是首页
  if (!filepath) return { tag: 'index', language: 'all', area: '', popular: '', page };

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
  let popular = '';
  if (tag.includes('/')) {
    const areaElements = tag.split('/');
    // 站点只认「area 段的下一段等于 popular」这一种形态（`/date/popular/today-all`），
    // 把它从中间摘掉、记进 popular，剩下的两段才是 area 与真 tag。
    // 不能把 `/popular/today-all` 的首段当 orderby：站点那里 area 就是 popular 本身，
    // 之前按 `area/orderby/key` 拼会得到 `/popular/popular/today/…`，CDN 直接 404（CORS 报 Failed to fetch）。
    if (areaElements[1] === 'popular') {
      areaElements.splice(1, 1);
      popular = 'popular';
    }
    if (areaElements.length !== 2) return null;
    area = areaElements[0];
    if (!area || /[^A-Za-z0-9_]/.test(area)) return null;
    tag = areaElements[1];
  }

  const language = elements[1];
  if (!language || /[^A-Za-z]/.test(language)) return null;
  // 详情页 slug 是 `...-1234567`，末段是数字 → 上面 language 校验已经挡住了
  return { tag, language, area, popular, page };
}

/** 拼 nozomi 地址，对齐 `galleryblock.js:150-156`：`/${area}/${popular?}/${tag}-${language}.nozomi` */
export function nozomiUrl(state: ListState, page: number): string {
  const domain = cdnDomain();
  const pair = [state.tag, state.language].join('-');
  if (!state.area) return `//${domain}/${pair}${NOZOMI_EXT}`;
  const parts = [domain, state.area];
  if (state.popular) parts.push(state.popular);
  parts.push(pair);
  return `//${parts.join('/')}${NOZOMI_EXT}`;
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
  // 416 = Range 起点越过文件末尾，也就是「这个列表没有下一页了」。
  // 这是正常的数据到头信号，不是错误：只收录 6 个作品的画师页（/artist/kaneko-all）第 2 页就是这个结果，
  // 之前按错误处理会写 dataset.heSeamless='error'，界面上表现为「无缝加载失败」。
  if (res.status === 416) return [];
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
  // 片段里的图是 `//tn.hitomi.la/…`，那个域已经不可用；改成站点自己会用的 gold 域
  // （等价于 common.js:rewrite_tn_paths()）。不做这一步，追加的卡片预览图全是空白。
  const html = rewriteTnHosts(await res.text());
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

// 页面上「一共多少页」；拿不到返回 0（表示未知，不设上限）。
// 为什么要扫**两条**页码条、而且只增不减：站点是分两批画页码的 —— 实测（document_start 打点）t≈272ms 时底部只有 `1,2,3`，
// 到 t≈1482ms 才补成 `1,2,3,...,7908`。
let knownTotal = 0;

function totalPages(): number {
  let max = knownTotal;
  // 顶部与底部都扫：顶部是站点的真值来源，底部可能已经被我们自己重写过
  for (const ul of document.querySelectorAll<HTMLElement>('.page-container ul')) {
    for (const li of ul.querySelectorAll<HTMLElement>('li')) {
      const n = Number((li.textContent ?? '').trim());
      if (Number.isFinite(n) && n > max) max = n;
      const a = li.querySelector<HTMLAnchorElement>('a[href*="page="]');
      const m = a && /[?&]page=(\d+)/.exec(a.getAttribute('href') ?? '');
      if (m && Number(m[1]) > max) max = Number(m[1]);
    }
  }
  knownTotal = max;
  return max;
}

// 第 N 页的地址，对齐站点 `paging.js:paging_string()`：`basename + extension`，`page !== 1` 时才拼 `?page=N`（首页特例是 `/`）。
// 直接由当前 pathname 推，不碰 query —— 站点自己的分页链接也是这么生成的。
export function pageHref(n: number): string {
  const base = location.pathname || '/';
  return n === 1 ? base : `${base}?page=${n}`;
}

/** 底部页码条的 `<ul>`（顶部那条带 `.page-top`，不动它） */
function pagerUl(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.page-container:not(.page-top) ul');
}

let pagerHtml = '';
/** 上一次我们亲手写进页码条的 HTML（用来区分「站点写的」与「我们写的」） */
let ourPagerHtml = '';

// 把底部页码条重画成「当前实际加载到的页」。
// **逐行复刻** `paging.js:insert_paging()`：`1`（cur>1）→ `...`（cur>4）→ `cur-2`（cur>3）→ `cur-1`（cur>2）→ **`cur`（纯文本，
// 站点的「当前页」标记就是没有 `<a>`）** → `cur+1` → `cur+2` → `...`+`last`（cur+3<=last）。
/** 页码条看起来已经是站点画完的样子（避免存下 `1,2,3` 这种半成品快照） */
function lookComplete(ul: HTMLElement): boolean {
  if (ul.querySelectorAll('li').length === 0) return false;
  if ([...ul.querySelectorAll('li')].some((li) => li.textContent.trim() === '...')) return true;
  return [...ul.querySelectorAll<HTMLAnchorElement>('a[href*="page="]')].some((a) => {
    const m = /[?&]page=(\d+)/.exec(a.getAttribute('href') ?? '');
    return !!m && Number(m[1]) >= 3;
  });
}
function syncPager(cur: number, last: number): void {
  const ul = pagerUl();
  if (!ul) return;
  // 快照必须在「站点已经把页码条画完整」之后才存。
  // 两个坑都要躲开：① 首屏 runAll() 可能早于 galleryblock.js，那时 <ul> 还是空的，存下来再还原等于把页码条清空
  if (pagerSnapshot === null && ul.innerHTML !== ourPagerHtml && lookComplete(ul)) {
    pagerSnapshot = ul.innerHTML;
  }

  const link = (n: number) => `<li><a href="${pageHref(n)}">${n}</a></li>`;
  const items: string[] = [];
  if (cur > 1) items.push(link(1));
  if (cur > 4) items.push('<li>...</li>');
  if (cur > 3) items.push(link(cur - 2));
  if (cur > 2) items.push(link(cur - 1));
  items.push(`<li>${cur}</li>`);
  if (last > 0) {
    if (cur + 1 <= last) items.push(link(cur + 1));
    if (cur + 2 <= last) items.push(link(cur + 2));
    if (cur + 3 <= last) {
      if (cur + 4 <= last) items.push('<li>...</li>');
      items.push(link(last));
    }
  } else {
    // 总页数未知（站点没画出尾部页码）：只往后画两条，不编造 `/总数`
    items.push(link(cur + 1));
    items.push(link(cur + 2));
  }

  const html = items.join('');
  if (html !== pagerHtml) {
    ul.innerHTML = html;
    pagerHtml = html;
    ourPagerHtml = html;
  }
  document.documentElement.dataset.heSeamlessPager = String(cur);
}

/** 还原底部页码条到站点原始快照（关闭无缝加载 / 总开关关闭时） */
export function restorePager(): void {
  const ul = pagerUl();
  if (ul && pagerSnapshot !== null) ul.innerHTML = pagerSnapshot;
  pagerSnapshot = null;
  pagerHtml = '';
  ourPagerHtml = '';
  delete document.documentElement.dataset.heSeamlessPager;
}

function hideMore(): void {
  document.querySelector('.he-more')?.remove();
}

/** 撤掉我们追加过的所有卡片，把列表还原成「只有站点自己的第 1 页」。seenIds 也要放开这些 id —— 它们已经不在页面上了，不能继续算「见过」。 */
function dropAppended(): void {
  if (appended.length === 0) {
    loadedPages = 0;
    return;
  }
  for (const el of appended.splice(0)) {
    el.remove();
    const a = el.querySelector<HTMLAnchorElement>('a[href]');
    const m = a && /-(\d+)\.html$/.exec(a.getAttribute('href') ?? '');
    if (m) seenIds.delete(m[1]);
  }
  loadedPages = 0;
  lastPage = 0;
  lastFailed = false;
  delete document.documentElement.dataset.heSeamlessAdded;
  delete document.documentElement.dataset.heSeamlessImg;
  delete document.documentElement.dataset.heSeamless;
}

/** 卡片列表末尾、底部页码条之前的「加载下一页」块。只在「已到自动加载上限」或「已到最后一页」时出现，其余情况移除。 */
function renderMore(startPage: number): void {
  const box = container();
  if (!box) return;
  const total = totalPages();
  const cur = startPage + loadedPages;
  const atEnd = total > 0 && cur >= total;
  const reachedCap = loadedPages >= cap;

  if (!atEnd && !reachedCap) {
    hideMore();
    return;
  }

  let el = document.querySelector<HTMLElement>('.he-more');
  if (!el) {
    el = document.createElement('div');
    el.className = 'he-more';
    box.insertAdjacentElement('afterend', el);
  }

  const cards = box.children.length;
  const meta = atEnd
    ? `已加载 ${cur}${total > 0 ? ` / ${total}` : ''} 页 · ${cards} 个作品 · 已经是最后一页`
    : `已加载 ${cur}${total > 0 ? ` / ${total}` : ''} 页 · ${cards} 个作品`;

  const label = lastFailed
    ? '加载失败，点此重试'
    : atEnd
      ? '已经是最后一页'
      : `加载下一页（第 ${cur + 1} 页）`;

  const signature = `${label}|${meta}`;
  if (el.dataset.heSig !== signature) {
    el.dataset.heSig = signature;
    el.innerHTML = `<button type="button" class="he-more-btn"${atEnd ? ' disabled' : ''}>${label}</button><span class="he-more-meta">${meta}</span>`;
  }
}

function onMoreClick(e: MouseEvent): void {
  const btn = (e.target as Element | null)?.closest?.('.he-more-btn');
  if (!btn || (btn as HTMLButtonElement).disabled) return;
  e.preventDefault();
  // 手动补一页：上限 +1，之后滚动仍按新上限自动加载。cap 是「还能再追加几页」，对外暴露的 heSeamlessCap 是总页数，所以要 +1。
  cap = loadedPages + 1;
  document.documentElement.dataset.heSeamlessCap = String(cap + 1);
  lastFailed = false;
  if (searchMode) void loadNextSearch();
  else void loadNext(true);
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
    // 追加的卡片**关掉原生懒加载**。
    //
    // 为什么必须改：这些卡片是用户滚到页底那一刻才插进来的，天然落在视口下方。
    // 保留 loading=lazy 时浏览器要等它们接近视口才发请求，于是用户看到的是一排
    // 深色占位块（.dj-img1 的 background-color: #272733）—— 表现就是「无缝加载出来的
    // 画廊预览图没加载出来」，而首屏那 25 张因为是站点自己 flip 的、早就加载过了。
    // 追加量本身有上限（一次 25 张、最多 cap 页），改成 eager 不会把流量打爆。
    if (el.loading !== 'eager') el.loading = 'eager';
  });
  return flipped;
}


// ---------- 搜索页 ----------
//
// 搜索页与普通列表页**完全不同**：站点（results.js）先把全部结果 id 拉进
// window.results，再按 location.hash（#2、#3…）切出 25 个渲染。
// 它根本不发 nozomi Range 请求，所以 parseListState 对 /search 一律返回 null。
//
// 我们用「probe 转发 window.results + 自己按 25 一批追加」的办法接管：
// 追加的卡片与原站同源（galleryblock/<id>.html），视觉与行为一致。

/** 搜索页的完整 id 列表（由 probe 从 MAIN world 转发过来） */
let searchIds: string[] = [];
/** 搜索页已经渲染到第几个 id（追加指针） */
let searchCursor = 0;
/** 搜索页模式：一旦收到 id 列表就置位，退出（换页/关闭）时清掉 */
let searchMode = false;

/** 供 probe 消息调用：拿到搜索页的完整 id 列表 */
export function setSearchIds(ids: string[]): void {
  if (!enabled) return;
  searchMode = true;
  searchIds = ids;
  // 页面上已有的卡片算作已渲染（顺序与 window.results 一致）
  searchCursor = Math.min(ids.length, document.querySelectorAll('.gallery-content > *').length);
  document.documentElement.dataset.heSeamlessTotal = String(ids.length);
}

/** 搜索页还能不能再追加 */
function searchHasMore(): boolean {
  return searchMode && searchCursor < searchIds.length;
}

/** 搜索页追加一批（25 个），复用普通列表页的 fetchBlock + flipLazyImages */
async function loadNextSearch(): Promise<void> {
  if (!enabled || busy || !searchHasMore()) return;
  const box = container();
  if (!box) return;
  busy = true;
  try {
    const batch = searchIds.slice(searchCursor, searchCursor + GALLERIES_PER_PAGE);
    const domain = cdnDomain();
    const htmls = await Promise.all(batch.map((id) => fetchBlock(domain, id).catch(() => '')));
    const frag = document.createElement('div');
    frag.innerHTML = htmls.join('');
    const cards = [...frag.children];
    for (const el of cards) {
      box.appendChild(el);
      if (el instanceof HTMLElement) appended.push(el);
    }
    const flipped = cards.reduce<number>((n, el) => n + flipLazyImages(el), 0);
    searchCursor += batch.length;
    loadedPages++;
    lastFailed = false;
    document.documentElement.dataset.heSeamless = searchHasMore() ? 'search:' + loadedPages : 'end';
    document.documentElement.dataset.heSeamlessAdded = String(
      Number(document.documentElement.dataset.heSeamlessAdded ?? '0') + cards.length
    );
    document.documentElement.dataset.heSeamlessImg = String(
      Number(document.documentElement.dataset.heSeamlessImg ?? '0') + flipped
    );
    renderMoreSearch();
  } catch (err) {
    lastFailed = true;
    document.documentElement.dataset.heSeamless = 'error';
    console.warn('[hitomi-enhancer] 搜索页无缝加载失败', err);
  } finally {
    busy = false;
  }
}

/** 搜索页的「加载下一页」块：搜索页没有真分页，用已加载条数 / 总数表达 */
function renderMoreSearch(): void {
  const box = container();
  if (!box) return;
  const atEnd = !searchHasMore();
  const reachedCap = loadedPages >= cap;
  if (!atEnd && !reachedCap) {
    hideMore();
    return;
  }
  let el = document.querySelector<HTMLElement>('.he-more');
  if (!el) {
    el = document.createElement('div');
    el.className = 'he-more';
    box.insertAdjacentElement('afterend', el);
  }
  const meta = atEnd
    ? `已加载 ${searchCursor} / ${searchIds.length} 个作品 · 已经是最后一页`
    : `已加载 ${searchCursor} / ${searchIds.length} 个作品`;
  const label = lastFailed ? '加载失败，点此重试' : atEnd ? '已经是最后一页' : '加载更多';
  const signature = label + '|' + meta;
  if (el.dataset.heSig !== signature) {
    el.dataset.heSig = signature;
    el.innerHTML = `<button type="button" class="he-more-btn"${atEnd ? ' disabled' : ''}>${label}</button><span class="he-more-meta">${meta}</span>`;
  }
}

/** 追加下一页。@param manual true = 用户点了末页按钮（忽略 cap，同时把 cap 抬到 +1） */
async function loadNext(manual = false): Promise<void> {
  if (!enabled || busy) return;
  const box = container();
  if (!box) return;
  const state = parseListState(location.href);
  if (!state) return;

  const total = totalPages();
  if (total > 0 && state.page + loadedPages >= total) {
    document.documentElement.dataset.heSeamless = 'end';
    renderMore(state.page);
    return;
  }
  if (!manual && loadedPages >= cap) {
    document.documentElement.dataset.heSeamless = 'cap';
    renderMore(state.page);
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
      lastPage = nextPage;
      return;
    }
    const domain = cdnDomain();
    const fresh = ids.filter((id) => !seenIds.has(id));
    if (fresh.length === 0) {
      // 整页都是重复（站点分页有重叠），记下来避免反复请求同一页
      loadedPages++;
      document.documentElement.dataset.heSeamless = loadedPages >= cap ? 'cap' : 'dup';
      renderMore(state.page);
      return;
    }
    const htmls = await Promise.all(fresh.map((id) => fetchBlock(domain, id).catch(() => '')));
    const frag = document.createElement('div');
    frag.innerHTML = htmls.join('');
    const cards = [...frag.children];
    for (const el of cards) {
      box.appendChild(el);
      if (el instanceof HTMLElement) appended.push(el);
      const a = el.querySelector<HTMLAnchorElement>('a[href]');
      const m = a && /-(\d+)\.html$/.exec(a.getAttribute('href') ?? '');
      if (m) seenIds.add(m[1]);
    }
    // 新卡片的图片还是 data-src 占位（见 flipLazyImages 注释），必须自己翻一遍
    const flipped = cards.reduce<number>((n, el) => n + flipLazyImages(el), 0);
    loadedPages++;
    lastPage = nextPage;
    lastFailed = false;
    // 到达上限就直接记成 cap：此时页面已经到底，再 scrollTo 同一位置不会产生 scroll 事件，
    // 若仍写 page:N，要等下一次真实滚动才会进 cap 分支，界面与调试态会一直悬着。
    document.documentElement.dataset.heSeamless = loadedPages >= cap ? 'cap' : `page:${nextPage}`;
    document.documentElement.dataset.heSeamlessAdded = String(
      Number(document.documentElement.dataset.heSeamlessAdded ?? '0') + cards.length
    );
    document.documentElement.dataset.heSeamlessImg = String(
      Number(document.documentElement.dataset.heSeamlessImg ?? '0') + flipped
    );
    // 页码条与末页按钮都要跟着实际加载到的页走
    syncPager(nextPage, total);
    renderMore(state.page);
  } catch (err) {
    lastFailed = true;
    document.documentElement.dataset.heSeamless = 'error';
    renderMore(state.page);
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
  scrollTimer = window.setTimeout(() => {
    if (searchMode) void loadNextSearch();
    else void loadNext();
  }, 120);
}

export function initSeamless(): void {
  if (installed) return;
  installed = true;
  window.addEventListener('scroll', onScroll, { passive: true });
  // 末页按钮用事件委托，卡片追加/重绘都不需要重新绑定
  document.addEventListener('click', onMoreClick, true);
}

/** 开启/关闭无缝加载，并更新自动加载页数。注意是总页数不是额外页数：设 10 = 当前页 + 自动追加 9 页 = 一共 10 页。 */
export function setSeamless(on: boolean, pages = DEFAULT_CAP): void {
  enabled = on;
  if (!on) {
    document.documentElement.dataset.heSeamless = 'off';
    hideMore();
    restorePager();
    dropAppended();
    return;
  }
  if (!installed) initSeamless();
  collectSeenIds();

  // 搜索页：站点自己按 hash 分页，没有 nozomi。走 search 分支（id 列表由 probe 转发）。
  if (/^\/search(\.html)?$/i.test(location.pathname)) {
    searchMode = Array.isArray(searchIds) && searchIds.length > 0;
    if (searchMode) {
      document.documentElement.dataset.heSeamless = searchHasMore() ? 'search:' + loadedPages : 'end';
      renderMoreSearch();
    }
    return;
  }

  // 面板里改了页数要当场上限，不用刷新页面。
  const wanted = Math.max(1, Math.min(50, Math.round(pages) || DEFAULT_CAP));
  // 内部 cap 记的是「最多再追加几页」，所以要减掉已经显示的第 1 页；对外暴露的 heSeamlessCap 是总页数（cap + 1），跟设置项语义一致。
  const capOf = (total: number): number => Math.max(0, total - 1);
  // 只在「设置值真的变了」时把 cap 拉回设置值。
  // 不能用 loadedPages < cap 之类的关系去推 —— 用户点过末页按钮后 cap 已大于设置值，
  // runAll() 每次都被 MutationObserver 触发，那种写法会把手动追加的上限吞回去。
  if (wanted !== appliedCap) {
    appliedCap = wanted;
    cap = capOf(wanted);
  }
  document.documentElement.dataset.heSeamlessCap = String(cap + 1);

  // runAll() 会被 MutationObserver 反复调用，而追加卡片本身又会触发它 —— 所以不能无条件重置计数，否则刚追加一页就被清零、一直从第 2 页重抓。
  // 只有真的换了页面（href 变了）才重置。
  if (lastHref !== location.href) {
    lastHref = location.href;
    const state = parseListState(location.href);
    loadedPages = 0;
    lastFailed = false;
    cap = capOf(wanted);
    appliedCap = wanted;
    lastPage = state?.page ?? 1;
    document.documentElement.dataset.heSeamless = 'on';
    document.documentElement.dataset.heSeamlessCap = String(cap + 1);
    // 换页后页码条是站点新画的，快照作废；总页数也要重新从新页面上读
    pagerSnapshot = null;
    pagerHtml = '';
    ourPagerHtml = '';
    knownTotal = 0;
    hideMore();
    if (state) {
      syncPager(state.page, totalPages());
      renderMore(state.page);
    }
    // 首屏不足一屏时不会触发 scroll，主动检查一次。
    //
    // 为什么排三次而不是一次：这几次打点的含义各不相同，缺一个就会漏。
    //  - 600ms  站点卡片的懒加载图还没换真图，页面高度偏矮，「到底了」是误判
    //  - 1600ms 图陆续到位；站点的 galleryblock.js 也在这附近才补完页码条
    // - 3200ms 兜底网络慢的情况更关键的一种情况：浏览器恢复滚动位置到页底时不会派发 scroll 事件，
    // 于是 onScroll 永远不触发 —— 用户刷新一个已经滚到底的列表页，无缝加载就不工作了。
    for (const delay of [600, 1600, 3200]) {
      window.setTimeout(() => {
        if (enabled && !busy && nearBottom() && document.documentElement.dataset.heSeamless !== 'cap') {
          void loadNext();
        }
      }, delay);
    }
  } else {
    // 别覆盖掉 loadNext 刚写的 page:N / end / cap，runAll 会被频繁调用
    const cur = document.documentElement.dataset.heSeamless;
    if (!cur || cur === 'off') document.documentElement.dataset.heSeamless = 'on';
    // 关掉再打开时（同 href）页码条已被 restorePager 还原，这里重新同步回实际页码
    const state = parseListState(location.href);
    if (state) {
      syncPager(state.page + loadedPages, totalPages());
      renderMore(state.page);
    }
  }
}

/** 供调试/verify 读取内部状态 */
export function seamlessState(): {
  enabled: boolean;
  loadedPages: number;
  lastPage: number;
  cap: number;
  seen: number;
} {
  return { enabled, loadedPages, lastPage, cap, seen: seenIds.size };
}
