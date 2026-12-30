import type { DownloadFile } from '../shared/types';
import { ADBLOCK_SUBS_KEY, AUTO_TAG_KEY, DEFAULT_SETTINGS, EHTAG_KEY, type EhtagCache } from '../shared/types';
import { buildTagSuggestionIndex, findTagSuggestions } from '../shared/search-suggest';
import { ehtagLookup, fromDictPayload, parseEhtagDatabase, toDictPayload } from '../shared/ehtag';
import { buildAdRules, adRuleIds, MAX_SUB_DOMAINS, parseSubscription } from '../shared/ads';
import { normalizeSettings } from '../shared/settings';
import {
  baiduBeginAuth,
  baiduFinishAuth,
  oauthBeginAuth,
  oauthFinishAuth,
  initSyncAlarms,
  loadMeta,
  syncConfigure,
  syncDisconnect,
  syncFirst,
  syncNow,
  syncStatus,
  syncTest,
  watchChanges,
  type SyncConfigInput,
} from './sync';

const CHANNEL = 'hitomi-enhancer';

// 静态 rule_resources 在某些加载路径下不会注册，这里用动态规则兜底：CDN 只认精确的 hitomi.la Referer，缺了会 404。
// 注意：这条规则**不跟随总开关**（与 id>=100 的广告规则不同）。
const REFERER_RULE = {
  id: 1,
  priority: 10,
  action: {
    type: 'modifyHeaders' as chrome.declarativeNetRequest.RuleActionType,
    requestHeaders: [
      { header: 'Referer', operation: 'set' as chrome.declarativeNetRequest.HeaderOperation, value: 'https://hitomi.la/' },
    ],
  },
  condition: {
    requestDomains: ['gold-usergeneratedcontent.net'],
    resourceTypes: ['image', 'media', 'xmlhttprequest', 'other'] as chrome.declarativeNetRequest.ResourceType[],
  },
};

async function ensureRefererRule(): Promise<void> {
  try {
    const rules = await chrome.declarativeNetRequest.getDynamicRules();
    if (rules.some((r) => r.id === REFERER_RULE.id)) return;
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [REFERER_RULE.id],
      addRules: [REFERER_RULE as chrome.declarativeNetRequest.Rule],
    });
  } catch (e) {
    console.error('[hitomi-enhancer] Referer 规则写入失败', e);
  }
}

void ensureRefererRule();

// bilibili Index-Translate 的免费端点会对 **Origin 是 chrome-extension://** 的请求直接回 412
// （实测：curl 无 Origin → 200、Origin: https://hitomi.la → 200、Origin: chrome-extension://… → 412；
//  OPTIONS 预检也一样 412）。扩展发起的 fetch 在 host_permissions 下会自动带上这个 Origin，
// 所以必须把它改写成站点来源，否则永远拿不到译文。
//
// 只改 Origin、不动 Referer：端点不校验 Referer，改多了容易碰坏别的站。
// 这条规则同样**不跟随总开关**：它只是让翻译能用，不是功能开关。
const INDEX_ORIGIN_RULE = {
  id: 2,
  priority: 10,
  action: {
    type: 'modifyHeaders' as chrome.declarativeNetRequest.RuleActionType,
    requestHeaders: [
      { header: 'Origin', operation: 'set' as chrome.declarativeNetRequest.HeaderOperation, value: 'https://hitomi.la' },
    ],
  },
  condition: {
    requestDomains: ['index-translate.bilibili.com'],
    resourceTypes: ['xmlhttprequest', 'other'] as chrome.declarativeNetRequest.ResourceType[],
  },
};

async function ensureIndexOriginRule(): Promise<void> {
  try {
    const rules = await chrome.declarativeNetRequest.getDynamicRules();
    if (rules.some((r) => r.id === INDEX_ORIGIN_RULE.id)) return;
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [INDEX_ORIGIN_RULE.id],
      addRules: [INDEX_ORIGIN_RULE as chrome.declarativeNetRequest.Rule],
    });
  } catch (e) {
    console.error('[hitomi-enhancer] Index-Translate Origin 规则写入失败', e);
  }
}

void ensureIndexOriginRule();

// ---------- 广告拦截 ----------

/** 订阅解析结果的缓存结构（存 chrome.storage.local[ADBLOCK_SUBS_KEY]） */
interface SubsCache {
  updatedAt: number;
  count: number;
  domains: string[];
  sources: string[];
}

/** 订阅多久算过期：一天。过期后 SW 启动会静默重拉，用户也可以手动「更新订阅」 */
const SUBS_TTL_MS = 24 * 60 * 60 * 1000;

let subsInflight: Promise<SubsCache> | null = null;

// 拉取所有公用订阅并解析成域名表。
// 走的是 EasyList / AdGuard / Peter Lowe 的公开清单（跟 uBlock、AdBlock、AdGuard 用的是同一批订阅），只取其中「域名型」规则，
// 元素隐藏 / 例外 / 正则规则全部丢弃 ——DNR 的 block 规则只能按域名/路径拦，解析不了 CSS 选择器。
async function fetchSubscriptions(force: boolean): Promise<SubsCache> {
  const cfg = await chrome.storage.local.get(['settings', ADBLOCK_SUBS_KEY]);
  const s = normalizeSettings(cfg.settings);
  const cached = cfg[ADBLOCK_SUBS_KEY] as SubsCache | undefined;

  if (!force && cached && Array.isArray(cached.domains) && Date.now() - cached.updatedAt < SUBS_TTL_MS) {
    return cached;
  }

  const domains = new Set<string>();
  const errors: string[] = [];
  for (const url of s.adblock.subscriptions) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        errors.push(`${url} → HTTP ${res.status}`);
        continue;
      }
      const text = await res.text();
      for (const d of parseSubscription(text)) domains.add(d);
    } catch (e) {
      errors.push(`${url} → ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  if (domains.size === 0 && cached?.domains?.length) {
    // 全部源都失败时沿用旧缓存，别把用户已有的防护清掉
    console.warn('[hitomi-enhancer] 订阅更新失败，沿用旧缓存', errors.join(' | '));
    return cached;
  }

  const list = [...domains].slice(0, MAX_SUB_DOMAINS);
  const cache: SubsCache = {
    updatedAt: Date.now(),
    count: list.length,
    domains: list,
    sources: s.adblock.subscriptions,
  };
  await chrome.storage.local.set({ [ADBLOCK_SUBS_KEY]: cache });
  if (errors.length > 0) console.warn('[hitomi-enhancer] 部分订阅拉取失败', errors.join(' | '));
  return cache;
}

function updateSubscriptions(force: boolean): Promise<SubsCache> {
  if (!subsInflight) {
    subsInflight = fetchSubscriptions(force).finally(() => {
      subsInflight = null;
    });
  }
  return subsInflight;
}

/**
 * 按设置下发 / 撤销广告拦截的动态规则。
 *
 * 幂等：先按固定 id 段删一遍再决定是否加，所以重复调用、开关来回切都不会堆规则。
 * 只动 id >= 100 的段，id 1 的 Referer 规则不受影响。
 *
 * 两层规则叠加：
 *   1. 「initiator 是 hitomi.la 且第三方」整域 block（主防线，域名换壳也拦得住）
 *   2. 公用订阅里的域名表（补漏，比如站外跳转页、广告联盟的公共统计域）
 */
async function syncAdRules(): Promise<void> {
  try {
    const cfg = await chrome.storage.local.get(['settings', ADBLOCK_SUBS_KEY]);
    const s = normalizeSettings(cfg.settings);
    const on = s.enabled && s.adblock.enabled;

    let subs: string[] = [];
    if (on && s.adblock.useSubscriptions) {
      const cached = cfg[ADBLOCK_SUBS_KEY] as SubsCache | undefined;
      if (cached && Array.isArray(cached.domains) && cached.domains.length > 0) {
        subs = cached.domains;
      } else {
        try {
          subs = (await updateSubscriptions(false)).domains;
        } catch {
          subs = [];
        }
      }
    }

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: adRuleIds(),
      addRules: on ? buildAdRules(subs) : [],
    });
  } catch (e) {
    console.error('[hitomi-enhancer] 广告拦截规则下发失败', e);
  }
}

// ---------- 扩展总开关（工具栏图标） ----------

// 用 badge 显示 OFF，让「关掉了」这件事在图标上可见。
// 总开关本身的点击入口在工具栏面板（popup.html）里：manifest 一旦写了 `action.default_popup`，
// `chrome.action.onClicked` 就永远不会触发 —— 这是 Chromium 的硬规则，不是取舍。
async function refreshMasterState(): Promise<void> {
  try {
    const cfg = await chrome.storage.local.get('settings');
    const on = normalizeSettings(cfg.settings).enabled;
    await chrome.action.setBadgeText({ text: on ? '' : 'OFF' });
    if (!on) await chrome.action.setBadgeBackgroundColor({ color: '#6b7280' });
    await chrome.action.setTitle({ title: on ? 'Hitomi 增强：已开启（点击打开面板）' : 'Hitomi 增强：已关闭（点击打开面板）' });
  } catch {
    /* badge / title 设置失败不影响功能 */
  }
}

// 设置变化即时生效，不需要重载扩展
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.settings) {
    void syncAdRules();
    void refreshMasterState();
  }
  if (changes[ADBLOCK_SUBS_KEY]) void syncAdRules();
});

// ---------- 浏览器右键菜单 ----------

/**
 * 在**浏览器原生右键菜单**里注册两项。
 *
 * 为什么面板里的 chip 右键不够：面板是 Shadow DOM 里的一小块区域，只有点到 chip 才会触发
 * 我们的 `contextmenu`；用户在网页任何地方右键都看不到这个功能，也不会知道它存在。
 * 原生菜单项是「扩展级」的，出现在页面上任意位置的右键里 —— 这才是「注册到右键菜单」。
 *
 * 菜单只在 hitomi 域名下显示（`documentUrlPatterns`），点菜单项时把当前标签页的地址发回
 * content，由那边决定「打开哪个标签的画廊列表」：
 *  - 右键点在标签链接上（`info.linkUrl` 命中 `/tag/|/artist/|/series/|/character/|/group/`）
 *    → 直接打开那个标签的列表页；
 *  - 点在普通位置 → 打开当前页面对应的列表（列表页就是自己，详情页取其系列/首个标签）。
 */
function buildContextMenus(): void {
  const menu = chrome.contextMenus;
  if (!menu?.create) return;
  const patterns = ['*://*.hitomi.la/*'];
  // 每次重建前先清空：扩展升级后旧的 id 可能语义已变，残留项比没有更糟
  menu.removeAll(() => {
    void chrome.runtime.lastError;
    // 主项：菜单里会显示扩展图标 + 这个标题。点在标签链接上用它自己的 slug，点空白处用当前页的代表标签（详情页优先系列）—— 两者都由 content 决定。
    menu.create(
      {
        id: 'he-open-tag',
        title: '打开这个标签的画廊列表',
        contexts: ['link', 'page', 'selection'],
        documentUrlPatterns: patterns,
      },
      () => void chrome.runtime.lastError
    );
    menu.create(
      {
        id: 'he-open-options',
        title: 'Hitomi 增强：云同步设置',
        contexts: ['page'],
        documentUrlPatterns: patterns,
      },
      () => void chrome.runtime.lastError
    );
  });
}

if (chrome.contextMenus?.onClicked) {
  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'he-open-options') {
      void openOptions().catch(() => undefined);
      return;
    }
    if (info.menuItemId !== 'he-open-tag') return;
    if (tab?.id == null) return;
    // 交给 content 决定用哪个 slug：那里才有 DOM 与词库
    void chrome.tabs
      .sendMessage(tab.id, {
        type: 'hitomi-enhancer:menu-open-tag',
        linkUrl: info.linkUrl ?? '',
        pageUrl: info.pageUrl ?? tab.url ?? '',
      })
      .catch(() => undefined);
  });
}

// ---------- 页数 ----------

/** 列表页要补的「角色」行数据 */
export interface CharRow {
  name: string;
  url: string;
}

async function fetchPages(
  ids: number[],
  withChars = false
): Promise<{ pages: Record<string, number>; chars?: Record<string, CharRow[]> }> {
  const out: Record<string, number> = {};
  const chars: Record<string, CharRow[]> = {};
  const uniq = [...new Set(ids)].slice(0, 30);

  const one = async (id: number) => {
    try {
      const res = await fetch(`https://ltn.gold-usergeneratedcontent.net/galleries/${id}.js`);
      if (!res.ok) return;
      const text = await res.text();
      const json = JSON.parse(text.replace(/^\s*var\s+galleryinfo\s*=\s*/, '').replace(/;\s*$/, ''));
      if (Array.isArray(json?.files)) out[String(id)] = json.files.length;
      // 站点在列表页**不渲染角色行**（实测 galleryblock/<id>.html 只有 Series/Type/Language/Tags 四行），
      // 但同一份 galleries/<id>.js 里就带 characters —— 顺手带回去，不多一次请求。
      if (withChars && Array.isArray(json?.characters)) {
        chars[String(id)] = json.characters
          .map((c: { character?: string; url?: string }) => ({
            name: String(c?.character ?? '').trim(),
            url: String(c?.url ?? '').trim(),
          }))
          .filter((c: CharRow) => c.name && c.url);
      }
    } catch {
      /* 单个失败忽略 */
    }
  };

  // 并发 3 时 25 张卡要跑 9 轮往返，徽章是「一张张往外冒」的；提到 6 让首屏一轮半就跑完（服务端对 meta 请求不敏感，实测无 429）
  for (let i = 0; i < uniq.length; i += 6) {
    await Promise.all(uniq.slice(i, i + 6).map(one));
  }
  return withChars ? { pages: out, chars } : { pages: out };
}

// ---------- EhTagTranslation 离线词库 ----------

/**
 * 数据源（实测 2026-10-24，均返回 200）：
 *   - 主：db.text.json（4.3MB，intro 为纯文本，~3.9 万已汉化词条）
 *   - 备：db.html.json（7.3MB，结构同构，只多 HTML 版 intro）
 *
 * 注意：EhTagTranslation/Database 仓库里 database/ 目录只有 markdown 源文件，
 * 早先的 `raw.githubusercontent.com/.../database/db.text.json` 已经 404；
 * 成品 JSON 只随 GitHub Releases 发布，所以这里走 `releases/latest/download/`。
 * 该地址 302 到 `release-assets.githubusercontent.com`，**该源不在 host_permissions
 * 里时 SW 的 fetch 直接报 failed to fetch**（实测，2026-10-24），所以 manifest 里
 * 显式申请了两个 release 资产源（release-assets / objects）。
 */
const EHTAG_SOURCES = [
  'https://github.com/EhTagTranslation/Database/releases/latest/download/db.text.json',
  'https://github.com/EhTagTranslation/Database/releases/latest/download/db.html.json',
];

/** 并发点击「更新词库」时复用同一个请求，避免重复拉 4MB */
let dictInflight: Promise<EhtagCache> | null = null;

// 读扩展自带的捆绑词库（`dist/dict.json`，由 `tools/build-bundled-dict.mjs` 生成）。
// 用户要求「扩展默认带词库」：首装开箱可用、断网可用，不必等一次 4 MB 的下载。
let bundledDict: Promise<EhtagCache | null> | undefined;

function loadBundledDict(): Promise<EhtagCache | null> {
  return (bundledDict ??= readBundledDict());
}

async function readBundledDict(): Promise<EhtagCache | null> {
  try {
    const res = await fetch(chrome.runtime.getURL('dict.json'), { cache: 'no-store' });
    if (!res.ok) return null;
    return fromDictPayload(await res.json(), Date.now());
  } catch {
    return null;
  }
}

// Built lazily, shared by tabs, and invalidated when a translation cache changes.
let searchIndexRevision = 0;
let searchIndexReady: Promise<ReturnType<typeof buildTagSuggestionIndex>> | null = null;
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && (changes[EHTAG_KEY] || changes[AUTO_TAG_KEY] || changes.translateCache)) {
    searchIndexRevision++;
    searchIndexReady = null;
  }
});

function loadSearchIndex(): Promise<ReturnType<typeof buildTagSuggestionIndex>> {
  if (!searchIndexReady) {
    const revision = searchIndexRevision;
    const pending: Promise<ReturnType<typeof buildTagSuggestionIndex>> = Promise.all([
      chrome.storage.local.get([EHTAG_KEY, AUTO_TAG_KEY, 'translateCache']),
      loadBundledDict(),
    ]).then(([stored, bundled]) => {
      if (revision !== searchIndexRevision) return loadSearchIndex();
      return buildTagSuggestionIndex(stored[EHTAG_KEY] as EhtagCache | undefined, bundled, stored[AUTO_TAG_KEY], stored.translateCache);
    }).catch((error: unknown) => {
      if (searchIndexReady === pending) searchIndexReady = null;
      console.warn('[hitomi-enhancer] 搜索标签缓存读取失败，将在下次重试', error);
      return [];
    });
    searchIndexReady = pending;
  }
  return searchIndexReady;
}

async function downloadDict(): Promise<EhtagCache> {
  const errors: string[] = [];
  for (const url of EHTAG_SOURCES) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        errors.push(`${url} → HTTP ${res.status}`);
        continue;
      }
      const text = await res.text();
      const cache = parseEhtagDatabase(JSON.parse(text), Date.now());
      // 写入 storage 会触发 content 的 storage.onChanged：那边会重载词库、剪掉被词库覆盖的机翻条目、并重跑一轮翻译 —— 所以这里不需要额外通知。
      await chrome.storage.local.set({ [EHTAG_KEY]: cache });
      return cache;
    } catch (e) {
      errors.push(`${url} → ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  throw new Error(errors.join(' | ') || '词库下载失败');
}

async function updateDict(): Promise<EhtagCache> {
  if (!dictInflight) {
    dictInflight = downloadDict().finally(() => {
      dictInflight = null;
    });
  }
  return dictInflight;
}

// ---------- 词库自动拉取 / 定期更新 ----------

/** 首装为空：扩展包里不带任何词条，`ehtag:dict` 由这里在安装后第一次拉取写入。之后每 24h 检查一次，过期才真正下载（4.3MB，别白拉）。 */
const DICT_TTL_MS = 24 * 60 * 60 * 1000;
/** 失败退避：1 小时内不再重试，避免每次 SW 唤醒都去撞一遍网络 */
const DICT_RETRY_MS = 60 * 60 * 1000;
const DICT_ERROR_KEY = 'ehtag:dict:error';

interface DictError {
  message: string;
  at: number;
}

/** 同一次 SW 生命周期里只跑一次自动检查 */
let dictChecked = false;

async function readDictCache(): Promise<EhtagCache | undefined> {
  const cfg = await chrome.storage.local.get(EHTAG_KEY);
  return cfg[EHTAG_KEY] as EhtagCache | undefined;
}

// 缺词补拉：遇到词库没收录的标签时，立刻去 GitHub 问一次有没有新版。
// 和 24h TTL 的关系：TTL 管「定期检查」，这里管「缺词时的即时检查」，共用同一个 `updateDict()`，不会重复下载。
const ENSURE_GAP_MS = 60 * 60 * 1000;
let lastEnsureAt = 0;
let ensureInflight: Promise<void> | null = null;

async function ensureDict(): Promise<void> {
  const now = Date.now();
  if (now - lastEnsureAt < ENSURE_GAP_MS) return;
  if (ensureInflight) return ensureInflight;
  lastEnsureAt = now;
  ensureInflight = (async () => {
    try {
      const before = await readDictCache();
      const cache = await updateDict();
      // 内容没变就别写 storage：写入会触发所有标签页重译，没必要抖一下
      if (before && before.head && cache.head && before.head === cache.head) return;
      await chrome.storage.local.remove(DICT_ERROR_KEY);
    } catch (e) {
      await chrome.storage.local.set({
        [DICT_ERROR_KEY]: { message: e instanceof Error ? e.message : String(e), at: Date.now() } as DictError,
      });
    } finally {
      ensureInflight = null;
    }
  })();
  return ensureInflight;
}

async function maybeAutoRefreshDict(): Promise<void> {
  if (dictChecked) return;
  dictChecked = true;
  try {
    const [cache, errCfg] = await Promise.all([
      readDictCache(),
      chrome.storage.local.get(DICT_ERROR_KEY),
    ]);
    const now = Date.now();
    const hasDict = !!cache && (cache.count ?? 0) > 0;

    // 首装 / 词库丢了：先用扩展自带的捆绑词库把地基填上。这一步是纯本地的，不能让用户对着「词库未安装」等一次 4 MB 下载。
    if (!hasDict) {
      const bundled = await loadBundledDict();
      // 写完不 return：让下面的 TTL 判断跑一遍。捆绑词库的 updatedAt 是**构建时间**，
      // 离现在已经超过 24h 的话就该去拉一次新的 —— 但不必每次都拉，那是首装的 4 MB 浪费。
      if (bundled) await chrome.storage.local.set({ [EHTAG_KEY]: bundled });
    }

    // 捆绑词库也算「已安装」，所以走到这里的 hasDict 一定是旧的 cache 值
    // 重新读一次，把刚写进去的捆绑词库纳入 TTL 判断（否则首装必拉一次 4 MB，但捆绑词库已经够用，没必要在用户不知情时占 4 MB 流量）。
    const nowDict = hasDict ? cache! : await readDictCache();
    if (nowDict && now - nowDict.updatedAt < DICT_TTL_MS) return;
    const lastErr = errCfg[DICT_ERROR_KEY] as DictError | undefined;
    if (lastErr && now - lastErr.at < DICT_RETRY_MS) return;

    try {
      await updateDict();
      await chrome.storage.local.remove(DICT_ERROR_KEY);
    } catch (e) {
      // 失败不覆盖已有缓存，只记下错误与时间
      await chrome.storage.local.set({
        [DICT_ERROR_KEY]: { message: e instanceof Error ? e.message : String(e), at: Date.now() } as DictError,
      });
      console.warn('[hitomi-enhancer] 词库自动更新失败', e);
    }
  } catch (e) {
    console.warn('[hitomi-enhancer] 词库自动检查异常', e);
  }
}

// manifest 没有申请 `alarms` 权限（申请会让安装时多一条权限提示），所以这里用「SW 启动时惰性检查」代替定时器：MV3 的 SW 在浏览过程中会被频繁唤醒，
// 实际检查频率足够
// 拉取本身有 24h TTL + 1h 退避兜底。
const alarmsApi = (chrome as unknown as { alarms?: typeof chrome.alarms }).alarms;

async function scheduleDictAlarm(): Promise<void> {
  if (!alarmsApi?.create) return;
  try {
    const existing = await alarmsApi.get('ehtag-refresh');
    if (!existing) alarmsApi.create('ehtag-refresh', { periodInMinutes: 1440 });
  } catch {
    // 没权限就会抛，静默退回惰性检查
  }
}

if (alarmsApi?.onAlarm) {
  alarmsApi.onAlarm.addListener((alarm) => {
    if (alarm.name !== 'ehtag-refresh') return;
    dictChecked = false;
    void maybeAutoRefreshDict();
  });
}

// ---------- 设置页入口 ----------

// 打开 options.html。三条路按「能不能真的出现在用户眼前」排序：
// ① 复用上次打开的设置页并聚焦（连点两下不该堆两个标签）；
// ② `tabs.create({ active: true, windowId })` —— **这条才是可靠的**。`openOptionsPage()` 在没有窗口上下文时
//    （SW 被消息唤醒、用户当时没聚焦任何窗口）会**静默成功但没有可见效果**，于是按钮点了像没反应（用户实测报过）。
//    把发起页的 windowId 传下来，新标签才会开在用户眼前那个窗口里并激活；
// ③ 只剩旧的 `openOptionsPage()` 兜底。
const OPTIONS_TAB_KEY = 'ui:optionsTabId';

async function openOptions(windowId?: number): Promise<string> {
  const url = chrome.runtime.getURL('options.html');
  try {
    const got = await chrome.storage.session.get(OPTIONS_TAB_KEY);
    const id = got?.[OPTIONS_TAB_KEY];
    if (typeof id === 'number') {
      const tab = await chrome.tabs.get(id);
      if (tab?.id != null) {
        await chrome.tabs.update(id, { active: true });
        if (tab.windowId != null) await chrome.windows.update(tab.windowId, { focused: true });
        return 'focus';
      }
    }
  } catch {
    // 标签已关 / session 区不可用：直接往下新建
  }
  try {
    const tab = await chrome.tabs.create({ url, active: true, ...(windowId != null ? { windowId } : {}) });
    if (tab?.id != null) await chrome.storage.session.set({ [OPTIONS_TAB_KEY]: tab.id }).catch(() => undefined);
    return 'tab';
  } catch {
    await chrome.runtime.openOptionsPage();
    return 'options';
  }
}

// ---------- 消息 ----------

chrome.runtime.onMessage.addListener((msg: Record<string, unknown>, sender, sendResponse) => {
  switch (msg?.type) {
    case `${CHANNEL}:window-id`:
      sendResponse({ windowId: sender.tab?.windowId ?? null });
      return false;

    // 打开云同步设置页。为什么不让面板直接 `chrome.runtime.openOptionsPage()`：content script 运行在 ISOLATED world，
    // **拿到的 chrome.runtime 是裁剪过的**（实测只有 getURL/sendMessage/ onMessage 这些，没有 openOptionsPage / reload）。
    // 面板按钮点了没反应就是这个原因。
    case `${CHANNEL}:open-options`:
      void openOptions(sender.tab?.windowId).then(
        (detail) => sendResponse({ ok: true, detail }),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    /** 缺词补拉。content 侧翻到词库没收录的标签时发过来，fire-and-forget：那边不等结果，这一轮该机翻就机翻；词库拿回来会写 storage 触发重译。 */
    case `${CHANNEL}:tag-suggestions`: {
      const keyword = typeof msg.keyword === 'string' ? msg.keyword.slice(0, 129) : '';
      const namespace = typeof msg.namespace === 'string' ? msg.namespace.slice(0, 33) : '';
      if (!keyword || keyword.length > 128 || namespace.length > 32) {
        sendResponse({ suggestions: [] });
        return false;
      }
      void loadSearchIndex().then((index) => sendResponse({ suggestions: findTagSuggestions(index, keyword, namespace) }));
      return true;
    }

    case `${CHANNEL}:dict-bundled-tags`: {
      const queries: unknown[] = Array.isArray(msg.queries) ? msg.queries.slice(0, 256) : [];
      void loadBundledDict().then((local) => sendResponse({
        ready: local !== null,
        labels: queries.map((value) => {
          const q = value as { text?: unknown; ns?: unknown } | null;
          return typeof q?.text === 'string' && q.text.length <= 256
            ? ehtagLookup(local, q.text, typeof q.ns === 'string' ? q.ns : undefined) ?? null
            : null;
        }),
      }));
      return true;
    }

    case `${CHANNEL}:dict-ensure`:
      void ensureDict().finally(() => sendResponse({ ok: true }));
      return true;


    case `${CHANNEL}:fetch-pages`:
      // withChars：列表页要补「角色」行（站点自己不渲染），content 侧按开关传
      void fetchPages((msg.ids as number[]) ?? [], msg.withChars === true).then((r) => sendResponse(r));
      return true;

    // 面板「更新词库」：拉发布库 → 解析 → 写 chrome.storage.local[EHTAG_KEY]
    case `${CHANNEL}:dict-update`:
      void updateDict().then(
        (cache) => sendResponse({ ok: true, count: cache.count }),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // 词库状态查询（面板也可以直接读 storage，这里给不需要 storage 权限的调用方用）
    case `${CHANNEL}:dict-status`:
      void Promise.all([chrome.storage.local.get(EHTAG_KEY), chrome.storage.local.get(DICT_ERROR_KEY)]).then(
        ([cfg, errCfg]) => {
          const cache = cfg[EHTAG_KEY] as EhtagCache | undefined;
          const lastErr = errCfg[DICT_ERROR_KEY] as DictError | undefined;
          sendResponse({
            ok: true,
            installed: !!cache,
            count: cache?.count ?? 0,
            updatedAt: cache?.updatedAt ?? 0,
            error: lastErr?.message,
            errorAt: lastErr?.at,
          });
        },
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // 面板「更新订阅」：强制重拉所有公用清单并重建规则
    case `${CHANNEL}:subs-update`:
      void updateSubscriptions(true).then(
        async (cache) => {
          await syncAdRules();
          sendResponse({ ok: true, count: cache.count, updatedAt: cache.updatedAt, sources: cache.sources });
        },
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // 订阅状态（面板展示用）
    case `${CHANNEL}:subs-status`:
      void chrome.storage.local.get(ADBLOCK_SUBS_KEY).then(
        (cfg) => {
          const cache = cfg[ADBLOCK_SUBS_KEY] as SubsCache | undefined;
          sendResponse({
            ok: true,
            installed: !!cache,
            count: cache?.count ?? 0,
            updatedAt: cache?.updatedAt ?? 0,
            sources: cache?.sources ?? [],
          });
        },
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // ---------- 云同步 ----------

    case `${CHANNEL}:sync-status`:
      void syncStatus().then(
        (s) => sendResponse({ ok: true, status: s }),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-config`:
      void syncConfigure(msg.input as SyncConfigInput).then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-test`:
      void syncTest().then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, detail: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-now`:
      void syncNow('manual').then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-first`:
      void syncFirst(msg.policy as 'merge' | 'local' | 'remote' | undefined).then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-disconnect`:
      void syncDisconnect(msg.removeRemote === true).then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // 百度授权：返回要打开的 URL，由 options 页 launchWebAuthFlow
    case `${CHANNEL}:sync-baidu-auth`:
      void baiduBeginAuth().then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-baidu-code`:
      void baiduFinishAuth(String(msg.code ?? ''), String(msg.state ?? '')).then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // OneDrive / Google Drive：verifier 由 background 生成并落盘，页面只负责开窗口、把 code 带回来
    case `${CHANNEL}:sync-oauth-begin`:
      void oauthBeginAuth(msg.backend === 'gdrive' ? 'gdrive' : 'onedrive').then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    case `${CHANNEL}:sync-oauth-code`:
      void oauthFinishAuth(
        msg.backend === 'gdrive' ? 'gdrive' : 'onedrive',
        String(msg.code ?? ''),
        String(msg.state ?? '')
      ).then(
        (r) => sendResponse(r),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;

    // 云端的备份文档（「以云端为准」前存的那份），给面板做回滚
    case `${CHANNEL}:sync-backup`:
      void loadMeta().then(
        (m) => sendResponse({ ok: true, backup: m.backup ? { at: m.backup.at, tags: Object.keys(m.backup.doc.tags).length } : null }),
        () => sendResponse({ ok: false })
      );
      return true;

    default:
      return false;
  }
});

void syncAdRules();
void refreshMasterState();
// 右键菜单每次 SW 唤醒都重建一遍：MV3 的 SW 会被回收，onInstalled 之后可能再没跑过，而 removeAll+create 是幂等的，成本可以忽略。
buildContextMenus();
// 首装为空 → 这里补一次；之后靠 24h TTL 判过期（SW 每次唤醒都会走到）
void maybeAutoRefreshDict();
void scheduleDictAlarm();

// 云同步：监听本地改动 → 攒 8s → 自动推一次；同时接管 he-sync 闹钟
watchChanges();
initSyncAlarms();

chrome.runtime.onInstalled.addListener(() => {
  void chrome.storage.local.get('settings').then((cfg) => {
    if (!cfg.settings) chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
  });
  void ensureRefererRule();
  void syncAdRules();
  void refreshMasterState();
  void scheduleDictAlarm();
  buildContextMenus();
  // 安装/升级后强制检查一次（dictChecked 重置，让刚装好就能拉到词库）
  dictChecked = false;
  void maybeAutoRefreshDict();
});
