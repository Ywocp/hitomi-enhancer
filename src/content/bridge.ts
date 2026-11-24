/**
 * 站点 → hitomi 索引桥接（内容脚本，独立入口 `bridge.js`）。
 *
 * 为什么是独立入口而不是塞进 content.js：那个入口只匹配 hitomi.la，而且带整套面板
 * （168KB）。dlsite / fanza 上只需要「读几个字段 + 挂一个小按钮」，塞进去等于为了
 * 一个按钮加载整个面板。独立脚本还有个好处：它的权限与 matches 可以单独收紧。
 *
 * 解析链的纯逻辑在 `shared/resolve.ts`（四级串联，可在 node 里直测）；
 * 这里只负责「从站点 DOM 读出名字」和「把结果画出来」。
 */
import { loadSettings } from '../shared/settings';
import { EHTAG_KEY, type EhtagCache, type Settings } from '../shared/types';
import type { BridgeCandidate, BridgeField, BridgeResolve } from '../shared/types';
import {
  bridgeUrl,
  buildReverseIndex,
  fieldNsOf,
  resolveBridge,
  splitFieldValues,
  type ReverseEntry,
} from '../shared/resolve';

/** 解析结果缓存（`<site>:<key>` → 结果）。站点改个名字不用重算，tagindex 也不用每次都打。 */
const CACHE_KEY = 'bridge:cache';
/** 缓存有效期：30 天。tools 的 count 会变，但 slug 基本不变，过期只为让 count 刷新。 */
const CACHE_TTL = 30 * 24 * 3600 * 1000;
/** 一次解析最多等 tagindex 多久；超时按「L1 未命中」处理，不能让按钮一直转 */
const FETCH_TIMEOUT = 6000;

type Site = 'dlsite' | 'fanza';

interface CachedResolve {
  at: number;
  result: BridgeResolve;
}

let cfg: Settings | null = null;
let reverse: Map<string, ReverseEntry[]> | null = null;
let reverseBuilding: Promise<Map<string, ReverseEntry[]>> | null = null;
/** 按钮的标记类名（同时用于「是否已挂」的判定，比 WeakSet 可靠 —— 见 mountButtons） */
const BTN_CLASS = 'he-bridge-btn';

function siteOf(): Site | null {
  const h = location.hostname;
  if (/(^|\.)dlsite\.com$/.test(h)) return 'dlsite';
  if (/(^|\.)dmm\.co\.jp$/.test(h)) return 'fanza';
  return null;
}

/** 是否作品详情页。popup 的「仅作品页 / 作品页 + 列表」就按这个分叉。 */
function isDetailPage(site: Site): boolean {
  const p = location.pathname;
  if (site === 'dlsite') return /\/=\/product_id\//.test(p) || /\/product_id\//.test(p);
  return /\/detail\//.test(p) || /cid=/.test(p);
}

// ---------- 词库反查表 ----------

/** 从 `ehtag:dict` 建反查表。只建一次，2.7MB 词库建表约 40ms。 */
function buildReverse(): Promise<Map<string, ReverseEntry[]>> {
  if (reverse) return Promise.resolve(reverse);
  if (reverseBuilding) return reverseBuilding;
  reverseBuilding = (async () => {
    let map: Record<string, string> | null = null;
    try {
      const got = await chrome.storage.local.get(EHTAG_KEY);
      map = (got[EHTAG_KEY] as EhtagCache | undefined)?.map ?? null;
    } catch {
      map = null;
    }
    reverse = buildReverseIndex(map);
    return reverse;
  })();
  return reverseBuilding;
}

// ---------- 站点解析 ----------

/** 取元素里「干净」的文本（压平空白；站点常用 <br> 与 &nbsp; 排版） */
function textOf(el: Element | null | undefined): string {
  if (!el) return '';
  return (el.textContent ?? '').replace(/[\s\u00a0]+/g, ' ').trim();
}

/**
 * DLsite 作品页的字段表。
 *
 * 两代 DOM 都要认：v2024 之后详情区是 Vue 渲染的 `<dt class="c-productInfo__key">` +
 * `<dd class="c-productInfo__value">`；更早的模板是 `<th>作者</th><td>…`。
 * 实测（RJ01488420 / RJ01777568）同一个模板在两代之间混着出现 —— 有的行还是 th，
 * 有的已经是 dt，所以不能只认一种。
 *
 * 另外：`/=en-US`、`Accept-Language: en`、`?locale=en_US` **全都返回日文正文**，
 * 拿不到罗马字别名。所以社团只能靠 maker_id 当稳定键，名字本身就是日文原文 ——
 * 这正是索引桥接要解决的场景。
 */
function parseDlsite(): BridgeField[] {
  const out: BridgeField[] = [];
  const push = (name: string, ns: BridgeField['ns'], siteKey?: string): void => {
    const n = name.trim();
    if (!n || out.some((f) => f.name === n)) return;
    out.push({ name: n, ns, ...(siteKey ? { siteKey } : {}) });
  };

  // 社团：新 DOM 是 a.c-productInfo__makerName，老 DOM 是 span.maker_name > a
  const maker =
    document.querySelector('a.c-productInfo__makerName') ??
    document.querySelector('span.maker_name > a') ??
    document.querySelector('a[href*="/maker_id/"]');
  if (maker) {
    const id = /\/maker_id\/(RG\w+)/.exec(maker.getAttribute('href') ?? '')?.[1];
    push(textOf(maker), 'group', id);
  }

  // 字段行：先把「标签 → 值容器」这一对抓出来，再按标签归类
  const rows: { label: string; cell: Element }[] = [];
  for (const dt of document.querySelectorAll('dt.c-productInfo__key')) {
    const cell = dt.nextElementSibling;
    if (cell) rows.push({ label: textOf(dt), cell });
  }
  for (const th of document.querySelectorAll('th')) {
    const cell = th.nextElementSibling;
    if (cell) rows.push({ label: textOf(th), cell });
  }

  for (const { label, cell } of rows) {
    const ns = fieldNsOf(label, 'dlsite');
    if (!ns) continue;

    // 只认「创作者链接」。把单元格里所有 <a> 都收下来会混进 UI 按钮 ——
    // 实测作者那一格里还有「フォローする」（关注按钮），当成人名去查必然 miss，
    // 而且会白占一个按钮位。
    const links =
      ns === 'group'
        ? cell.querySelectorAll('a[href*="/maker_id/"], a[href*="circle/profile"]')
        : cell.querySelectorAll('a[href*="keyword_creater"], a[href*="creators"]');

    if (links.length > 0) {
      for (const a of links) push(textOf(a), ns);
    } else if (cell.querySelector('a') === null) {
      // 纯文本行（旧模板没有链接）也要收，否则整行丢失；
      // 有链接但都不像创作者链接时宁可不收 —— 那更可能是 UI 按钮。
      for (const part of splitFieldValues(textOf(cell))) push(part, ns);
    }
  }

  return out;
}

/**
 * FANZA：信息表是 dl.informationList 的 dt/dd 对。
 *
 * 页面没有独立的「サークル名」行，社团信息常落在品牌/レーベル/メーカー位上。
 * 年龄确认页（/age_check/）是纯跳板，上面没有任何作品信息，直接不解析。
 */
function parseFanza(): BridgeField[] {
  const out: BridgeField[] = [];
  const push = (name: string, ns: BridgeField['ns'], siteKey?: string): void => {
    const n = name.trim();
    if (!n || out.some((f) => f.name === n)) return;
    out.push({ name: n, ns, ...(siteKey ? { siteKey } : {}) });
  };
  if (/\/age_check\//.test(location.pathname)) return out;

  for (const dt of document.querySelectorAll('dl.informationList dt, .informationList dt')) {
    const ns = fieldNsOf(textOf(dt), 'fanza');
    if (!ns) continue;
    const dd = dt.nextElementSibling;
    if (!dd) continue;

    const links = dd.querySelectorAll('a');
    if (links.length > 0) {
      for (const a of links) {
        const id = /article=creator\/id=([\w-]+)/.exec(a.getAttribute('href') ?? '')?.[1];
        push(textOf(a), ns, id);
      }
    } else {
      for (const part of splitFieldValues(textOf(dd))) push(part, ns);
    }
  }

  // 兜底：标题里的「(作者)」段（{作品名}({作者})｜FANZA同人）
  if (out.length === 0) {
    const m = /^(.+?)[（(]([^）)]+)[）)]\s*[｜|]/.exec(document.title);
    if (m) out.push({ name: m[2].trim(), ns: 'artist' });
  }
  return out;
}

/** 每个字段在 DOM 里对应的锚点元素（按钮插在它后面） */
function anchorOf(field: BridgeField, site: Site): Element | null {
  const target = field.name;
  const pool =
    site === 'dlsite'
      ? // 新 DOM（Vue 详情区）与老 DOM（th/td 表格）一起查
        document.querySelectorAll(
          'a.c-productInfo__makerName, dt.c-productInfo__key + dd a, span.maker_name > a, th + td a'
        )
      : document.querySelectorAll('dl.informationList dd a, .informationList dd a');
  for (const el of pool) {
    if (textOf(el) === target) return el;
  }
  return null;
}

// ---------- 缓存 ----------

async function readCache(): Promise<Record<string, CachedResolve>> {
  try {
    const got = await chrome.storage.local.get(CACHE_KEY);
    const raw = got[CACHE_KEY];
    return raw && typeof raw === 'object' ? (raw as Record<string, CachedResolve>) : {};
  } catch {
    return {};
  }
}

async function writeCache(key: string, result: BridgeResolve): Promise<void> {
  try {
    const all = await readCache();
    // 只留最近 200 条：这是个纯加速用的小表，不能无限长
    const entries = Object.entries(all).sort((a, b) => b[1].at - a[1].at).slice(0, 199);
    const next: Record<string, CachedResolve> = Object.fromEntries(entries);
    next[key] = { at: Date.now(), result };
    await chrome.storage.local.set({ [CACHE_KEY]: next });
  } catch {
    /* 缓存写失败不影响解析 */
  }
}

// ---------- tagindex 取数 ----------

/** tagindex 带 `Access-Control-Allow-Origin: *`（实测），所以能直接从 dlsite 页面跨域取 */
async function fetchTagIndex(path: string): Promise<unknown> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), FETCH_TIMEOUT);
  try {
    const res = await fetch(`https://tagindex.hitomi.la/${path}`, { signal: ctl.signal, cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- 解析入口 ----------

async function resolveField(field: BridgeField, site: Site): Promise<BridgeResolve> {
  const index = await buildReverse();
  const cacheKey = `${site}:${field.siteKey ?? field.name}`;
  const cached = (await readCache())[cacheKey];
  if (cached && Date.now() - cached.at < CACHE_TTL) return cached.result;

  const result = await resolveBridge({
    name: field.name,
    ns: field.ns,
    index,
    fetchTagIndex,
  });
  void writeCache(cacheKey, result);
  return result;
}

// ---------- UI ----------

const STYLE_ID = 'he-bridge-css';

function injectStyle(): void {
  if (document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  // 配色跟随 hitomi 站点的深蓝（#30425f / #53617b），与扩展面板同一套
  el.textContent = `
.he-bridge-btn{margin-left:6px;padding:1px 6px;border:1px solid #53617b;border-radius:2px;background:#fff;color:#30425f;font:11px/1.6 Arial,Helvetica,"Microsoft YaHei",sans-serif;cursor:pointer;vertical-align:middle;white-space:nowrap}
.he-bridge-btn:hover{background:#30425f;color:#fff}
.he-bridge-btn[data-busy="1"]{opacity:.55;cursor:default}
.he-bridge-pop{position:absolute;z-index:2147483000;min-width:220px;max-width:340px;padding:8px 10px;border:1px solid #cfd6e2;border-radius:3px;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.18);font:12px/1.55 Arial,Helvetica,"Microsoft YaHei",sans-serif;color:#333}
.he-bridge-pop h4{margin:0 0 6px;font-size:12px;color:#30425f}
.he-bridge-pop .lv{color:#8a94a6;font-weight:400}
.he-bridge-pop ul{margin:0;padding:0;list-style:none}
.he-bridge-pop li{margin:0 0 2px}
.he-bridge-pop a{display:block;padding:3px 6px;border-radius:2px;color:#30425f;text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.he-bridge-pop a:hover{background:#eef2f8}
.he-bridge-pop .cnt{color:#8a94a6;font-size:11px}
.he-bridge-pop .ns{color:#53617b;font-size:11px}
.he-bridge-pop .miss{color:#a03030}
`;
  document.head.appendChild(el);
}

/** 画候选面板。只列候选让人点 —— 解析错跳到别人的作品比多一次点击糟得多。 */
function showPopover(anchor: Element, result: BridgeResolve, language: 'chinese' | 'all', autoJump: boolean): void {
  document.querySelector('.he-bridge-pop')?.remove();

  // 唯一强候选 + 用户选了「直接跳」→ 不画面板，直接走
  if (autoJump && result.candidates.length >= 1) {
    location.href = bridgeUrl(result.candidates[0].slug, result.candidates[0].ns, language);
    return;
  }

  const rect = anchor.getBoundingClientRect();
  const pop = document.createElement('div');
  pop.className = 'he-bridge-pop';
  pop.style.left = `${Math.round(rect.left + window.scrollX)}px`;
  pop.style.top = `${Math.round(rect.bottom + window.scrollY + 4)}px`;

  const levelText: Record<string, string> = {
    dict: '离线词库命中',
    tagindex: 'tagindex 前缀补全',
    translit: '只有转写前缀',
    miss: 'hitomi 未收录',
  };

  const head = document.createElement('h4');
  head.textContent = result.name;
  const lv = document.createElement('span');
  lv.className = 'lv';
  lv.textContent = ` · ${levelText[result.level] ?? result.level}`;
  head.appendChild(lv);
  pop.appendChild(head);

  if (result.candidates.length === 0) {
    const miss = document.createElement('div');
    miss.className = 'miss';
    miss.textContent = result.romaji
      ? `没有匹配到索引。转写前缀：${result.romaji}`
      : '名字里没有假名，无法转写，请手动到 hitomi 检索';
    pop.appendChild(miss);
    if (result.romaji) {
      const link = document.createElement('a');
      // 指向真的搜索页（search.html?<q>），不是首页 —— 让用户拿转写前缀立刻验证一遍
      link.href = `https://hitomi.la/search.html?${encodeURIComponent(result.romaji)}`;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = `用「${result.romaji}」去 hitomi 搜索页补全 →`;
      pop.appendChild(link);
    }
  } else {
    const ul = document.createElement('ul');
    for (const c of result.candidates) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = bridgeUrl(c.slug, c.ns, language);
      a.target = '_blank';
      a.rel = 'noreferrer';
      a.title = `${c.ns} · ${c.count} 个作品`;
      const name = document.createElement('span');
      name.textContent = c.slug;
      const ns = document.createElement('span');
      ns.className = 'ns';
      ns.textContent = ` ${c.ns}`;
      const cnt = document.createElement('span');
      cnt.className = 'cnt';
      cnt.textContent = c.count > 0 ? ` · ${c.count}` : '';
      a.append(name, ns, cnt);
      li.appendChild(a);
      ul.appendChild(li);
    }
    pop.appendChild(ul);
  }

  document.body.appendChild(pop);

  const close = (e: Event): void => {
    if (pop.contains(e.target as Node)) return;
    pop.remove();
    document.removeEventListener('click', close, true);
  };
  // 延后一拍再挂，否则打开它的这次点击会立刻把面板关掉
  setTimeout(() => document.addEventListener('click', close, true), 0);
}

function makeButton(field: BridgeField, site: Site): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = BTN_CLASS;
  btn.textContent = '→ hitomi';
  btn.title = `在 hitomi 上找「${field.name}」的索引`;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (btn.dataset.busy === '1') return;
    btn.dataset.busy = '1';
    const old = btn.textContent;
    btn.textContent = '解析中…';

    void resolveField(field, site)
      .then((result) => {
        showPopover(btn, result, cfg?.bridge.language ?? 'chinese', cfg?.bridge.autoJump === true);
        document.documentElement.dataset.heBridge = result.level;
      })
      .catch((err: unknown) => {
        console.warn('[hitomi-enhancer] 索引解析失败', err);
        document.documentElement.dataset.heBridge = 'error';
      })
      .finally(() => {
        btn.dataset.busy = '';
        btn.textContent = old;
      });
  });

  return btn;
}

/**
 * 锚点后面是否已经有我们的按钮。
 *
 * 为什么不用 WeakSet 记「挂过了」：DLsite / FANZA 的详情区是 Vue 渲染的，属性面板一变
 * 就会整块重建 —— 我们插进去的按钮跟着被丢掉，而 WeakSet 里那个旧元素还占着位置，
 * 于是永远不再补挂（实测：首屏挂了 2 个，Vue 重渲染后变成 0 个）。
 * 改成就地查 DOM：下一个兄弟是不是我们的按钮，是就不动。
 */
function hasButtonAfter(anchor: Element): boolean {
  const next = anchor.nextElementSibling;
  return !!next && next.classList.contains(BTN_CLASS);
}

/** 在锚点后挂一个按钮（幂等：已经挂过就跳过） */
function attachButton(anchor: Element, field: BridgeField, site: Site): void {
  if (hasButtonAfter(anchor)) return;
  anchor.insertAdjacentElement('afterend', makeButton(field, site));
}

/**
 * 列表页：只挂社团名。
 *
 * 为什么不在列表页做作品名解析：列表页没有作者/题材字段，拿作品名去撞索引等于用标题猜社团，
 * 错一次就跳到别人的作品上 —— popup 里那句「只能按作品名模糊解析」其实低估了风险。
 * 社团名（.maker_name）两个站点都有，且是作品页解析链里同一个字段，命中率与作品页一致。
 * 同一个社团在一页里会出现很多次，按名字去重，只挂第一个。
 */
function mountListButtons(site: Site): void {
  const seen = new Set<string>();
  const links = document.querySelectorAll('.maker_name > a, .maker_name a, .work-maker a');
  for (const a of links) {
    const name = textOf(a);
    if (!name || seen.has(name)) continue;
    seen.add(name);
    attachButton(a, { name, ns: 'group' }, site);
  }
  if (seen.size > 0) document.documentElement.dataset.heBridge = `fields:${seen.size}`;
}

/** 把按钮挂到每个字段的锚点后面 */
function mountButtons(site: Site): void {
  const fields = site === 'dlsite' ? parseDlsite() : parseFanza();
  if (fields.length === 0) return;

  for (const field of fields) {
    const anchor = anchorOf(field, site);
    if (anchor) attachButton(anchor, field, site);
  }
  // 只在还没有解析结论时写「挂了几项」。否则每帧的补挂都会把点击后写进去的
  // dict / tagindex / miss 结论覆盖掉 —— 那正是排障时唯一能看出走了哪一级的东西。
  const cur = document.documentElement.dataset.heBridge;
  if (!cur || cur.startsWith('fields:')) {
    document.documentElement.dataset.heBridge = `fields:${fields.length}`;
  }
}

// ---------- 启动 ----------

async function start(): Promise<void> {
  const site = siteOf();
  if (!site) return;

  try {
    cfg = await loadSettings();
  } catch {
    return;
  }
  if (!cfg.enabled || !cfg.bridge.enabled) {
    document.documentElement.dataset.heBridge = 'off';
    return;
  }

  const detail = isDetailPage(site);
  // 「仅作品页」时列表页直接不挂：这是用户明确选的注入范围，不是效率优化
  if (!detail && cfg.bridge.inject !== 'detailList') {
    document.documentElement.dataset.heBridge = 'off';
    return;
  }

  injectStyle();
  const paint = (): void => {
    if (detail) mountButtons(site);
    else mountListButtons(site);
  };
  paint();

  // 详情区是 Vue 渲染的，属性面板一改就整块重建、我们的按钮跟着消失。
  // 所以观察器**不能**「挂上就断开」——要一直盯到页面生命结束，每次 DOM 变动补一次挂载
  // （attachButton 是幂等的，重复调用没有代价）。为了不被滚动加载之类的无关变动拖慢，
  // 用 rAF 合并同一帧内的多次变动。
  let scheduled = false;
  const mo = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      paint();
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
}

void start();
