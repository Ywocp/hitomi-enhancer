import { shouldRunContentFrame } from '../content/preview-frame';

// Read gallery metadata only in the main page or the extension-owned preview.
if (shouldRunContentFrame()) void import('./probe');
