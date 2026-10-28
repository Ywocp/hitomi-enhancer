/**
 * 「作品标题」进入高亮/屏蔽列表时用的数据形态。
 *
 * 为什么不能直接把标题文本当 slug 存：
 *  - 三栏列表同时承载标签与标题两条来源。标签是 slug（`ahegao` / `full color`），
 *    标题是自由文本（`Shuugaku Ryokou Kaku Aru Beki`）。两者混在一个字符串池里，
 *    面板既没法分组（标题会被当成「标签」组），也没法在点击 chip 时决定「打开画廊列表」
 *    还是「什么都不做」（标题没有对应的标签页）。
 *  - 标题匹配走的是**子串包含**（`applyTitleHighlight` / `titleBlocked`），标签匹配走
 *    `exprMatch` 的等值与后缀。若不加区分，用户收藏了标签 `ahegao` 之后，
 *    所有标题里含 "ahegao" 的作品也会被上色 —— 有时是想要的，但不能是唯一的表达方式。
 *
 * 加 `title:` 前缀把两条语义隔离：带前缀 = 只参与标题子串匹配，不带 = 只参与标签匹配。
 * 用户手输的裸关键字（`heaven burns red`）仍然参与标题匹配，保持向后兼容。
 */
export const TITLE_PREFIX = 'title:';

/** 是不是「作品标题」条目 */
export function isTitleEntry(slug: string): boolean {
  return typeof slug === 'string' && slug.startsWith(TITLE_PREFIX);
}

/** 标题条目的展示/匹配文本（去掉前缀；非标题条目原样返回） */
export function titleTextOf(slug: string): string {
  return isTitleEntry(slug) ? slug.slice(TITLE_PREFIX.length) : slug;
}

/**
 * 把作品标题包成列表条目。
 *
 * 先压掉连续空白与首尾空格：站点标题里常有 `\n` 与多空格（换行排版），
 * 原样存进去之后括号匹配、面板显示都会带上奇怪的空白。
 */
export function titleEntryOf(title: string): string {
  const text = (title ?? '').replace(/\s+/g, ' ').trim();
  return text ? TITLE_PREFIX + text : '';
}
