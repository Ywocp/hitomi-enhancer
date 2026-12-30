import { AUTO_TAG_KEY, EHTAG_KEY } from '../shared/types';
import type { TagSuggestion } from '../shared/search-suggest';

const HAN = /[\u3400-\u9fff\uf900-\ufaff\u{20000}-\u{2fa1f}]/u;
const ITEM = 'li[data-he-tag-suggestion]';

interface Token {
  start: number;
  end: number;
  query: string;
  namespace: string;
  negative: boolean;
}

function inputOf(target: EventTarget | null): HTMLInputElement | null {
  return target instanceof HTMLInputElement && target.id === 'query-input' && target.closest('.navbar .search-input') ? target : null;
}

/** Replace only the token at the cursor, preserving the rest of a multi-tag search. */
function tokenAt(input: HTMLInputElement): Token | null {
  const text = input.value;
  const cursor = input.selectionStart ?? text.length;
  if (input.selectionEnd !== cursor) return null;
  let start = cursor;
  let end = cursor;
  while (start > 0 && !/\s/u.test(text[start - 1])) start--;
  while (end < text.length && !/\s/u.test(text[end])) end++;
  const token = text.slice(start, end);
  if (!token || !HAN.test(token)) return null;
  const match = /^(-)?(?:([a-z]+):)?(.+)$/iu.exec(token);
  if (!match || !HAN.test(match[3]) || match[3].length > 128) return null;
  return { start, end, query: match[3], namespace: (match[2] ?? '').toLowerCase(), negative: !!match[1] };
}

let installed = false;
let composing = false;
let resettingNative = false;
let filling = false;
let requestId = 0;
let timer = 0;
let storageTimer = 0;
let nativeTimer = 0;
let dispatchingNative = false;
let lastNativeValue: { input: HTMLInputElement; value: string; fromFallback?: boolean; at?: number } | null = null;
let lastNativeEdit: { input: HTMLInputElement; value: string; insertedWhitespace: boolean } | null = null;
let nativeSuppressedInput: HTMLInputElement | null = null;
let currentInput: HTMLInputElement | null = null;
let ownedActiveInput: HTMLInputElement | null = null;
let trackedToken: (Token & { input: HTMLInputElement }) | null = null;
let selected = -1;
let suppressKeyup = '';

function suggestionList(input: HTMLInputElement): HTMLUListElement | null {
  return input.closest('.search-input')?.querySelector<HTMLUListElement>('#search-suggestions') ?? null;
}

function removeOwn(): void {
  document.querySelectorAll(ITEM).forEach((node) => node.remove());
  selected = -1;
  // Only close a dropdown we opened, and only when the site has no results of its own.
  // The site's native request may have opened an empty list while it is still loading.
  const input = ownedActiveInput;
  ownedActiveInput = null;
  const list = input ? suggestionList(input) : null;
  if (list && list.children.length === 0) input?.closest('.search-input')?.classList.remove('active');
}

function cancelPending(): void {
  requestId++;
  window.clearTimeout(timer);
  timer = 0;
}

function cancelNativeFallback(): void {
  window.clearTimeout(nativeTimer);
  nativeTimer = 0;
}

function hasHanAtCursor(input: HTMLInputElement): boolean {
  const text = input.value;
  let start = input.selectionStart ?? text.length;
  let end = input.selectionEnd ?? start;
  while (start > 0 && !/\s/u.test(text[start - 1])) start--;
  while (end < text.length && !/\s/u.test(text[end])) end++;
  return HAN.test(text.slice(start, end));
}

function whitespaceBeforeCaret(input: HTMLInputElement): boolean {
  const position = input.selectionStart ?? input.value.length;
  return position > 0 && /\s/u.test(input.value[position - 1]);
}

function whitespaceWasInserted(input: HTMLInputElement): boolean {
  return lastNativeEdit?.input === input && lastNativeEdit.value === input.value
    ? lastNativeEdit.insertedWhitespace : whitespaceBeforeCaret(input);
}

function keyOf(event: KeyboardEvent): string {
  switch (event.keyCode) {
    case 13: return 'Enter';
    case 38: return 'ArrowUp';
    case 40: return 'ArrowDown';
    case 9: return 'Tab';
    case 16: return 'Shift';
    case 27: return 'Escape';
    case 32: return ' ';
    default: return event.key;
  }
}

/** Some Android keyboards emit input/composition events without the site's required keyup. */
function scheduleNativeFallback(input: HTMLInputElement, spaceHint?: boolean): void {
  cancelNativeFallback();
  const value = input.value;
  const spaceAtCaret = spaceHint ?? whitespaceWasInserted(input);
  if (hasHanAtCursor(input) || (lastNativeValue?.input === input && lastNativeValue.value === value)) return;
  nativeTimer = window.setTimeout(() => {
    nativeTimer = 0;
    if (!installed || !input.isConnected || document.activeElement !== input || input.value !== value || hasHanAtCursor(input)) return;
    // Let the site's existing handler do its own network request, ordering and rendering.
    lastNativeValue = { input, value, fromFallback: true, at: performance.now() };
    dispatchingNative = true;
    try {
      const code = spaceAtCaret ? 32 : 229;
      input.dispatchEvent(new KeyboardEvent('keyup', { key: spaceAtCaret ? ' ' : 'Unidentified', keyCode: code, which: code, bubbles: true }));
    } finally {
      dispatchingNative = false;
    }
  }, 160);
}

/** Use the native space-key path to clear its UI and invalidate any older network response. */
function invalidateNative(input: HTMLInputElement): void {
  cancelNativeFallback();
  lastNativeValue = null;
  // One native reset is enough until an English query is allowed through again.
  if (nativeSuppressedInput === input) return;
  nativeSuppressedInput = input;
  resettingNative = true;
  try {
    input.dispatchEvent(new KeyboardEvent('keyup', { key: ' ', code: 'Space', keyCode: 32, which: 32, bubbles: true }));
  } finally {
    resettingNative = false;
  }
}

function closeOwn(): void {
  cancelPending();
  removeOwn();
  trackedToken = null;
}

function sameToken(a: Token | null, b: Token | null): boolean {
  return !!a && !!b && a.start === b.start && a.end === b.end && a.query === b.query &&
    a.namespace === b.namespace && a.negative === b.negative;
}

function choose(input: HTMLInputElement, value: string): void {
  const token = tokenAt(input);
  if (!token || !value) return;
  const after = input.value.slice(token.end);
  const replacement = (token.negative ? '-' : '') + value + (after && /^\s/u.test(after) ? '' : ' ');
  closeOwn();
  filling = true;
  try {
    input.focus();
    input.setRangeText(replacement, token.start, token.end, 'end');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  } finally {
    filling = false;
  }
}

function show(input: HTMLInputElement, suggestions: TagSuggestion[]): void {
  const list = suggestionList(input);
  if (!list) return;
  const items = suggestions.filter((item) => item && typeof item.value === 'string' && item.value && typeof item.label === 'string');
  const current = [...list.querySelectorAll<HTMLElement>(ITEM)];
  const unchanged = current.length === items.length && current.every((node, index) =>
    node.dataset.heTagSuggestion === items[index].value && node.querySelector('.search-result')?.textContent === items[index].label
  );
  if (unchanged) {
    if (current.length) {
      const holder = input.closest('.search-input');
      if (holder && !holder.classList.contains('active')) holder.classList.add('active');
      ownedActiveInput = input;
    }
    return;
  }
  removeOwn();
  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const li = document.createElement('li');
    li.className = 'search-suggestion';
    li.dataset.heTagSuggestion = item.value;
    const anchor = document.createElement('a');
    anchor.href = '#';
    anchor.className = 'search-suggestion_string';
    const label = document.createElement('span');
    label.className = 'search-result';
    label.textContent = item.label;
    const original = document.createElement('span');
    original.className = 'search-ns';
    original.textContent = ` (${item.value})`;
    anchor.append(label, original);
    li.appendChild(anchor);
    fragment.appendChild(li);
  }
  list.appendChild(fragment);
  if (items.length) {
    input.closest('.search-input')?.classList.add('active');
    ownedActiveInput = input;
  }
}

function queueSearch(input: HTMLInputElement): void {
  const token = tokenAt(input);
  const preserve = !!token && trackedToken?.input === input && sameToken(trackedToken, token);
  cancelPending();
  if (!token || composing || document.activeElement !== input) {
    removeOwn();
    trackedToken = null;
    return;
  }
  // Storage refreshes for the same query must not remove already visible results.
  if (!preserve) removeOwn();
  trackedToken = { ...token, input };
  const sequence = requestId;
  const snapshot = input.value;
  timer = window.setTimeout(() => {
    timer = 0;
    void chrome.runtime.sendMessage({
      type: 'hitomi-enhancer:tag-suggestions',
      keyword: token.query,
      namespace: token.namespace,
    }).then((response: { suggestions?: TagSuggestion[] } | undefined) => {
      if (sequence !== requestId || composing || document.activeElement !== input || !input.isConnected ||
          input.value !== snapshot || !sameToken(token, tokenAt(input))) return;
      show(input, Array.isArray(response?.suggestions) ? response.suggestions : []);
    }).catch(() => { /* The native search remains available if the extension worker is unavailable. */ });
  }, 80);
}

function onInput(event: Event): void {
  const input = inputOf(event.target);
  if (!input || filling) return;
  // A new edit supersedes a missing keyup from an earlier suggestion selection.
  suppressKeyup = '';
  const edit = event as InputEvent;
  const insertedWhitespace = typeof edit.inputType === 'string' && edit.inputType.startsWith('delete') ? false
    : typeof edit.data === 'string' ? /\s$/u.test(edit.data) : whitespaceBeforeCaret(input);
  lastNativeEdit = { input, value: input.value, insertedWhitespace };
  currentInput = input;
  window.clearTimeout(storageTimer);
  storageTimer = 0;
  const token = tokenAt(input);
  if (composing) {
    closeOwn();
    if (hasHanAtCursor(input)) invalidateNative(input);
    else {
      nativeSuppressedInput = null;
      cancelNativeFallback();
    }
    return;
  }
  // Some IMEs deliver a final input marked isComposing after compositionend.
  // Once our composition state has ended, process that committed value normally.
  if (token) {
    // Avoid repeatedly clearing the site's UI for duplicate IME input events.
    if (trackedToken?.input !== input || !sameToken(trackedToken, token)) invalidateNative(input);
    queueSearch(input);
  } else {
    closeOwn();
    if (hasHanAtCursor(input)) cancelNativeFallback();
    else {
      nativeSuppressedInput = null;
      scheduleNativeFallback(input);
    }
  }
}

function onCompositionStart(event: CompositionEvent): void {
  const input = inputOf(event.target);
  if (!input) return;
  currentInput = input;
  composing = true;
  window.clearTimeout(storageTimer);
  storageTimer = 0;
  cancelNativeFallback();
  closeOwn();
  if (hasHanAtCursor(input)) invalidateNative(input);
}

function onCompositionEnd(event: CompositionEvent): void {
  const input = inputOf(event.target);
  if (!input) return;
  composing = false;
  const token = tokenAt(input);
  if (token) {
    if (trackedToken?.input !== input || !sameToken(trackedToken, token)) invalidateNative(input);
    queueSearch(input);
  } else if (!hasHanAtCursor(input)) {
    nativeSuppressedInput = null;
    scheduleNativeFallback(input);
  }
}

function onKeyDown(event: KeyboardEvent): void {
  const input = inputOf(event.target);
  if (!input) return;
  const key = keyOf(event);
  // If a mobile keyboard omitted the previous keyup, a new non-repeat press is distinct.
  if (suppressKeyup && key === suppressKeyup && !event.repeat) suppressKeyup = '';
  if (composing || event.isComposing) {
    // Do not let the site's arrow-key handler steal IME candidate navigation.
    event.stopImmediatePropagation();
    return;
  }
  const token = tokenAt(input);
  if (!token) return;
  const nodes = [...(suggestionList(input)?.querySelectorAll<HTMLElement>(ITEM) ?? [])];
  if (key === 'Escape') {
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressKeyup = key;
    closeOwn();
    input.closest('.search-input')?.classList.remove('active');
  } else if (nodes.length && (key === 'ArrowDown' || key === 'ArrowUp')) {
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressKeyup = key;
    selected = key === 'ArrowDown' ? Math.min(nodes.length - 1, selected + 1) : Math.max(0, selected - 1);
    nodes.forEach((node, index) => node.classList.toggle('selected', index === selected));
  } else if (key === 'Enter' && selected >= 0 && nodes[selected]) {
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressKeyup = key;
    choose(input, nodes[selected].dataset.heTagSuggestion ?? '');
  }
}

function onKeyUp(event: KeyboardEvent): void {
  const input = inputOf(event.target);
  if (!input || resettingNative || dispatchingNative) return;
  const key = keyOf(event);
  if (suppressKeyup && key === suppressKeyup) {
    suppressKeyup = '';
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  if (composing || event.isComposing) {
    // Preserve the site's ordinary Latin keyup behavior, but never steal IME navigation/commit.
    const imeControl = key === 'Enter' || key === 'ArrowUp' || key === 'ArrowDown';
    if (hasHanAtCursor(input) || imeControl) {
      event.stopImmediatePropagation();
    } else if (key !== 'Shift') {
      cancelNativeFallback();
      nativeSuppressedInput = null;
      // Space clears the site list; it did not search a value with no space at the caret.
      lastNativeValue = key === ' ' && !whitespaceWasInserted(input) ? null : { input, value: input.value };
    }
    return;
  }
  if (tokenAt(input)) {
    // Preserve Enter-to-search and Shift; Tab must not start a native Chinese lookup.
    if (key !== 'Enter' && key !== 'Shift') event.stopImmediatePropagation();
  } else if (key !== 'Shift' && key !== 'ArrowUp' && key !== 'ArrowDown') {
    // A coalesced selectionchange may not have cleared the previous Chinese token yet.
    if (trackedToken || ownedActiveInput) closeOwn();
    cancelNativeFallback();
    nativeSuppressedInput = null;
    if (key === ' ' && !whitespaceWasInserted(input)) {
      // An IME can use Space to commit without inserting a space. Let the site clear,
      // then query the committed value if the keyboard supplied no later keyup.
      lastNativeValue = null;
      scheduleNativeFallback(input, false);
      return;
    }
    const repeatable = (key.length === 1 && (key !== ' ' || whitespaceWasInserted(input))) ||
      key === 'Unidentified' || key === 'Process' || key === 'Backspace' || key === 'Delete';
    if (repeatable && lastNativeValue?.fromFallback && lastNativeValue.input === input && lastNativeValue.value === input.value &&
        lastNativeValue.at !== undefined && performance.now() - lastNativeValue.at < 1000) {
      // The missing-keyup fallback already sent this exact value to the site.
      lastNativeValue = { input, value: input.value };
      event.stopImmediatePropagation();
      return;
    }
    lastNativeValue = { input, value: input.value };
  }
}

function onMouseDown(event: MouseEvent): void {
  const el = event.target instanceof Element ? event.target.closest<HTMLElement>(ITEM) : null;
  if (el) event.preventDefault(); // Preserve the search cursor until click selection.
}

function onClick(event: MouseEvent): void {
  const el = event.target instanceof Element ? event.target.closest<HTMLElement>(ITEM) : null;
  if (!el || !currentInput || !suggestionList(currentInput)?.contains(el)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  choose(currentInput, el.dataset.heTagSuggestion ?? '');
}

function onFocus(event: FocusEvent): void {
  const input = inputOf(event.target);
  if (input && !filling) {
    currentInput = input;
    if (tokenAt(input)) { invalidateNative(input); queueSearch(input); }
  }
}

function onBlur(event: FocusEvent): void {
  if (!inputOf(event.target)) return;
  window.clearTimeout(storageTimer);
  storageTimer = 0;
  cancelNativeFallback();
  lastNativeValue = null;
  lastNativeEdit = null;
  nativeSuppressedInput = null;
  composing = false;
  suppressKeyup = '';
  closeOwn();
}

/** Moving the caret or changing the selection can switch the active search token without an input event. */
function onSelectionChange(): void {
  const input = currentInput;
  if (!input || filling || composing || document.activeElement !== input) return;
  const token = tokenAt(input);
  if (!token) {
    if (trackedToken || ownedActiveInput) closeOwn();
    return;
  }
  // Moving within the same token does not need another request or a native reset.
  if (trackedToken?.input === input && sameToken(trackedToken, token)) return;
  invalidateNative(input);
  queueSearch(input);
}

function onStorage(changes: Record<string, chrome.storage.StorageChange>, area: string): void {
  if (area !== 'local' || (!changes[EHTAG_KEY] && !changes[AUTO_TAG_KEY] && !changes.translateCache) || !currentInput || !tokenAt(currentInput)) return;
  // Translation writes can arrive in bursts; leave visible results in place until refreshed.
  window.clearTimeout(storageTimer);
  storageTimer = window.setTimeout(() => {
    storageTimer = 0;
    if (currentInput && tokenAt(currentInput)) queueSearch(currentInput);
  }, 200);
}

export function configureSearchSuggestions(on: boolean): void {
  if (on === installed) return;
  installed = on;
  const listen = <K extends keyof DocumentEventMap>(type: K, handler: (event: DocumentEventMap[K]) => void): void => {
    if (on) document.addEventListener(type, handler, true);
    else document.removeEventListener(type, handler, true);
  };
  listen('input', onInput);
  listen('compositionstart', onCompositionStart);
  listen('compositionend', onCompositionEnd);
  listen('keydown', onKeyDown);
  listen('keyup', onKeyUp);
  listen('mousedown', onMouseDown);
  listen('click', onClick);
  listen('focusin', onFocus);
  listen('focusout', onBlur);
  listen('selectionchange', onSelectionChange);
  if (on) chrome.storage.onChanged.addListener(onStorage);
  else {
    chrome.storage.onChanged.removeListener(onStorage);
    window.clearTimeout(storageTimer);
    storageTimer = 0;
    cancelNativeFallback();
    lastNativeValue = null;
    lastNativeEdit = null;
    nativeSuppressedInput = null;
    dispatchingNative = false;
    closeOwn();
    currentInput = null;
    composing = false;
    suppressKeyup = '';
  }
}
