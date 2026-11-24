/**
 * OAuth2 授权码流 + PKCE（S256）的公共部分，OneDrive 与 Google Drive 共用。
 *
 * 为什么非要 PKCE：MV3 里没有安全的 client_secret（打进包里的密钥等于公开），
 * 无 secret 的 code 流只有 PKCE 能挡住授权码被中途截走。
 * `code_verifier` 与 `state` 一起存进 `sync:meta.creds`：SW 随时可能被回收，
 * 只放内存会在「用户还停在授权页」时丢掉。
 */
import { SyncError } from './types';

export interface OAuthToken {
  accessToken: string;
  /** 两家都是「刷新时可能换新」，所以每次都写回 */
  refreshToken: string;
  /** 过期时间戳（ms） */
  expiresAt: number;
}

function b64url(bytes: Uint8Array): string {
  let latin1 = '';
  for (const b of bytes) latin1 += String.fromCharCode(b);
  return btoa(latin1).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** 43–128 位 `[A-Za-z0-9-._~]`；32 字节随机数经 base64url 正好 43 位 */
export function randomVerifier(): string {
  return b64url(crypto.getRandomValues(new Uint8Array(32)));
}

/** S256：BASE64URL(SHA256(verifier))，无 padding */
export async function challengeOf(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  return b64url(new Uint8Array(digest));
}

export function randomState(): string {
  return b64url(crypto.getRandomValues(new Uint8Array(12)));
}

/** 换 token / 刷新 token 共用。token 端点的 4xx 只可能是授权码或凭据问题，一律 AUTH。 */
export async function tokenFromForm(url: string, form: Record<string, string>, what: string): Promise<OAuthToken> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      cache: 'no-store',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(form).toString(),
    });
  } catch (e) {
    throw new SyncError('NETWORK', `${what}：连不上授权服务器（${e instanceof Error ? e.message : String(e)}）`);
  }
  const json = (await res.json().catch(() => null)) as
    | { access_token?: string; refresh_token?: string; expires_in?: number; error?: string; error_description?: string }
    | null;
  if (!json?.access_token) {
    const why = json?.error_description || json?.error || `HTTP ${res.status}`;
    throw new SyncError('AUTH', `${what}失败：${why}`);
  }
  return {
    accessToken: json.access_token,
    refreshToken: json.refresh_token ?? '',
    // 两家都会给 expires_in；兜底按 1 小时
    expiresAt: Date.now() + (Number(json.expires_in) || 3600) * 1000,
  };
}
