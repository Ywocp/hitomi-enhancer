import type { DownloadFile } from '../shared/types';
import { DEFAULT_SETTINGS } from '../shared/types';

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

// ---------- 消息 ----------

chrome.runtime.onMessage.addListener((msg: Record<string, unknown>, sender, sendResponse) => {
  switch (msg?.type) {
    case `${CHANNEL}:window-id`:
      sendResponse({ windowId: sender.tab?.windowId ?? null });
      return false;

    case `${CHANNEL}:open-sidepanel`: {
      const sp = (chrome as unknown as { sidePanel?: { open: (o: { windowId: number }) => Promise<void> } }).sidePanel;
      const windowId = sender.tab?.windowId;
      if (!sp || windowId == null) {
        sendResponse({ ok: false, error: 'sidePanel unavailable' });
        return false;
      }
      void sp.open({ windowId }).then(
        () => sendResponse({ ok: true }),
        (e: unknown) => sendResponse({ ok: false, error: e instanceof Error ? e.message : String(e) })
      );
      return true;
    }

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

    default:
      return false;
  }
});

chrome.runtime.onInstalled.addListener(() => {
  void chrome.storage.local.get('settings').then((cfg) => {
    if (!cfg.settings) chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
  });
  void ensureRefererRule();
  const sp = (chrome as unknown as { sidePanel?: { setPanelBehavior: (o: { openPanelOnActionClick: boolean }) => Promise<void> } })
    .sidePanel;
  void sp?.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => undefined);
});
