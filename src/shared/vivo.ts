/**
 * vivo 翻译接口客户端（还原自 com.vivo.translator 4.6.1.0 APK）。
 *
 * 两个端点：
 *   - POST /fy/v2/img          图片翻译：multipart 传图 + 网关签名头。`render:'true'` 时服务端会把译文
 *                              **画好再回传整图**（img part）。本扩展直接显示这张图，本地不做文本布局。
 *   - POST /translation/query  文本翻译：form-urlencoded，**不需要签名头**，返回按 \n 对齐的多行译文
 *
 * 文件纪律：本文件**不碰任何 chrome.* / DOM API**（除了 WebCrypto 与 fetch，Node 18+ 同样具备），
 * 所以 `tools/selftest-vivo.mjs` 能把本文件原样打成 CJS 在 Node 里直测 —— 与 `src/shared/sync.ts` 的做法一致。
 * 因此**不要**在这里写 createImageBitmap / canvas：缩放交给调用方（worker），本文件只吃 Blob、吐 Blob。
 *
 * 为什么不再解析 frame 坐标：服务端已经按自己的排版把中文画进图里了（实测竖排是真竖排、字形不旋转：
 * 见 `.tmp/pg0_render.jpg` 左上「皮罗特克外传」）。客户端再叠一层只有两条路 —— 和服务端重复画两遍，
 * 或者自己猜字号/换行，而后者正是「气泡框定位不准 + 字体按边框缩放」的根源，已整体废弃。
 */

export const VIVO_APP_ID = '9023957766';
/** 网关签名密钥（来自 com.vivo.aisdk.unifiedauth；见 work/ext/signer.js 的已跑通版本） */
export const VIVO_APP_KEY = 'eORMflYNZwgqlvua';
export const VIVO_BASE = 'https://vivotrans.vivo.com';
export const VIVO_IMG_PATH = '/fy/v2/img';
export const VIVO_TEXT_PATH = '/translation/query';

/** 图片翻译的结果 */
export interface VivoImgResult {
  /** 服务端识别出的源语言（from:'auto' 时才有意义） */
  from?: string;
  /** 目标语言（服务端回填） */
  to?: string;
  requestId?: string;
  /**
   * 服务端重绘好的整图（JPEG）。`render:'true'` 且这页有文字时才有。
   * 为 null 表示「服务端没给图」—— 调用方应保持显示原图，不要换成空白。
   */
  image: Blob | null;
  /** 服务端 text part 里的文本块数（0 = 这页没识别到文字，可据此跳过换图） */
  boxes: number;
}

/** 设备/应用公共参数：com.vivo.aisdk.nmt.e.c.a 补齐的那一组。少一项就是 code=10000。 */
export function vivoCommonParams(): Record<string, string> {
  return {
    imei: 'unknown',
    em: 'unknown',
    model: 'vivo',
    product: 'vivo',
    deviceType: 'phone',
    elapsedtime: '1',
    av: '15960',
    an: '1.5.9.60',
    cs: '0',
    sysVer: '14',
    appVersion: '4060100',
    appVer: '4.6.1.0',
    appPkgName: 'com.vivo.translator',
    netType: 'wifi',
    screensize: '1080x2400',
    userId: 'com.vivo.translator',
    appId: VIVO_APP_ID,
    app: 'com.vivo.translator',
    dataParseVer: '2',
  };
}

/** 10 位 [0-9A-Za-z] 随机串 */
export function vivoNonce(len = 10): string {
  const al = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let s = '';
  for (let i = 0; i < len; i++) s += al[Math.floor(Math.random() * al.length)];
  return s;
}

/**
 * 待签串：6 段用 \n 连接，**第 6 段自身带 3 行**。
 * 与 work/probe_auth_final.py 的 gw() 逐字节一致 —— 改这里必须同步改那边的对照脚本。
 */
export function vivoCanonical(
  method: string,
  uri: string,
  query: string,
  appId: string,
  tsSec: number,
  nonce: string
): string {
  return [
    method,
    uri,
    query,
    appId,
    String(tsSec),
    'x-ai-gateway-app-id:' + appId + '\nx-ai-gateway-timestamp:' + tsSec + '\nx-ai-gateway-nonce:' + nonce,
  ].join('\n');
}

function b64(bytes: ArrayBuffer): string {
  const view = new Uint8Array(bytes);
  let s = '';
  for (let i = 0; i < view.length; i++) s += String.fromCharCode(view[i]);
  return btoa(s);
}

/** 生成网关签名头。ts/nonce 可注入（测试用），默认取当前时间与随机串。 */
export async function vivoGatewayHeaders(
  method: string,
  uri: string,
  opts: { query?: string; tsSec?: number; nonce?: string; appId?: string; appKey?: string } = {}
): Promise<Record<string, string>> {
  const appId = opts.appId ?? VIVO_APP_ID;
  const appKey = opts.appKey ?? VIVO_APP_KEY;
  const ts = opts.tsSec ?? Math.floor(Date.now() / 1000);
  const nonce = opts.nonce ?? vivoNonce(10);

  const canonical = vivoCanonical(method, uri, opts.query ?? '', appId, ts, nonce);
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(appKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(canonical));

  return {
    'X-AI-GATEWAY-APP-ID': appId,
    'X-AI-GATEWAY-TIMESTAMP': String(ts),
    'X-AI-GATEWAY-NONCE': nonce,
    'X-AI-GATEWAY-SIGNED-HEADERS': 'x-ai-gateway-app-id;x-ai-gateway-timestamp;x-ai-gateway-nonce',
    'X-AI-GATEWAY-SIGNATURE': b64(mac),
  };
}

/**
 * 解析 multipart/form-data 响应体（**按字节**，不能用字符串切）。
 *
 * 为什么必须按字节：响应里的 img part 是一张 600KB+ 的 JPEG，用 `res.text()` 先解码会把二进制
 * 拆坏（UTF-8 解码替换字符、边界串偶合），而且体积翻倍。ABK 里是 OkHttp 的 MultipartBody 逐 part 取流，
 * 这里用 Uint8Array.indexOf 找边界，语义一致。
 *
 * 返回值：part 名 → 原始字节。文本 part 用 `textOf()` 转字符串。
 */
export function parseMultipartParts(
  buf: ArrayBuffer | Uint8Array,
  contentType: string | null | undefined
): Record<string, Uint8Array> {
  const out: Record<string, Uint8Array> = {};
  const m = /boundary=([^;]+)/i.exec(contentType ?? '');
  if (!m) return out;
  const boundary = m[1].trim().replace(/^"|"$/g, '');
  if (!boundary) return out;

  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  const CRLF = new Uint8Array([13, 10]);
  const encoder = new TextEncoder();
  // "--boundary"
  const marker = concatBytes(encoder.encode('--'), encoder.encode(boundary));
  // 每段头尾都是 "\r\n--boundary"
  const sep = concatBytes(CRLF, marker);

  let pos = indexOfBytes(bytes, marker, 0);
  while (pos >= 0) {
    let head = pos + marker.length;
    // 结尾分隔符 "--boundary--"
    if (bytes[head] === 45 && bytes[head + 1] === 45) break;
    // 跳过分隔符后的 CRLF
    if (bytes[head] === 13 && bytes[head + 1] === 10) head += 2;

    const headEnd = indexOfBytes(bytes, new Uint8Array([13, 10, 13, 10]), head);
    if (headEnd < 0) break;
    const headText = new TextDecoder().decode(bytes.subarray(head, headEnd));
    const name = /name="([^"]+)"/i.exec(headText)?.[1];

    const bodyStart = headEnd + 4;
    const next = nextDelimiter(bytes, sep, bodyStart);
    const bodyEnd = next < 0 ? bytes.length : next;
    if (name) out[name] = bytes.subarray(bodyStart, bodyEnd);
    if (next < 0) break;
    pos = next + CRLF.length;
  }
  return out;
}

/**
 * 找下一个**真正的**分隔符。
 *
 * 不能只取第一个 "--boundary" 出现处：JPEG 字节里出现边界串的前缀是可能的，而真正的分隔符
 * 后面必须紧跟 CRLF（段间）或 "--"（结尾）。校验这两位可以避免"图片里恰好有一段像边界的数据
 * 就把 600KB 的图截成 100 字节"—— 那种 bug 在线上表现为"图显示成一片灰"，极难定位。
 */
function nextDelimiter(bytes: Uint8Array, sep: Uint8Array, from: number): number {
  let at = indexOfBytes(bytes, sep, from);
  while (at >= 0) {
    const after = at + sep.length;
    const a = bytes[after];
    const b = bytes[after + 1];
    const isEnd = a === 45 && b === 45; // "--忽略"
    const isSep = a === 13 && b === 10; // "\r\n"
    if (isEnd || isSep) return at;
    at = indexOfBytes(bytes, sep, at + 1);
  }
  return -1;
}

function concatBytes(a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(a.length + b.length);
  out.set(a, 0);
  out.set(b, a.length);
  return out;
}

function indexOfBytes(hay: Uint8Array, needle: Uint8Array, from: number): number {
  const n: Uint8Array = needle;
  if (n.length === 0) return from;
  const last = hay.length - n.length;
  outer: for (let i = Math.max(0, from); i <= last; i++) {
    for (let j = 0; j < n.length; j++) {
      if (hay[i + j] !== n[j]) continue outer;
    }
    return i;
  }
  return -1;
}

/** part 字节 → 字符串（仅供 code / message / text 这类文本 part） */
export function textOf(parts: Record<string, Uint8Array>, name: string): string {
  const b = parts[name];
  return b ? new TextDecoder().decode(b) : '';
}

/**
 * 图片翻译：上传一张图，拿回**服务端画好译文的整图**。
 *
 * @param blob 要翻译的图（调用方负责先缩到长边 ≤ maxEdge；vivo 只吃 JPEG）
 * @param opts.render 默认 true。设 false 只取 text part（调试/统计用），此时 image 为 null。
 */
export async function vivoTranslateImage(
  blob: Blob,
  opts: {
    from?: string;
    to?: string;
    requestId?: string;
    fetchImpl?: typeof fetch;
    base?: string;
    /** 要不要服务端把译文画好再回一张整图。默认 true —— 本扩展的排版完全依赖它 */
    render?: boolean;
  } = {}
): Promise<VivoImgResult> {
  const doFetch = opts.fetchImpl ?? fetch;
  const base = opts.base ?? VIVO_BASE;
  const headers = await vivoGatewayHeaders('POST', VIVO_IMG_PATH);

  const params = JSON.stringify({
    ...vivoCommonParams(),
    // 默认 auto：**服务端识别语种**，并把结果回填到响应的 from 里。
    // 写死 ja 会让英文/韩文页原样返回（译文===原文），等于整页不翻 —— 实测踩过
    from: opts.from ?? 'auto',
    to: opts.to ?? 'zh-CHS',
    requestId: opts.requestId ?? String(Date.now()),
    // 注意 key 是 render（不是 isRender / returnImg / imgOverlay，那三个实测无效）
    render: opts.render === false ? 'false' : 'true',
  });

  const fd = new FormData();
  fd.append('params', new Blob([params], { type: 'application/json; charset=utf-8' }));
  fd.append('image', blob, 'image.jpg');

  const res = await doFetch(base + VIVO_IMG_PATH, { method: 'POST', headers, body: fd });
  const parts = parseMultipartParts(await res.arrayBuffer(), res.headers.get('content-type'));
  const code = textOf(parts, 'code');

  if (code !== '0') {
    // message 才是人话（"鉴权失败"/"参数错误"）；msg 在图片端点里从来没出现过，别只报它
    const why = textOf(parts, 'message') || textOf(parts, 'msg');
    const keys = Object.keys(parts).join(',');
    throw new Error('vivo img code=' + (code || '?') + (why ? ' ' + why : '') + ' [' + keys + ']');
  }

  let boxes = 0;
  let from = '';
  let to = '';
  const rawText = textOf(parts, 'text');
  if (rawText) {
    try {
      const j = JSON.parse(rawText) as { result?: unknown[]; from?: string; to?: string };
      boxes = Array.isArray(j.result) ? j.result.length : 0;
      from = String(j.from ?? '');
      to = String(j.to ?? '');
    } catch {
      // text part 不是 JSON 不影响出图：服务端已经画好了，我们只丢诊断字段
    }
  }

  const imgBytes = parts.img;
  // 复制一份到独立的 ArrayBuffer：subarray 共享原缓冲区，直接塞进 Blob 会把整个响应体
  // （含 600KB 的 multipart 头尾）一起挂在这个 Blob 上，内存与序列化都不划算
  const image =
    imgBytes && imgBytes.length > 8
      ? new Blob([new Uint8Array(imgBytes).buffer], { type: 'image/jpeg' })
      : null;

  return {
    image,
    boxes,
    from: from || undefined,
    to: to || undefined,
    requestId: textOf(parts, 'requestId') || undefined,
  };
}

/**
 * 文本翻译（多行一次翻完）。
 *
 * 注意 from 的词表与图片端点**不一样**：文本端点实测用 `en2zh` 这类 "xx2yy"，
 * 图片端点用 `en` / `ja`。这个端点的 from 语义尚未完全摸清（见开发文档 R1），
 * 所以默认交给调用方传，本函数不猜。
 */
export async function vivoTranslateText(
  lines: string[],
  opts: { from?: string; to?: string; requestId?: string; fetchImpl?: typeof fetch; base?: string } = {}
): Promise<string[]> {
  const doFetch = opts.fetchImpl ?? fetch;
  const base = opts.base ?? VIVO_BASE;

  const form = new URLSearchParams({
    ...vivoCommonParams(),
    from: opts.from ?? 'en2zh',
    to: opts.to ?? 'zh-CHS',
    requestId: opts.requestId ?? String(Date.now()),
    text: lines.join('\n'),
  });

  const res = await doFetch(base + VIVO_TEXT_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
  });
  const json = (await res.json()) as { code?: number; data?: { translation?: string } };
  if (json.code !== 0) throw new Error('vivo text code=' + json.code);
  const out = String(json.data?.translation ?? '').split('\n');
  // 服务端可能回少于请求行；不足的位置给空串，保证下标与入参一致
  while (out.length < lines.length) out.push('');
  return out;
}
