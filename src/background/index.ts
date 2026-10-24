import type { DownloadFile } from '../shared/types';
import { ADBLOCK_SUBS_KEY, DEFAULT_SETTINGS, EHTAG_KEY, type EhtagCache } from '../shared/types';
import { parseEhtagDatabase } from '../shared/ehtag';
import { buildAdRules, adRuleIds, MAX_SUB_DOMAINS, parseSubscription } from '../shared/ads';
import { normalizeSettings } from '../shared/settings';

const CHANNEL = 'hitomi-enhancer';

/**
 * 静态 rule_resources 在某些加载路径下不会注册，这里用动态规则兜底：
 * CDN 只认精确的 hitomi.la Referer，缺了会 404。
 */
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

/**
 * 拉取所有公用订阅并解析成域名表。
 *
 * 走的是 EasyList / AdGuard / Peter Lowe 的公开清单（跟 uBlock、AdBlock、AdGuard
 * 用的是同一批订阅），只取其中「域名型」规则，元素隐藏 / 例外 / 正则规则全部丢弃
 * ——DNR 的 block 规则只能按域名/路径拦，解析不了 CSS 选择器。
 */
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

/**
 * 工具栏图标没有 default_popup，所以点击直接落到 onClicked。
 * 用 badge 显示 OFF 让「关掉了」这件事在图标上可见。
 */
async function refreshMasterState(): Promise<void> {
  try {
    const cfg = await chrome.storage.local.get('settings');
    const on = normalizeSettings(cfg.settings).enabled;
    await chrome.action.setBadgeText({ text: on ? '' : 'OFF' });
    if (!on) await chrome.action.setBadgeBackgroundColor({ color: '#6b7280' });
    await chrome.action.setTitle({ title: on ? 'Hitomi 增强：已开启（点击关闭）' : 'Hitomi 增强：已关闭（点击开启）' });
  } catch {
    /* badge / title 设置失败不影响功能 */
  }
}

async function toggleMaster(): Promise<void> {
  try {
    const cfg = await chrome.storage.local.get('settings');
    const cur = normalizeSettings(cfg.settings);
    const next = { ...cur, enabled: !cur.enabled };
    await chrome.storage.local.set({ settings: next });
    await refreshMasterState();
  } catch (e) {
    console.error('[hitomi-enhancer] 切换总开关失败', e);
  }
}

chrome.action.onClicked.addListener(() => {
  void toggleMaster();
});

// 设置变化即时生效，不需要重载扩展
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.settings) {
    void syncAdRules();
    void refreshMasterState();
  }
  if (changes[ADBLOCK_SUBS_KEY]) void syncAdRules();
});

// ---------- 页数 ----------

async function fetchPages(ids: number[]): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  const uniq = [...new Set(ids)].slice(0, 30);

  const one = async (id: number) => {
    try {
      const res = await fetch(`https://ltn.gold-usergeneratedcontent.net/galleries/${id}.js`);
      if (!res.ok) return;
      const text = await res.text();
      const json = JSON.parse(text.replace(/^\s*var\s+galleryinfo\s*=\s*/, '').replace(/;\s*$/, ''));
      if (Array.isArray(json?.files)) out[String(id)] = json.files.length;
    } catch {
      /* 单个失败忽略 */
    }
  };

  for (let i = 0; i < uniq.length; i += 3) {
    await Promise.all(uniq.slice(i, i + 3).map(one));
  }
  return out;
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

// ---------- 消息 ----------

chrome.runtime.onMessage.addListener((msg: Record<string, unknown>, sender, sendResponse) => {
  switch (msg?.type) {
    case `${CHANNEL}:window-id`:
      sendResponse({ windowId: sender.tab?.windowId ?? null });
      return false;

    case `${CHANNEL}:start-download`:
      // 广播即达 content 注入的 worker iframe，SW 无需转发
      sendResponse({ accepted: true });
      return false;

    case `${CHANNEL}:cancel-download`:
      // 广播即达 worker
      sendResponse({ ok: true });
      return false;

    case `${CHANNEL}:fetch-pages`:
      void fetchPages((msg.ids as number[]) ?? []).then((pages) => sendResponse({ pages }));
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
      void chrome.storage.local.get(EHTAG_KEY).then(
        (cfg) => {
          const cache = cfg[EHTAG_KEY] as EhtagCache | undefined;
          sendResponse({
            ok: true,
            installed: !!cache,
            count: cache?.count ?? 0,
            updatedAt: cache?.updatedAt ?? 0,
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

    default:
      return false;
  }
});

void syncAdRules();
void refreshMasterState();

chrome.runtime.onInstalled.addListener(() => {
  void chrome.storage.local.get('settings').then((cfg) => {
    if (!cfg.settings) chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
  });
  void ensureRefererRule();
  void syncAdRules();
  void refreshMasterState();
});
