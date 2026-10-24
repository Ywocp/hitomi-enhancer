/**
 * 广告拦截的 DNR 规则（动态规则，由 SW 按设置下发）。
 *
 * 为什么不用静态 rules.json：
 * 静态规则无法按设置开关，而用户需要「一键关掉」；动态规则可以在 settings 变化时
 * 即时增删，且和已有的 Referer 兜底规则（id 1）互不干扰。
 *
 * 为什么是「整域第三方全拦」而不是域名黑名单：
 * hitomi 的广告位由 Clocloak / ExoClick 系投放，**投放域名每天都在换壳**
 * （实测同一 zoneid 在不同日期分别是 chaseherbalpasty.com / janitorprecisiontrio.com /
 * saluteturortwiddling.com / darnobedienceupscale.com / gigglegrowlworrisome.com …）。
 * 实测 4 类页面（首页 / 列表 / 详情 / 阅读）的全部第三方请求都是广告，站内请求只落在
 * hitomi.la 与 *.gold-usergeneratedcontent.net（图片 CDN，必须放行），所以按
 * 「initiator 是 hitomi.la 且第三方」整类拦截既彻底又不需要维护域名表。
 *
 * 实测效果（Edge 156，动态规则 id 902）：首页第三方主机从 22 个降到 4 个，
 * 详情页广告 iframe（728x90 banner、offer 弹窗、5 个跟踪像素）全部消失。
 *
 * 不碰 stylesheet / font / main_frame —— 避免误伤站点将来可能引入的字体或跳转。
 */

const AD_RULE_ID_BASE = 100;

/** 允许的站内域（含子域）：站点自身 + 图片 CDN */
const FIRST_PARTY = ['hitomi.la', 'gold-usergeneratedcontent.net'];

const BLOCKED_RESOURCE_TYPES = [
  'script',
  'sub_frame',
  'image',
  'media',
  'ping',
  'xmlhttprequest',
  'other',
  'object',
  'websocket',
  'csp_report',
] as chrome.declarativeNetRequest.ResourceType[];

/**
 * 路径特征兜底：拦掉已知的广告脚本路径。
 * 这些脚本的 `<script src>` 会留在 DOM 里（只是加载被拦），DOM 层清理靠 ads-dom.ts。
 */
const PATH_FILTERS = ['/lv/esnk/', 'adManager.js', 'ad-provider.js'];

/** 动态规则 id 段：100 主规则，101-103 路径兜底。避开 id 1 的 Referer 规则 */
export function buildAdRules(subscriptionDomains?: string[]): chrome.declarativeNetRequest.Rule[] {
  const rules: chrome.declarativeNetRequest.Rule[] = [
    {
      id: AD_RULE_ID_BASE,
      priority: 100,
      action: { type: 'block' as chrome.declarativeNetRequest.RuleActionType },
      condition: {
        initiatorDomains: ['hitomi.la'],
        excludedRequestDomains: FIRST_PARTY,
        domainType: 'thirdParty' as chrome.declarativeNetRequest.DomainType,
        resourceTypes: BLOCKED_RESOURCE_TYPES,
      },
    } as chrome.declarativeNetRequest.Rule,
  ];

  PATH_FILTERS.forEach((f, i) => {
    rules.push({
      id: AD_RULE_ID_BASE + 1 + i,
      priority: 200,
      action: { type: 'block' as chrome.declarativeNetRequest.RuleActionType },
      condition: {
        urlFilter: f,
        resourceTypes: [
          'script',
          'sub_frame',
          'image',
          'xmlhttprequest',
          'other',
          'ping',
        ] as chrome.declarativeNetRequest.ResourceType[],
      },
    } as chrome.declarativeNetRequest.Rule);
  });

  if (subscriptionDomains && subscriptionDomains.length > 0) {
    rules.push(...buildSubscriptionRules(subscriptionDomains));
  }

  return rules;
}

// ---------- 公用广告订阅清单 ----------

/** 订阅规则 id 段起点 */
const SUB_RULE_ID_BASE = 200;
/** 订阅规则条数上限（每条塞 SUBS_PER_RULE 个域名） */
const MAX_SUB_RULES = 40;
/** 单条规则里的域名数：太大容易撞上规则体积上限，太小会浪费规则配额 */
const SUBS_PER_RULE = 300;
/** 订阅域名总数上限 */
export const MAX_SUB_DOMAINS = MAX_SUB_RULES * SUBS_PER_RULE;

/**
 * 归一化一个订阅里的主机名，返回 null 表示这条规则不该用。
 * 站内域一律丢弃——订阅清单里偶尔会误伤图片 CDN。
 */
export function normalizeDomain(raw: string): string | null {
  let d = raw.trim().toLowerCase();
  if (d.startsWith('*.')) d = d.slice(2);
  if (d.startsWith('.')) d = d.slice(1);
  if (!d || d.length > 253) return null;
  if (d === 'localhost') return null;
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(d)) return null;
  for (const p of FIRST_PARTY) {
    if (d === p || d.endsWith(`.${p}`)) return null;
  }
  return d;
}

/**
 * 从一份订阅清单文本里抽出「域名型」规则。
 *
 * 只认三类写法，其余（元素隐藏 ##、例外 @@、正则 /…/、带通配的复杂规则）一律跳过：
 *   ||example.com^             EasyList / AdGuard 的域名锚定
 *   ||example.com^$third-party  同上，带选项
 *   example.com                Peter Lowe 纯域名表
 *   0.0.0.0 example.com        hosts 格式
 */
export function parseSubscription(text: string): string[] {
  const out = new Set<string>();
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('!') || line.startsWith('[') || line.startsWith('#')) continue;
    if (line.startsWith('@@') || line.includes('##') || line.includes('#@#') || line.startsWith('/')) continue;

    let host = '';
    if (line.startsWith('||')) {
      const m = /^\|\|([^/^$*|]+)/.exec(line);
      if (!m) continue;
      host = m[1];
    } else {
      const hosts = /^(?:0\.0\.0\.0|127\.0\.0\.1)\s+(\S+)$/.exec(line);
      if (hosts) {
        host = hosts[1];
      } else if (/^[a-z0-9*._-]+$/i.test(line) && line.includes('.')) {
        host = line;
      } else {
        continue;
      }
    }

    const d = normalizeDomain(host);
    if (d) out.add(d);
  }
  return [...out];
}

/** 把域名列表切成若干条 block 规则（id 从 200 起） */
export function buildSubscriptionRules(domains: string[]): chrome.declarativeNetRequest.Rule[] {
  const uniq = [...new Set(domains.map((d) => normalizeDomain(d)).filter((d): d is string => !!d))].slice(
    0,
    MAX_SUB_DOMAINS
  );
  const rules: chrome.declarativeNetRequest.Rule[] = [];
  for (let i = 0; i < uniq.length; i += SUBS_PER_RULE) {
    const idx = i / SUBS_PER_RULE;
    if (idx >= MAX_SUB_RULES) break;
    rules.push({
      id: SUB_RULE_ID_BASE + idx,
      priority: 150,
      action: { type: 'block' as chrome.declarativeNetRequest.RuleActionType },
      condition: {
        requestDomains: uniq.slice(i, i + SUBS_PER_RULE),
        resourceTypes: BLOCKED_RESOURCE_TYPES,
      },
    } as chrome.declarativeNetRequest.Rule);
  }
  return rules;
}

/**
 * 本模块占用的动态规则 id（用于精准增删，不碰 id 1 的 Referer 规则）。
 * 固定返回整个 id 段：订阅条数会随清单变化，删规则时按满额删才不会留残条
 * （removeRuleIds 里不存在的 id 是无操作，安全）。
 */
export function adRuleIds(): number[] {
  const ids: number[] = [];
  for (let i = 0; i <= PATH_FILTERS.length; i++) ids.push(AD_RULE_ID_BASE + i);
  for (let i = 0; i < MAX_SUB_RULES; i++) ids.push(SUB_RULE_ID_BASE + i);
  return ids;
}
