import { shouldRunContentFrame } from './preview-frame';

// Do not install the full extension in unrelated same-site frames (ads, embeds, etc.).
// The normal top-level page and the extension-owned gallery preview retain the same runtime.
if (shouldRunContentFrame()) void import('./index');
