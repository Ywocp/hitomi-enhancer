import { GALLERY_PREVIEW_FRAME_ID, previewParentWorkerId } from './preview-frame';

/** Match only a gallery card's cover/title, never its tag or author links. */
const GALLERY_LINK = '.gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a';
const DIALOG_ID = 'hitomi-enhancer-gallery-preview';
const STYLE_ID = 'hitomi-enhancer-gallery-preview-host-style';

let enabled = false;
let workerId = '';
let disposeCurrent: ((immediate?: boolean) => void) | null = null;
let installed = false;
let previewFrameListener: ((frame: HTMLIFrameElement | null, reloaded?: boolean) => void) | undefined;

function galleryUrl(anchor: HTMLAnchorElement): string | null {
  if (!anchor.hasAttribute('href') || anchor.hasAttribute('download')) return null;
  try {
    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol) ||
        !/\/(?:[^/]+-)?\d+\.html$/i.test(url.pathname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

function injectStyle(): void {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
#${DIALOG_ID}[open]{position:fixed;inset:auto;top:var(--he-preview-top,0px);left:var(--he-preview-left,0px);
  width:var(--he-preview-width,100vw);height:calc(100dvh - var(--he-preview-top,0px));
  max-width:none;max-height:none;margin:0;padding:0;box-sizing:border-box;overflow:hidden;
  border:1px solid #53617b;background:#fff;color:#333;box-shadow:0 4px 16px rgba(0,0,0,.25);
  z-index:901;display:flex;flex-direction:column;animation:he-preview-enter 300ms ease-out both}
#${DIALOG_ID}[open].he-preview-closing{animation:he-preview-exit 260ms ease-in both}
#${DIALOG_ID}[open].he-preview-closing>*{pointer-events:none}
@keyframes he-preview-enter{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes he-preview-exit{from{transform:var(--he-preview-exit-from,translateY(0))}to{transform:translateY(100%)}}
@media (prefers-reduced-motion:reduce){#${DIALOG_ID}[open],#${DIALOG_ID}[open].he-preview-closing{animation:none}}
/* Let an explicitly expanded site menu rise over the preview, but not overflowing inactive navigation. */
body.he-sticky:has(> #${DIALOG_ID}[open]) .navbar:has(nav.active),
body.he-sticky:has(> #${DIALOG_ID}[open]) .navbar:has(#lang-drop.active),
body.he-sticky:has(> #${DIALOG_ID}[open]) .navbar:has(.search-input.active #search-suggestions:not(:empty)){z-index:902!important}
html.he-compact-nav body.he-sticky:has(> #${DIALOG_ID}[open]) .navbar .header-table:has(.search-input.active #search-suggestions:not(:empty)){overflow:visible!important}
#${DIALOG_ID} .he-gallery-preview-actions{flex:0 0 32px;display:flex;align-items:center;justify-content:space-between;
  box-sizing:border-box;min-height:32px;padding:0 6px;background:#53617b;color:#fff;font:14px/1.4 Arial,sans-serif}
#${DIALOG_ID} .he-gallery-preview-actions a,#${DIALOG_ID} .he-gallery-preview-actions button{color:inherit;font:inherit}
#${DIALOG_ID} .he-gallery-preview-actions a{padding:4px;text-decoration:underline}
#${DIALOG_ID} .he-gallery-preview-actions button{border:0;background:transparent;cursor:pointer;padding:3px 8px}
#${DIALOG_ID} .he-gallery-preview-actions :focus-visible{outline:2px solid currentColor;outline-offset:1px}
#${DIALOG_ID} .he-gallery-preview-body{position:relative;flex:1 1 auto;min-height:0}
#${GALLERY_PREVIEW_FRAME_ID}{display:block;width:100%;height:100%;border:0;background:#fff}
#${DIALOG_ID} .he-gallery-preview-status{position:absolute;top:8px;left:8px;right:8px;display:block;
  padding:8px;text-align:center;background:#fff;color:#333;font:14px/1.5 Arial,sans-serif;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.2)}
#${DIALOG_ID} .he-gallery-preview-status[hidden]{display:none}
html.he-dark #${DIALOG_ID},html.he-dark #${GALLERY_PREVIEW_FRAME_ID},
html.he-dark #${DIALOG_ID} .he-gallery-preview-status{background:#181a1b;color:#e8e6e3}
`;
  (document.head ?? document.documentElement).appendChild(style);
}

function closePreview(): void {
  disposeCurrent?.();
}

function openPreview(url: string, opener: HTMLAnchorElement): boolean {
  disposeCurrent?.(true);
  injectStyle();
  const dialog = document.createElement('dialog');
  dialog.id = DIALOG_ID;
  dialog.setAttribute('aria-label', '画廊详情');
  const actions = document.createElement('div');
  actions.className = 'he-gallery-preview-actions';
  const full = document.createElement('a');
  full.href = url;
  full.target = '_blank';
  full.rel = 'noopener';
  full.textContent = '在新标签页打开';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '关闭';
  close.setAttribute('aria-label', '关闭画廊详情');
  close.addEventListener('click', closePreview);
  actions.append(full, close);
  const body = document.createElement('div');
  body.className = 'he-gallery-preview-body';
  const frame = document.createElement('iframe');
  frame.id = GALLERY_PREVIEW_FRAME_ID;
  frame.title = '画廊详情';
  frame.allowFullscreen = true;
  frame.dataset.heWorkerId = workerId;
  const status = document.createElement('div');
  status.className = 'he-gallery-preview-status';
  status.setAttribute('role', 'status');
  status.hidden = true;
  body.append(frame, status);
  dialog.append(actions, body);

  let closed = false;
  let closing = false;
  let contextDetached = false;
  let closeTimer = 0;
  let raf = 0;
  let observedNavbar: Element | null = null;
  let layoutObserver: MutationObserver | null = null;
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(updatePosition) : null;
  function updatePosition(): void {
    if (closed) return;
    const navbar = document.querySelector<HTMLElement>('.navbar');
    if (navbar !== observedNavbar) {
      if (observedNavbar) observer?.unobserve(observedNavbar);
      layoutObserver?.disconnect();
      observedNavbar = navbar;
      if (navbar) {
        observer?.observe(navbar);
        layoutObserver = new MutationObserver(schedulePosition);
        layoutObserver.observe(navbar, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style'],
        });
      }
    }
    const rect = navbar?.getBoundingClientRect();
    const top = Math.max(0, Math.min(window.innerHeight - 48, Math.ceil(rect?.bottom ?? 0)));
    const left = Math.max(0, Math.min(window.innerWidth - 1, Math.floor(rect?.left ?? 0)));
    const right = Math.max(left + 1, Math.min(window.innerWidth, Math.ceil(rect?.right ?? window.innerWidth)));
    dialog.style.setProperty('--he-preview-top', `${top}px`);
    dialog.style.setProperty('--he-preview-left', `${left}px`);
    dialog.style.setProperty('--he-preview-width', `${right - left}px`);
  }
  function schedulePosition(): void {
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; updatePosition(); });
  }
  function onKey(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    const doc = event.currentTarget as Document;
    // The in-frame reader consumes Escape itself; don't close both layers at once.
    if (doc.documentElement.classList.contains('he-reading')) return;
    event.preventDefault();
    closePreview();
  }
  let innerDocument: Document | null = null;
  function frameLoaded(): void {
    if (closed || closing) return;
    // A navigation replaces the current document. Clear its old panel data and request a fresh snapshot.
    previewFrameListener?.(frame, true);
    try {
      const doc = frame.contentDocument;
      if (!doc) {
        window.clearTimeout(timeout);
        status.textContent = '画廊无法嵌入，请使用左上角在新标签页打开。';
        status.hidden = false;
        return;
      }
      innerDocument?.removeEventListener('keydown', onKey, true);
      innerDocument = doc;
      innerDocument.addEventListener('keydown', onKey, true);
      if (doc.URL === 'about:blank') return;
      window.clearTimeout(timeout);
      if (new URL(doc.URL).origin !== location.origin || !doc.querySelector('.gallery, #gallery-brand')) {
        status.textContent = '画廊无法嵌入，请使用左上角在新标签页打开。';
        status.hidden = false;
        return;
      }
      status.hidden = true;
    } catch {
      window.clearTimeout(timeout);
      status.textContent = '画廊无法嵌入，请使用左上角在新标签页打开。';
      status.hidden = false;
    }
  }
  const timeout = window.setTimeout(() => {
    if (!closed && !closing) {
      status.textContent = '画廊加载较慢或无法嵌入，可使用左上角在新标签页打开。';
      status.hidden = false;
    }
  }, 12000);
  const cleanup = (): void => {
    if (closed) return;
    closed = true;
    window.clearTimeout(timeout);
    window.clearTimeout(closeTimer);
    if (raf) cancelAnimationFrame(raf);
    observer?.disconnect();
    layoutObserver?.disconnect();
    frame.removeEventListener('load', frameLoaded);
    window.removeEventListener('resize', schedulePosition);
    window.removeEventListener('scroll', schedulePosition, true);
    document.removeEventListener('keydown', onKey, true);
    innerDocument?.removeEventListener('keydown', onKey, true);
    dialog.remove();
    if (disposeCurrent === dispose) {
      disposeCurrent = null;
      if (!contextDetached) previewFrameListener?.(null);
    }
    if (opener.isConnected) opener.focus({ preventScroll: true });
  };
  const dispose = (immediate = false): void => {
    if (closed) return;
    if (immediate || !dialog.open || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (dialog.open) dialog.close();
      cleanup();
      return;
    }
    if (closing) return;
    // Continue from the current position if closed before the entrance finishes.
    dialog.style.setProperty('--he-preview-exit-from', getComputedStyle(dialog).transform);
    closing = true;
    contextDetached = true;
    previewFrameListener?.(null);
    dialog.classList.add('he-preview-closing');
    const onAnimationEnd = (event: AnimationEvent): void => {
      if (event.target === dialog && event.animationName === 'he-preview-exit') finish();
    };
    const finish = (): void => {
      dialog.removeEventListener('animationend', onAnimationEnd);
      if (dialog.open) dialog.close();
      cleanup();
    };
    dialog.addEventListener('animationend', onAnimationEnd);
    closeTimer = window.setTimeout(finish, 340);
  };
  disposeCurrent = dispose;
  frame.addEventListener('load', frameLoaded);
  dialog.addEventListener('close', cleanup, { once: true });
  frame.src = url;
  document.body.appendChild(dialog);
  updatePosition();
  window.addEventListener('resize', schedulePosition, { passive: true });
  window.addEventListener('scroll', schedulePosition, { passive: true, capture: true });
  document.addEventListener('keydown', onKey, true);
  try {
    // Non-modal keeps the original navbar visible and interactive.
    dialog.show();
    previewFrameListener?.(frame);
    return true;
  } catch {
    cleanup();
    return false;
  }
}

function onGalleryClick(event: MouseEvent): void {
  if (!enabled || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const anchor = (event.target as Element | null)?.closest?.(GALLERY_LINK) as HTMLAnchorElement | null;
  if (!anchor) return;
  const url = galleryUrl(anchor);
  if (!url) return;
  if (previewParentWorkerId()) {
    // Request a separate window synchronously, while the browser still has user activation.
    try {
      const child = window.open('', '_blank', 'popup');
      if (child) {
        child.opener = null;
        child.location.replace(url);
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
    } catch {
      // Browser policy may forbid popups: preserve an ordinary new-tab fallback below.
    }
    anchor.target = '_blank';
    anchor.rel = [...new Set(`${anchor.rel} noopener`.trim().split(/\s+/))].join(' ');
    return;
  }
  if (openPreview(url, anchor)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}

/** Reuse the stored setting so old exports and synced preferences stay compatible. */
export function configureGalleryPreview(
  on: boolean,
  targetWorkerId = '',
  onFrameChange?: (frame: HTMLIFrameElement | null, reloaded?: boolean) => void,
): void {
  if (onFrameChange) previewFrameListener = onFrameChange;
  enabled = on;
  if (targetWorkerId) workerId = targetWorkerId;
  if (on) {
    if (!installed) {
      document.addEventListener('click', onGalleryClick, true);
      installed = true;
    }
    return;
  }
  disposeCurrent?.(true);
  if (installed) {
    document.removeEventListener('click', onGalleryClick, true);
    installed = false;
  }
  document.getElementById(STYLE_ID)?.remove();
}
