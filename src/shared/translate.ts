/**
 * 翻译能力。只在扩展上下文（worker iframe）里调用：
 * content script 的 fetch 受页面 CORS 限制，扩展上下文可用 host_permissions 跨域。
 *
 * 优先级：Bing（cn.bing.com 的 ttranslatev3，实测可用）→ Google（gtx，IP 被标记时 302）。
 */

export type TranslateProvider = 'auto' | 'google' | 'bing';

interface BingAuth {
  ig: string;
  iid: string;
  key: string;
  token: string;
  exp: number;
}

let bingAuth: BingAuth | null = null;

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
  provider: TranslateProvider = 'auto'
): Promise<string> {
  const order: Array<'bing' | 'google'> = provider === 'bing' ? ['bing'] : provider === 'google' ? ['google'] : ['bing', 'google'];
  let lastErr: unknown = null;
  for (const p of order) {
    try {
      return p === 'bing' ? await translateBing(text, to) : await translateGoogle(text, to);
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('translate failed');
}

/** 小并发批量翻译（Bing 单次一条，靠并发压时间） */
export async function translateBatch(
  texts: string[],
  to: string,
  provider: TranslateProvider = 'auto',
  concurrency = 4
): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  let idx = 0;
  const worker = async () => {
    while (idx < texts.length) {
      const t = texts[idx++];
      try {
        out[t] = await translateText(t, to, provider);
      } catch {
        /* 单条失败跳过，下次重试 */
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, texts.length) }, worker));
  return out;
}
