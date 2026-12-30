/**
 * bilibili Index-Translate 免费公网 API 的极简客户端。
 *
 * 为什么单独一个文件而不是塞进 translate.ts：translate.ts 里已经有 Bing 的
 * token 抓取与 Google 的 gtx 端点，两者都是「逆向网页接口」；这个 API 是**官方
 * 开放的 OpenAI 兼容端点**（https://index-translate.bilibili.com/v1，免 Key），
 * 请求体、提示词、错误码都完全不同。分开写才好单测，也不容易把两套逻辑搅在一起。
 *
 * 三个实测得出的硬约束（2026-11-26 本机验证）：
 *  1. **必须传 chat_template_kwargs.enable_thinking=false**。不传时模型会先输出
 *     CoT 思考文本，客户端拿到的第一段不是译文。
 *  2. **目标语言要传中文名**（中文 / 繁体中文 / 英语 / 日语…），这是官方
 *     call_api.py 的 LANG_NAMES 约定；传 zh-Hans 这种 BCP-47 代码也能跑，但
 *     实测繁体时 zh-Hant 与「繁体中文」都能得到繁体，统一用中文名更稳。
 *  3. 端点对浏览器直连开放（access-control-allow-origin: *），但仍然只在 worker
 *     iframe 里调用：content 侧直连会让每个标签页都持有一份请求逻辑，且拿不到
 *     host_permissions 的超时/重试统一管理。
 */

/** 官方端点。免 Key，只要 Content-Type。 */
export const INDEX_BASE = 'https://index-translate.bilibili.com/v1';

/**
 * 可用模型。实测 /v1/models 返回 11 个，这里只列与本扩展相关的三个：
 *  - 2B：最快，长标题偶尔丢细节
 *  - 9B：平衡档
 *  - 35B-A3B：质量最好，也是唯一支持视觉（图片）的
 */
export type IndexModel = 'Index-Translate-2B' | 'Index-Translate-9B' | 'Index-Translate-35B-A3B';

export const INDEX_DEFAULT_MODEL: IndexModel = 'Index-Translate-35B-A3B';

/** 本扩展的三种目标语言 → 官方提示词里的中文名 */
const TARGET_NAME: Record<string, string> = {
  'zh-Hans': '中文',
  'zh-Hant': '繁体中文',
  en: '英语',
};

export function targetNameOf(to: string): string {
  return TARGET_NAME[to] ?? to;
}

/**
 * 官方 call_api.py 的提示词，一字不改地照抄。
 *
 * 为什么不能自己简化成「翻译成中文：xxx」：这个模型是按 instTrans 这套
 * 指令格式训练的，提示词走样时它会开始解释、加引号、或者把原文照抄回来。
 * 官方脚本里没有约束时的两个分支就是下面这两种（有源语言 / 无源语言）。
 */
export function buildPrompt(text: string, to: string, from?: string): string {
  const tgt = targetNameOf(to);
  const src = from && from !== 'auto' ? from : '';
  const body = text.trim();
  if (src) {
    return `请将以下${src}文本翻译为${tgt}，直接输出翻译结果，不要进行任何解释。\n\n${body}`;
  }
  return `请将以下文本翻译为${tgt}，直接输出翻译结果，不要进行任何解释。\n\n${body}`;
}

export interface IndexOptions {
  to: string;
  from?: string;
  purpose?: 'tag';
  model?: IndexModel;
  maxTokens?: number;
  /** 外部取消（AbortController.signal）；超时也走它 */
  signal?: AbortSignal;
  fetchImpl?: typeof fetch;
}

/** 单条翻译。失败时抛 Error，消息里带 HTTP 状态或服务端 error 字段，方便上层熔断与排障。 */
export async function translateIndex(text: string, opts: IndexOptions): Promise<string> {
  const doFetch = opts.fetchImpl ?? fetch;
  const body = {
    model: opts.model ?? INDEX_DEFAULT_MODEL,
    messages: [{ role: 'user', content: opts.purpose === 'tag'
      ? `把下方 JSON 字符串中的标签翻译为${targetNameOf(opts.to)}。只输出一个简短的词或短语，不加引号，不写完整句子、释义或说明。无法翻译时原样返回。\n\n${JSON.stringify(text)}`
      : buildPrompt(text, opts.to, opts.from) }],
    temperature: 0,
    max_tokens: opts.maxTokens ?? (opts.purpose === 'tag' ? 64 : 512),
    stream: false,
    // 必须显式关掉思考：开了之后 CoT 会顶掉译文（见文件头第 1 条）
    chat_template_kwargs: { enable_thinking: false },
  };

  const res = await doFetch(`${INDEX_BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: opts.signal,
  });
  if (!res.ok) throw new Error(`index http ${res.status}`);

  const json = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    error?: { message?: string } | string;
  };
  if (json?.error) {
    const msg = typeof json.error === 'string' ? json.error : json.error?.message;
    throw new Error(`index error: ${msg ?? 'unknown'}`);
  }
  const out = json?.choices?.[0]?.message?.content?.trim();
  if (!out) throw new Error('index empty result');
  return out;
}

/**
 * 批量：一次请求翻多条，靠 JSON 数组让模型对齐顺序。
 *
 * 为什么不用并发打单条：实测 5 个并发单条请求也只要 0.27–0.96 s，但列表页
 * 一次要 15 个标题，逐条就是 15 次往返；而实测一次给 5 条数组能原样返回
 * `["大胸","唯一女性",...]`，长度与顺序都对。失败时**退化为逐条并发**，
 * 因为模型偶尔会擅自改写数组结构，那时整批都会解析失败，不能连累所有标题。
 */
export async function translateIndexBatch(
  texts: string[],
  opts: IndexOptions & { concurrency?: number }
): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const uniq = [...new Set(texts.map((t) => t.trim()).filter(Boolean))];
  if (uniq.length === 0) return out;

  // 只有一条就别套数组了，省一层解析
  if (uniq.length === 1) {
    try {
      out[uniq[0]] = await translateIndex(uniq[0], opts);
    } catch {
      /* 交给上层熔断 */
    }
    return out;
  }

  const tgt = targetNameOf(opts.to);
  const tagInstruction = opts.purpose === 'tag' ? '每项都是标签，只翻译成一个简短的词或短语，不写句子、释义或说明；无法翻译的项原样返回。' : '';
  const prompt =
    `请把下面 JSON 数组里的每个字符串翻译成${tgt}，保持数组长度与顺序不变，${tagInstruction}` +
    `只输出 JSON 数组，不要有任何额外说明。\n\n${JSON.stringify(uniq)}`;

  try {
    const doFetch = opts.fetchImpl ?? fetch;
    const res = await doFetch(`${INDEX_BASE}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: opts.model ?? INDEX_DEFAULT_MODEL,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0,
        max_tokens: opts.maxTokens ?? Math.max(512, uniq.length * 64),
        stream: false,
        chat_template_kwargs: { enable_thinking: false },
      }),
      signal: opts.signal,
    });
    if (res.ok) {
      const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const raw = json?.choices?.[0]?.message?.content ?? '';
      const arr = parseJsonArray(raw);
      // 长度必须严格对齐：少一个就说明模型偷懒了，整批作废走逐条兜底
      if (arr && arr.length === uniq.length) {
        uniq.forEach((t, i) => {
          if (arr[i]) out[t] = arr[i];
        });
        return out;
      }
    }
  } catch {
    /* 落到下面的逐条兜底 */
  }

  // 兜底：逐条并发（concurrency 默认 4，与 Bing/Google 那条链路的量级一致）
  const concurrency = Math.max(1, opts.concurrency ?? 4);
  let idx = 0;
  const worker = async () => {
    while (idx < uniq.length) {
      const t = uniq[idx++];
      try {
        out[t] = await translateIndex(t, opts);
      } catch {
        /* 单条失败跳过 */
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, uniq.length) }, worker));
  return out;
}

/**
 * 从模型输出里抠 JSON 数组。模型常见三种写法：
 * 纯数组、```json 围栏、以及带一句「好的，翻译如下：」前缀。
 */
export function parseJsonArray(raw: string): string[] | null {
  if (!raw) return null;
  let s = raw.trim();
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(s);
  if (fence) s = fence[1].trim();
  const start = s.indexOf('[');
  const end = s.lastIndexOf(']');
  if (start < 0 || end <= start) return null;
  try {
    const arr = JSON.parse(s.slice(start, end + 1));
    if (!Array.isArray(arr)) return null;
    return arr.map((x) => (typeof x === 'string' ? x : String(x ?? '')));
  } catch {
    return null;
  }
}
