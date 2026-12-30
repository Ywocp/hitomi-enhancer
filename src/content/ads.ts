/**
 * 广告拦截的 DOM 层清理。
 *
 * DNR（src/shared/ads.ts）负责**不让广告资源下载**，但站点脚本仍会把占位节点插进 DOM：
 *   - `<script class="__clb-2061575" src="//chaseherbalpasty.com/lv/esnk/2061575/code.js">`
 *     —— 加载被拦，但 script 标签留在 DOM 里；
 *   - 广告位容器 `<div class="C9mkDxQ">`（随机 class）套一个 728x90 的
 *     `<iframe id="__clb-2061575_1_container">`，白占一行高度；
 *   - body 下的 `<div class="E5IaTEuzNAt…"><iframe title="offer">` 弹窗层；
 *   - 5 个 1x1 跟踪像素 iframe。
 * 这些必须从 DOM 摘掉，否则页面留着空白条 / 占位高度。
 *
 * 判定「第三方」的边界：只放行 hitomi.la 与 gold-usergeneratedcontent.net（图片 CDN），
 * 与 DNR 规则保持一致。扩展自己的 worker / sidebar 通过 id 白名单显式跳过。
 */

import { GALLERY_PREVIEW_FRAME_ID } from './preview-frame';

const FIRST_PARTY = /(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i;

/** 已知广告脚本路径（脚本加载已被 DNR 拦，这里清 DOM 残留） */
const AD_SCRIPT_PATH = /\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i;

/** 广告节点上的标记（Clocloak `__clb-*`、ExoClick `adsbyexoclick` / `eas6a…`、admp 的 data-* ） */
const AD_MARK = /__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i;

/** 扩展自己的节点，永不清理 */
const OWN_IDS = new Set(['hitomi-enhancer-worker', 'hitomi-enhancer-sidebar', GALLERY_PREVIEW_FRAME_ID]);

function isThirdParty(url: string): boolean {
  try {
    const u = new URL(url, location.href);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    return !FIRST_PARTY.test(u.hostname);
  } catch {
    return false;
  }
}

function isOwn(el: Element): boolean {
  if (el.id && OWN_IDS.has(el.id)) return true;
  return !!el.closest(`#hitomi-enhancer-sidebar, #hitomi-enhancer-worker, #${GALLERY_PREVIEW_FRAME_ID}`);
}

/** 广告 script / iframe / ins 的直接判定 */
function isAdNode(el: Element): boolean {
  const tag = el.tagName;

  if (tag === 'SCRIPT') {
    const src = (el as HTMLScriptElement).src || el.getAttribute('src') || '';
    if (!src) return false;
    if (AD_SCRIPT_PATH.test(src)) return true;
    // 站点自己的 JS 全在 gold-usergeneratedcontent.net；任何第三方脚本都是广告
    return isThirdParty(src);
  }

  if (tag === 'IFRAME') {
    const f = el as HTMLIFrameElement;
    if (isOwn(f)) return false;
    if (f.id && /__clb|ad/i.test(f.id)) return true;
    if (f.title && /offer|ad|sponsor|promo/i.test(f.title)) return true;
    const src = f.src || f.getAttribute('src') || f.getAttribute('data-src') || '';
    if (src && isThirdParty(src)) return true;
    // 无 src 的空壳 iframe：1x1 跟踪像素，或等待注入的广告位
    const r = f.getBoundingClientRect();
    if (!src && (r.width <= 1 || r.height <= 1)) return true;
    if (!src && r.width === 0 && r.height === 0) return true;
    return false;
  }

  if (tag === 'INS') return true;

  const cls = typeof el.className === 'string' ? el.className : '';
  if (AD_MARK.test(cls) || AD_MARK.test(el.id)) return true;
  for (const a of ['data-clocid', 'data-clipid', 'data-admpid', 'data-zoneid']) {
    if (el.hasAttribute(a)) return true;
  }
  return false;
}

// 摘掉广告节点后，向上清理变成空壳的祖先（广告位容器本身）。
// 只清「既没有子元素、也没有非空白文本」的层，且最多上溯 3 层，避免把 .top-content / .container 这类真实布局容器一起干掉。
function pruneEmptyAncestors(start: Element | null): void {
  let el: Element | null = start;
  for (let depth = 0; el && depth < 3; depth += 1) {
    if (el === document.body || el === document.documentElement) return;
    if (el.children.length > 0) return;
    if ((el.textContent ?? '').trim().length > 0) return;
    if (isOwn(el)) return;
    const next: Element | null = el.parentElement;
    el.remove();
    el = next;
  }
}

export interface AdblockResult {
  removed: number;
}

/** 清理当前文档里的广告残留。幂等：已摘掉的节点不会再被选中。 */
export function cleanAds(root: ParentNode = document): AdblockResult {
  const targets: Element[] = [];
  root.querySelectorAll('script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]').forEach((el) => {
    if (isOwn(el)) return;
    if (isAdNode(el)) targets.push(el);
  });

  // 带广告 class 的容器（可能没有 script/iframe 子节点，例如空广告位）
  root.querySelectorAll('div, section, aside').forEach((el) => {
    if (isOwn(el)) return;
    const cls = typeof el.className === 'string' ? el.className : '';
    if (cls && AD_MARK.test(cls) && el.querySelector('iframe, script, ins')) targets.push(el);
  });

  let removed = 0;
  for (const el of targets) {
    if (!el.isConnected) continue;
    const parent = el.parentElement;
    el.remove();
    removed += 1;
    if (parent) pruneEmptyAncestors(parent);
  }

  return { removed };
}

/** 给 verify / 调试用的观测标记 */
export function markAdblockState(enabled: boolean, removed: number): void {
  const de = document.documentElement;
  de.dataset.heAds = enabled ? 'on' : 'off';
  if (removed > 0) de.dataset.heAdsRemoved = String(removed);
}
