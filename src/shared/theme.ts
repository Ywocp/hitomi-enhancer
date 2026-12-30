export type ThemeMode = 'light' | 'dark' | 'auto';

export interface ThemeSettings {
  mode: ThemeMode;
  /** Local wall-clock time, 24-hour HH:mm. */
  start: string;
  end: string;
}

export const DEFAULT_THEME: ThemeSettings = { mode: 'light', start: '20:00', end: '07:00' };

/** Reject malformed stored/imported values instead of producing an unpredictable schedule. */
export function isClockTime(value: unknown): value is string {
  return typeof value === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function normalizeTheme(raw: unknown): ThemeSettings {
  const input = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw as Partial<ThemeSettings> : {};
  return {
    mode: input.mode === 'dark' || input.mode === 'auto' ? input.mode : 'light',
    start: isClockTime(input.start) ? input.start : DEFAULT_THEME.start,
    end: isClockTime(input.end) ? input.end : DEFAULT_THEME.end,
  };
}

/** Start is inclusive, end is exclusive. Equal endpoints mean no timed dark interval. */
export function isDarkTheme(theme: ThemeSettings, now = new Date()): boolean {
  if (theme.mode === 'dark') return true;
  if (theme.mode !== 'auto') return false;
  const parsed = normalizeTheme(theme);
  const minutes = (value: string): number => Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5));
  const start = minutes(parsed.start);
  const end = minutes(parsed.end);
  const current = now.getHours() * 60 + now.getMinutes();
  if (start === end) return false;
  return start < end ? current >= start && current < end : current >= start || current < end;
}

export interface ThemeWatcher {
  update: (theme: ThemeSettings) => void;
  dispose: () => void;
}

/** Recheck at local minute boundaries and after waking/focus, including device time-zone changes. */
export function watchTheme(initial: ThemeSettings, apply: (dark: boolean) => void): ThemeWatcher {
  let theme = normalizeTheme(initial);
  let timer = 0;
  let disposed = false;
  const refresh = (): void => {
    if (disposed) return;
    window.clearTimeout(timer);
    const now = new Date();
    apply(isDarkTheme(theme, now));
    if (theme.mode === 'auto') {
      const delay = 60_000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 25;
      timer = window.setTimeout(refresh, delay);
    }
  };
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', refresh);
  refresh();
  return {
    update(next) { theme = normalizeTheme(next); refresh(); },
    dispose() {
      disposed = true;
      window.clearTimeout(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    },
  };
}
