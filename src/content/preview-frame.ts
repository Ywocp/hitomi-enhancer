// The detail preview is the only Hitomi child frame in which the extension should run.
export const GALLERY_PREVIEW_FRAME_ID = 'hitomi-enhancer-gallery-preview-frame';
const PREVIEW_STYLE_ID = 'hitomi-enhancer-gallery-preview-style';

/** The parent owns the download worker, so closing the preview does not abort a task. */
export function previewParentWorkerId(): string | null {
  if (window === window.top) return null;
  try {
    const frame = window.frameElement as HTMLIFrameElement | null;
    if (!frame || frame.id !== GALLERY_PREVIEW_FRAME_ID || frame.ownerDocument !== window.parent.document ||
        frame.ownerDocument.getElementById(GALLERY_PREVIEW_FRAME_ID) !== frame ||
        window.parent.location.origin !== location.origin) return null;
    const workerId = frame.getAttribute('data-he-worker-id') ?? '';
    return /^\d{1,10}(?:-\d{1,10}){3}$/.test(workerId) ? workerId : null;
  } catch {
    return null;
  }
}

export function shouldRunContentFrame(): boolean {
  return window === window.top || previewParentWorkerId() !== null;
}

/** Hide the duplicated site chrome, not the actual gallery, reader or related cards. */
export function markPreviewDocument(): void {
  if (!previewParentWorkerId()) return;
  const html = document.documentElement;
  if (!html) {
    document.addEventListener('DOMContentLoaded', markPreviewDocument, { once: true });
    return;
  }
  html.classList.add('he-gallery-preview-frame');
  if (document.getElementById(PREVIEW_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = PREVIEW_STYLE_ID;
  style.textContent = `
html.he-gallery-preview-frame .navbar,
html.he-gallery-preview-frame.he-compact-nav .navbar,
html.he-gallery-preview-frame .donate,
html.he-gallery-preview-frame #hitomi-enhancer-sidebar{display:none!important}
html.he-gallery-preview-frame .content > :not(.cover-column):not(.gallery):not(.gallery-preview){display:none!important}
html.he-gallery-preview-frame body.he-sidebar-on{padding-right:0!important}
`;
  (document.head ?? html).appendChild(style);
}
