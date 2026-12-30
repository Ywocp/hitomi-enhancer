/**
 * 阅读入口的「抢跑」拦截（document_start 注入）。
 *
 * 为什么需要单独一条 content script：
 *  - 主脚本（content.js）是 document_end 注入，而站点在 **85ms** 就把「在线阅读」按钮
 *    塞进 DOM（实测 Edge 156：`#read-online-button` 出来 85ms，主脚本挂上监听 298ms）。
 *    这段窗口里点一下，就是一次原生 `/reader/` 跳转 —— 用户报的「有时会加载到原生阅读」。
 *  - document_start 早于页面所有脚本，此时注册 capture 监听才能真正抢先。
 *
 * 它只做最低限度的事：命中入口就拦下、记下用户点的是哪个节点，不做任何判断。
 * 真正的决策（开浮层 / 退回原生）由主脚本做 —— 主脚本一就绪就会把
 * `__heReaderMainReady` 置位，本拦截器随即退场，不会和主脚本抢事件。
 */
import { READER_ENTRY_SELECTOR, isPagerAnchor } from '../shared/reader-entry';
import { markPreviewDocument, shouldRunContentFrame } from './preview-frame';

interface GuardState {
  /** 主脚本已接管，本拦截器不再处理任何点击 */
  mainReady?: boolean;
  /** 主脚本还没就绪时被拦下的那一次点击 */
  pending?: { el: HTMLAnchorElement; at: number };
}

if (shouldRunContentFrame()) {
  markPreviewDocument();
  const w = window as unknown as { __heReaderGuard?: GuardState };
  const state: GuardState = (w.__heReaderGuard ??= {});

  // 自证注入：guard 是独立 content script，出问题时第一件要确认的就是「它到底跑没跑」。这个标记只写一次，可供 verify 与人工排查读取。
  try {
    document.documentElement.dataset.heGuard = '1';
  } catch {
    /* documentElement 还不存在时忽略，监听照样有效 */
  }

  document.addEventListener(
    'click',
    (e: MouseEvent) => {
      if (state.mainReady) return;
      // 中键 / 修饰键点击交给浏览器（Ctrl+click 是开新标签，不该被吞）
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.(READER_ENTRY_SELECTOR) as HTMLAnchorElement | null;
      // 分页条不是阅读入口（点页码应该翻缩略图网格，不是跳进阅读器）
      if (!a || isPagerAnchor(a)) return;
      // 主脚本还不存在，只能先无条件拦下，否则站点的冒泡处理会立刻改 location
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      state.pending = { el: a, at: Date.now() };
    },
    true
  );
}
