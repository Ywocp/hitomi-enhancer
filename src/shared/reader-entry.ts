/**
 * 站点上「进阅读」的入口选择器（guard 与 reader 共用一份）。
 *
 * 放在 shared 而不是 reader.ts，是因为拦截脚本 `src/content/guard.ts` 必须在
 * `document_start` 就注册 capture 监听，不能为了一个常量去 import 整个阅读器
 * （那会把浮层的全部代码提前拉进页面，且引入对 DOM 的依赖）。
 */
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
 * 缩略图在第几张 → 作为阅读起始页。
 *
 * 只有「列表里的缩略图」才带页码；封面 / Read Online 按钮 / 标题链接一律从第 1 页开始
 * （它们所在容器里还混着别的元素，按兄弟序号算会错位）。
 */
export function entryStartIndex(a: Element): number {
  const list = a.closest('ul, ol');
  if (!list) return 0;
  const holder = a.closest('li') ?? a;
  if (holder.parentElement !== list) return 0;
  const idx = Array.from(list.children).indexOf(holder);
  return idx > 0 ? idx : 0;
}
