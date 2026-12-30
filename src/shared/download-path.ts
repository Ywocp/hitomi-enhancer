const IMAGE_EXTENSION = /\.(webp|avif|png|jpe?g|gif)$/i;
const WINDOWS_DEVICE = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\s*\.|$)/i;

/** A single portable path component. Reserve room for the ID, volume suffix and extension. */
export function cleanDownloadTitle(title: string, maxBytes = 160): string {
  const cleaned = title.normalize('NFC')
    .replace(/[\\/:*?"<>|\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/g, '');
  const encoder = new TextEncoder();
  let result = '';
  let bytes = 0;
  for (const char of cleaned) {
    bytes += encoder.encode(char).length;
    if (bytes > maxBytes) break;
    result += char;
  }
  result = result.replace(/[. ]+$/g, '');
  return WINDOWS_DEVICE.test(result) ? '_' + result : result;
}

export function downloadFolder(title: string, galleryId: number): string {
  const base = cleanDownloadTitle(title);
  return `hitomi/${base || 'gallery'} [${galleryId}]`;
}

export function galleryZipStem(author: string, title: string, language: string, pageCount?: number, multipleAuthors = false): string {
  const creator = cleanDownloadTitle(author, 60) || 'NA';
  const name = cleanDownloadTitle(title, 128) || 'NA';
  const tag = language.trim().toLowerCase();
  const lang = ['na', 'n/a', 'not-applicable', 'unknown'].includes(tag) ? 'NA' : cleanDownloadTitle(tag, 24) || 'NA';
  const pages = typeof pageCount === 'number' && Number.isSafeInteger(pageCount) && pageCount > 0 ? pageCount : 'NA';
  return '[' + creator + (multipleAuthors && creator !== 'NA' ? '+' : '') + ']' + name + '[' + lang + '][' + pages + ']';
}

export function imageExtension(url: URL, fallback: 'webp' | 'avif'): string {
  return IMAGE_EXTENSION.exec(url.pathname)?.[1].toLowerCase() ?? fallback;
}

export function exactDownloadPath(path: string, relativeName: string): boolean {
  const normalize = (value: string) => value.replace(/\\/g, '/');
  const actual = normalize(path);
  return actual === relativeName || actual.endsWith('/' + relativeName);
}
