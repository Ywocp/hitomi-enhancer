import type { DownloadFile } from '../shared/types';
import { DEFAULT_SETTINGS, EHTAG_KEY, type EhtagCache } from '../shared/types';
import { parseEhtagDatabase } from '../shared/ehtag';
import { buildAdRules, adRuleIds } from '../shared/ads';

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

/**
 * 按设置下发 / 撤销广告拦截的动态规则。
 *
 * 幂等：先按固定 id 段删一遍再决定是否加，所以重复调用、开关来回切都不会堆规则。
 * 只动 id >= 100 的段，id 1 的 Referer 规则不受影响。
 */
async function syncAdRules(enabled: boolean): Promise<void> {
  try {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: adRuleIds(),
      addRules: enabled ? buildAdRules() : [],
    });
  } catch (e) {
    console.error('[hitomi-enhancer] 广告拦截规则下发失败', e);
  }
}

async function readAdblockEnabled(): Promise<boolean> {
  try {
    const cfg = await chrome.storage.local.get('settings');
    const raw = cfg.settings as { adblock?: { enabled?: boolean } } | undefined;
    return raw?.adblock?.enabled !== false; // 缺省开启
  } catch {
    return true;
  }
}

void readAdblockEnabled().then((on) => syncAdRules(on));

// 设置变化即时生效，不需要重载扩展
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes.settings) return;
  const next =
    (changes.settings.newValue as { adblock?: { enabled?: boolean } } | undefined)?.adblock?.enabled !== false;
  void syncAdRules(next);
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

    default:
      return false;
  }
});

chrome.runtime.onInstalled.addListener(() => {
  void chrome.storage.local.get('settings').then((cfg) => {
    if (!cfg.settings) chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
  });
  void ensureRefererRule();
  void readAdblockEnabled().then((on) => syncAdRules(on));
});
