// 翻译能力。只在扩展上下文（worker iframe）里调用：content script 的 fetch 受页面 CORS 限制，扩展上下文可用 host_permissions 跨域。
// 2026-10 实测：部分网络下 Bing 的 ttranslatev3 返回 200 但 body 为空、Google 直接连接失败 —— 此时标签靠离线词库（src/shared/ehtag.ts），
// 标题译文降级为不翻译，并由 translateText 的熔断机制避免反复重试拖慢页面。
//
// 2026-11 起多了一条 **Index-Translate**（bilibili 官方开放的免费 OpenAI 兼容端点）：
// 它免 Key、不需要先抓网页拿 token、也不会被人机验证拦住，所以排在 auto 链的第一位。
// 实现见 shared/indextranslate.ts，接入点就是下面的 translateIndex / translateIndexBatch。
import { translateIndex, translateIndexBatch, type IndexModel } from './indextranslate';

/**
 * 'index' = bilibili Index-Translate 免费公网 API（官方开放，免 Key，见 shared/indextranslate.ts）。
 * 'auto' 的优先级现在是 **index → bing → google**：index 是唯一「官方开放端点」，
 * 不像 Bing 要抓 /translator 页面拿 token、也不像 Google 会被要求人机验证。
 */
export type TranslateProvider = 'auto' | 'index' | 'google' | 'bing';

interface BingAuth {
  ig: string;
  iid: string;
  key: string;
  token: string;
  exp: number;
}

let bingAuth: BingAuth | null = null;

// ---------- 熔断（在线机翻整体不可用时自保） ----------
/** 连续多少条「整条链都失败」才判定为不可用 */
const MT_FAIL_LIMIT = 3;
/** 熔断后静默多久：Bing/Google 都是短时不可恢复的封锁，10 分钟足够 */
const MT_COOLDOWN_MS = 10 * 60 * 1000;
let mtFailStreak = 0;
let mtCooldownUntil = 0;

async function getBingAuth(): Promise<BingAuth> {
  if (bingAuth && bingAuth.exp > Date.now()) return bingAuth;

  const page = await fetch('https://cn.bing.com/translator');
  if (!page.ok) throw new Error(`bing page ${page.status}`);
  const html = await page.text();

  const ig = /IG:"([^"]+)"/.exec(html)?.[1];
  const iid = /data-iid="([^"]+)"/.exec(html)?.[1];
  const abuse = /params_AbusePreventionHelper\s*=\s*\[(\d+),\s*"([^"]+)"/.exec(html);
  if (!ig || !abuse) throw new Error('bing token parse failed');

  bingAuth = {
    ig,
    iid: iid ?? 'translator.5023',
    key: abuse[1],
    token: abuse[2],
    // 官方 token 有效期较短，留 8 分钟余量
    exp: Date.now() + 8 * 60 * 1000,
  };
  return bingAuth;
}

export async function translateBing(text: string, to = 'zh-Hans'): Promise<string> {
  const auth = await getBingAuth();
  const params = new URLSearchParams({
    fromLang: 'auto-detect',
    text,
    to,
    token: auth.token,
    key: auth.key,
  });
  const url =
    'https://cn.bing.com/ttranslatev3?isVertical=1&&IG=' +
    encodeURIComponent(auth.ig) +
    '&IID=' +
    encodeURIComponent(auth.iid) +
    '.' +
    Date.now();

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json, text/plain, */*',
      Origin: 'https://cn.bing.com',
      Referer: 'https://cn.bing.com/translator',
    },
    body: params,
  });
  if (!res.ok) throw new Error(`bing http ${res.status}`);

  const json = (await res.json()) as Array<{ translations?: Array<{ text?: string }> }>;
  const out = json?.[0]?.translations?.[0]?.text;
  if (!out) throw new Error('bing empty result');
  // token 失效时下一次自动重新获取
  if (/^\s*$/.test(out)) throw new Error('bing blank');
  return out;
}

export async function translateGoogle(text: string, to = 'zh-Hans'): Promise<string> {
  const tl = to === 'zh-Hant' ? 'zh-TW' : to === 'zh-Hans' ? 'zh-CN' : to;
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' +
    encodeURIComponent(tl) +
    '&dt=t&q=' +
    encodeURIComponent(text);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`google http ${res.status}`);
  const json = (await res.json()) as unknown[];
  const seg = (json?.[0] ?? []) as Array<[string]>;
  const out = seg.map((s) => s?.[0] ?? '').join('');
  if (!out) throw new Error('google empty result');
  return out;
}

export async function translateText(
  text: string,
  to: string,
  provider: TranslateProvider = 'auto',
  skipIndex = false
): Promise<string> {
  // 熔断：Bing 返回空 body + Google 被网络阻断时（本机实测 2026-10），每条文本都会白跑「拉 /translator 页面 → POST 空 → Google 失败」三次请求，
  // 列表页一次 15 个标题就是 45 次。
  // 连续 3 条整体失败后停 10 分钟，期间直接抛错，调用方按「无译文」处理，不再拖慢页面。
  if (Date.now() < mtCooldownUntil) throw new Error('translate cooldown');

  const order: Array<'index' | 'bing' | 'google'> =
    provider === 'index'
      ? ['index']
      : provider === 'bing'
        ? ['bing']
        : provider === 'google'
          ? ['google']
          : ['index', 'bing', 'google'];
  let lastErr: unknown = null;
  for (const p of order) {
    if (p === 'index' && skipIndex) continue;
    try {
      const out =
        p === 'index'
          ? await translateIndex(text, { to })
          : p === 'bing'
            ? await translateBing(text, to)
            : await translateGoogle(text, to);
      mtFailStreak = 0;
      return out;
    } catch (e) {
      lastErr = e;
    }
  }
  if (++mtFailStreak >= MT_FAIL_LIMIT) {
    mtCooldownUntil = Date.now() + MT_COOLDOWN_MS;
    mtFailStreak = 0;
    console.warn('[hitomi-enhancer] 在线机翻连续失败，暂停 10 分钟（标签请用离线词库）');
  }
  throw lastErr instanceof Error ? lastErr : new Error('translate failed');
}

/** 在线机翻熔断状态（面板/调试用） */
export function mtCoolingDown(): boolean {
  return Date.now() < mtCooldownUntil;
}

/**
 * 批量翻译。
 *
 * index 有原生批量能力（一次请求返回 JSON 数组），所以优先整批交给它；
 * Bing / Google 只能单条，靠并发压时间。
 */
export async function translateBatch(
  texts: string[],
  to: string,
  provider: TranslateProvider = 'auto',
  concurrency = 4,
  purpose?: 'tag'
): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  // index 优先：一次请求翻完整批，省掉 N-1 次往返。失败它会自己退化成逐条并发。
  if (provider === 'index' || provider === 'auto') {
    try {
      const map = await translateIndexBatch(texts, { to, concurrency, purpose });
      const got = Object.keys(map).length;
      if (got > 0) {
        mtFailStreak = 0;
        // auto 模式下若整批一条都没拿到，继续往 bing/google 兜
        if (provider === 'index' || got === texts.filter((t) => t.trim()).length) return map;
        Object.assign(out, map);
      }
    } catch {
      /* 落到下面的逐条链路 */
    }
    if (provider === 'index') return out;
  }
  // 只补还没拿到的：auto 模式下 index 可能已经翻了一部分，再逐条打一遍是白花请求
  const rest = texts.filter((t) => t.trim() && !(t in out));
  let idx = 0;
  const worker = async () => {
    while (idx < rest.length) {
      const t = rest[idx++];
      try {
        // Tag requests already tried Index with its tag prompt; avoid the generic Index fallback.
        out[t] = await translateText(t, to, provider, purpose === 'tag');
      } catch {
        /* 单条失败跳过，下次重试 */
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, rest.length) }, worker));
  return out;
}
