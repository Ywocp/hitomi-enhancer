import type { Settings } from '../shared/types';

/** 站点 UI 文案（内置，不走网络） */
const UI_DICT: Record<string, string> = {
  'Order by': '排序',
  'Date Added': '添加时间',
  'Date Published': '发布时间',
  'Popular: Today': '热门：今日',
  'Popular: Week': '热门：本周',
  'Popular: Month': '热门：本月',
  'Popular: Year': '热门：今年',
  Random: '随机',
  Search: '搜索',
  tags: '标签',
  artists: '画师',
  series: '系列',
  characters: '角色',
  language: '语言',
  Download: '下载',
  'Read Online': '在线阅读',
  'Read online': '在线阅读',
  'Gallery Info': '作品信息',
  Type: '类型',
  Language: '语言',
  Series: '系列',
  Artist: '画师',
  Group: '社团',
  Character: '角色',
  'Date': '日期',
  'Pages': '页数',
  'All': '全部',
  'None': '无',
  'all': '全部',
};

const cacheKey = (text: string, to: string): string => `${to}|${text}`;
const CACHE_STORAGE_KEY = 'translateCache';

let cache: Record<string, string> = {};
let cacheLoaded = false;
let saveTimer = 0;

async function loadCache(): Promise<void> {
  if (cacheLoaded) return;
  try {
    const cfg = await chrome.storage.local.get(CACHE_STORAGE_KEY);
    cache = (cfg[CACHE_STORAGE_KEY] as Record<string, string> | undefined) ?? {};
  } catch {
    cache = {};
  }
  cacheLoaded = true;
}

function persistCache(): void {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    void chrome.storage.local.set({ [CACHE_STORAGE_KEY]: cache }).catch(() => undefined);
  }, 1500);
}

async function fetchTranslations(texts: string[], s: Settings['translate']): Promise<void> {
  const missing = [...new Set(texts)].filter((t) => !cache[cacheKey(t, s.target)]);
  if (missing.length === 0) return;

  // 调试痕迹：可在 document.documentElement.dataset.heTrLog 查看
  const el = document.documentElement;
  el.dataset.heTrLog = `req:${missing.length}`;

  try {
    const res = (await chrome.runtime.sendMessage({
      type: 'hitomi-enhancer:translate',
      texts: missing,
      to: s.target,
      provider: s.provider,
    })) as { ok?: boolean; map?: Record<string, string>; error?: string } | undefined;

    el.dataset.heTrLog += `|res:${res ? (res.ok ? 'ok' : 'fail:' + (res.error ?? '')) : 'undef'}`;

    if (res?.ok && res.map) {
      for (const [k, v] of Object.entries(res.map)) {
        if (v) cache[cacheKey(k, s.target)] = v;
      }
      persistCache();
    }
  } catch (e) {
    el.dataset.heTrLog += `|err:${e instanceof Error ? e.message : String(e)}`;
  }
}

// ---------- UI 文案 ----------

export function translateUi(on: boolean): void {
  if (!on) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      const tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') {
        return NodeFilter.FILTER_REJECT;
      }
      if (p.closest('#hitomi-enhancer-sidebar')) return NodeFilter.FILTER_REJECT;
      const t = (node.nodeValue ?? '').trim();
      if (!t || t.length > 40) return NodeFilter.FILTER_REJECT;
      return UI_DICT[t] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  const targets: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) targets.push(n as Text);

  for (const t of targets) {
    const raw = t.nodeValue ?? '';
    const key = raw.trim();
    const zh = UI_DICT[key];
    if (!zh) continue;
    const lead = /^\s*/.exec(raw)?.[0] ?? '';
    const trail = /\s*$/.exec(raw)?.[0] ?? '';
    t.nodeValue = lead + zh + trail;
  }
}

// ---------- 标签 ----------

const TAG_SELECTOR =
  '.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';

function genderMark(raw: string): string {
  if (raw.includes('♂')) return ' ♂';
  if (raw.includes('♀')) return ' ♀';
  return '';
}

export async function translateTags(root: ParentNode, s: Settings['translate']): Promise<void> {
  if (!s.tags) return;
  await loadCache();

  const nodes = [...root.querySelectorAll<HTMLAnchorElement>(TAG_SELECTOR)];
  const todo: Array<{ el: HTMLAnchorElement; text: string; mark: string }> = [];

  for (const a of nodes) {
    if (a.dataset.heTr || a.dataset.hePending) continue;
    const raw = (a.textContent ?? '').trim();
    if (!raw) continue;
    const clean = raw.replace(/[♂♀]/g, '').trim();
    // 纯中文或纯符号跳过
    if (!clean || !/[a-zA-Z]/.test(clean)) continue;

    a.dataset.hePending = '1';
    const hit = cache[cacheKey(clean, s.target)];
    if (hit) {
      a.textContent = hit + genderMark(raw);
      a.title = raw;
      a.dataset.heTr = '1';
      delete a.dataset.hePending;
    } else {
      todo.push({ el: a, text: clean, mark: genderMark(raw) });
    }
  }

  if (todo.length === 0) return;
  await fetchTranslations(
    todo.map((t) => t.text),
    s
  );

  for (const { el, text, mark } of todo) {
    const hit = cache[cacheKey(text, s.target)];
    if (hit) {
      el.textContent = hit + mark;
      el.title = text;
      el.dataset.heTr = '1';
    }
    // 失败则清除 pending，下次触发时重试
    delete el.dataset.hePending;
  }
}

// ---------- 标题 ----------

const LIST_LIMIT = 15;

function hasTrans(host: HTMLElement): boolean {
  return !!host.querySelector(':scope > .he-tr-title');
}

/**
 * 译文必须放在标题元素**内部**：
 * 列表卡片 h1.lillie 有 padding-left:300px 的色带，放到外面会顶到卡片最左侧。
 */
function makeTransNode(text: string): HTMLElement {
  const span = document.createElement('span');
  span.className = 'he-tr-title';
  span.textContent = text;
  return span;
}

function putTrans(host: HTMLElement, text: string): void {
  if (hasTrans(host) || !host.isConnected) return;
  host.appendChild(makeTransNode(text));
}

export async function translateTitles(root: ParentNode, s: Settings['translate']): Promise<void> {
  if (!s.titles) return;
  await loadCache();

  const jobs: Array<{ host: HTMLElement; text: string }> = [];

  // 详情页标题（站点真实容器是 #gallery-brand）
  const detail =
    document.querySelector<HTMLElement>('#gallery-brand') ??
    document.querySelector<HTMLElement>('.gallery-info h1') ??
    document.querySelector<HTMLElement>('.cover h1') ??
    null;
  if (detail && !detail.dataset.heTr && !detail.dataset.hePending) {
    // 排除我们自己插入的页数徽章，避免把 "(11)" 也送去翻译
    const clone = detail.cloneNode(true) as HTMLElement;
    clone.querySelector('.he-detail-pages')?.remove();
    const text = (clone.textContent ?? '').trim();
    if (text.length > 2) {
      detail.dataset.hePending = '1';
      jobs.push({ host: detail, text });
    }
  }

  // 列表页卡片标题（限前 N 个，避免一次打太多请求）
  const list = [...root.querySelectorAll<HTMLElement>('.gallery-content h1.lillie')].slice(0, LIST_LIMIT);
  for (const h1 of list) {
    if (h1.dataset.heTr || h1.dataset.hePending) continue;
    const clone = h1.cloneNode(true) as HTMLElement;
    clone.querySelector('.he-pages')?.remove();
    const text = (clone.textContent ?? '').trim();
    if (text.length < 2) continue;
    h1.dataset.hePending = '1';
    jobs.push({ host: h1, text });
  }

  if (jobs.length === 0) return;

  // 已有缓存的直接渲染
  const pending: typeof jobs = [];
  for (const j of jobs) {
    const hit = cache[cacheKey(j.text, s.target)];
    if (hit) {
      putTrans(j.host, hit);
      j.host.dataset.heTr = '1';
      delete j.host.dataset.hePending;
    } else {
      pending.push(j);
    }
  }
  if (pending.length === 0) return;

  await fetchTranslations(
    pending.map((j) => j.text),
    s
  );

  for (const j of pending) {
    const hit = cache[cacheKey(j.text, s.target)];
    if (hit && j.host.isConnected) {
      putTrans(j.host, hit);
      j.host.dataset.heTr = '1';
    }
    // 失败则清除 pending，下次触发时重试
    delete j.host.dataset.hePending;
  }
}

export async function applyTranslations(root: ParentNode, s: Settings['translate']): Promise<void> {
  translateUi(s.ui);
  await Promise.all([translateTags(root, s), translateTitles(root, s)]);
}
