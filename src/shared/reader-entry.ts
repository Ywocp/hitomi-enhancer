// 站点上「进阅读」的入口选择器（guard 与 reader 共用一份）。
// 放在 shared 而不是 reader.ts，是因为拦截脚本 `src/content/guard.ts` 必须在 `document_start` 就注册 capture 监听，
// 不能为了一个常量去 import 整个阅读器（那会把浮层的全部代码提前拉进页面，且引入对 DOM 的依赖）。
export const READER_ENTRY_SELECTOR = [
  // 站点自己的「在线阅读」按钮与所有 /reader/ 链接
  'a[href*="/reader/"]',
  '#read-online-button',
  // 封面大图：原站这个 <a> 没有 href，按 href 选抓不到（本项目新增的接管点）
  '.cover a',
  // 标题链接（上游 userscript 也接管这个）
  '#gallery-brand > a',
  // 缩略图列表：点第 N 张从第 N 页开始
  '.gallery-preview a',
  '.thumbnail-list a',
  '.thumbnail-container a',
].join(', ');

/**
 * 这个 <a> 是不是「分页条」，不该被当成阅读入口。
 *
 * 为什么必须单独判一次：大图集的详情页把缩略图网格分页显示，分页条
 * `div.gallery-preview > div.simplePagerContainer > ul.simplePagerNav > li > a[href="#2"]`
 * **就长在 .gallery-preview 里面**，于是被 `ENTRY_SELECTOR` 的 `.gallery-preview a` 命中。
 * 点「2」本该把缩略图网格翻到第 2 组，被接管后走 `entryStartIndex()` 拿到列表下标 1，
 * 变成「打开阅读器并跳到第 2 页」—— 用户看到的就是「点页码直接跳进滚动阅读」。
 *
 * 判据用两条，任一成立即认定是分页条：
 *  - 在**页码条**里（站点用 ul.simplePagerNav / 通用 .pagination、.pager）；
 *  - href 是纯锚点（`#2`）且不含图片 —— 真正的缩略图链接都是 `/reader/<id>.html#N` 且内部有 <img>。
 *
 * 注意 `.simplePagerContainer` **不能算页码条**：分页库（pagination.min.js）把它当作
 * 「整个缩略图网格的外壳」，真正的页码条 `ul.simplePagerNav` 和缩略图 `ul.thumbnail-list`
 * 都是它的子节点。把它放进判据里，会让详情页**所有**缩略图都被误判成分页条 ——
 * 于是锚点上不再写 `data-he-reader-hooked`、点击也不拦截，手机上点缩略图就直接进了
 * 站点原生 `/reader/` 页（v0.7.8 修的正是这个）。
 * 缩略图所在的分页 <li> 类名是 `.simplePagerPage1/2/3…`（表示「第几组缩略图」），
 * 同样不是页码条，绝不能匹配。
 */
export function isPagerAnchor(a: Element): boolean {
  if (a.closest('.simplePagerNav, .pagination, .pager')) return true;
  const href = a.getAttribute('href') ?? '';
  return href.startsWith('#') && a.querySelector('img') === null;
}

/** 缩略图在第几张 → 作为阅读起始页。只有「列表里的缩略图」才带页码 */
export function entryStartIndex(a: Element): number {
  const list = a.closest('ul, ol');
  if (!list) return 0;
  const holder = a.closest('li') ?? a;
  if (holder.parentElement !== list) return 0;
  const idx = Array.from(list.children).indexOf(holder);
  return idx > 0 ? idx : 0;
}
