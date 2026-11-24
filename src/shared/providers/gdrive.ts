/**
 * Google Drive 后端。
 *
 * 三条硬约束：
 * 1. **只用 `drive.appdata` scope**。它是「非敏感」scope，不需要 Google 的安全评估；
 *    换成 `drive.file` / `drive` 就要走隐私政策审核，小项目过不了。代价是文件对用户不可见，
 *    卸载应用才会清空 —— 对同步场景正好。
 * 2. Drive **没有可用的条件写**：`If-Match` 只对 metadata 更新生效，对内容 PATCH 不设防。
 *    所以自己拼一个 `etag = id:modifiedTime:size`，推之前先 `files.get` 重算，对不上就 CONFLICT。
 *    这是「乐观锁」，窗口期内仍可能双写，但比不设防强得多。
 * 3. 内容走 `uploadType=media`，新建走 `multipart/related`。不要手写 boundary 之外再去拼两段
 *    独立请求 —— 先建空文件再传内容，中途失败会留下一个 0 字节的 sync.json。
 */
import { isSyncDoc, type SyncDoc } from '../sync';
import type { DictPayload } from '../types';
import {
  DICT_FILE_NAME,
  SYNC_FILE_NAME,
  SyncError,
  isSyncError,
  type PullResult,
  type PushResult,
  type RemoteProvider,
} from './types';
import { tokenFromForm, type OAuthToken } from './oauth';

const AUTHORIZE = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN = 'https://oauth2.googleapis.com/token';
const DRIVE = 'https://www.googleapis.com/drive/v3/files';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
export const GDRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';

export interface GdriveConfig {
  clientId: string;
  accessToken: string;
  refreshToken: string;
  /** 过期时间戳（ms） */
  expiresAt: number;
}

export type GdriveTokenSink = (next: OAuthToken) => Promise<void>;

export function gdriveAuthorizeUrl(clientId: string, redirectUri: string, state: string, challenge: string): string {
  const q = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: GDRIVE_SCOPE,
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    // 不加 access_type=offline 拿不到 refresh_token；不加 prompt=consent，二次授权不会再发
    access_type: 'offline',
    prompt: 'consent',
    include_granted_scopes: 'true',
  });
  return `${AUTHORIZE}?${q.toString()}`;
}

export function gdriveExchangeCode(clientId: string, code: string, redirectUri: string, verifier: string): Promise<OAuthToken> {
  return tokenFromForm(
    TOKEN,
    { grant_type: 'authorization_code', code, client_id: clientId, redirect_uri: redirectUri, code_verifier: verifier },
    '用授权码换 token'
  );
}

function refreshAccessToken(clientId: string, refresh: string): Promise<OAuthToken> {
  return tokenFromForm(TOKEN, { grant_type: 'refresh_token', refresh_token: refresh, client_id: clientId }, '刷新 token');
}

function expect(res: Response, okList: number[], what: string): void {
  if (okList.includes(res.status)) return;
  if (res.status === 401) throw new SyncError('AUTH', `${what}：授权已失效（HTTP 401），请重新授权`);
  if (res.status === 403) throw new SyncError('AUTH', `${what}：没有 drive.appdata 权限（HTTP 403），检查授权时是否勾选`);
  if (res.status === 404) throw new SyncError('NOT_FOUND', `${what}：文件不存在（HTTP 404）`);
  if (res.status === 412) throw new SyncError('CONFLICT', `${what}：云端已被其它设备改写（HTTP 412）`);
  if (res.status === 429) throw new SyncError('NETWORK', `${what}：被限流（HTTP 429），稍后自动重试`);
  if (res.status >= 500) throw new SyncError('SERVER', `${what}：Google Drive 服务端错误（HTTP ${res.status}）`);
  throw new SyncError('SERVER', `${what}：HTTP ${res.status}`);
}

interface FileMeta {
  id: string;
  name?: string;
  modifiedTime?: string;
  size?: string;
}

/** 复合 etag：Drive 不给稳定 ETag，用「id + 修改时间 + 大小」近似「这一版」 */
function etagOf(f: FileMeta): string {
  return `${f.id}:${f.modifiedTime ?? ''}:${f.size ?? '0'}`;
}

export function createGdriveProvider(cfg: GdriveConfig, sink: GdriveTokenSink): RemoteProvider {
  let access = cfg.accessToken;
  let refresh = cfg.refreshToken;
  let expiresAt = cfg.expiresAt;

  async function doRefresh(): Promise<void> {
    if (!refresh) throw new SyncError('AUTH', '没有 refresh_token，需要重新授权 Google Drive');
    const next = await refreshAccessToken(cfg.clientId, refresh);
    access = next.accessToken;
    // Google 刷新时不回新的 refresh_token，沿用旧的
    refresh = next.refreshToken || refresh;
    expiresAt = next.expiresAt;
    try {
      await sink({ accessToken: access, refreshToken: refresh, expiresAt });
    } catch (e) {
      throw new SyncError('AUTH', `新 token 已签发但写回本机失败（${e instanceof Error ? e.message : String(e)}），请重新授权`);
    }
  }

  async function call(url: string, init: RequestInit = {}, retried = false): Promise<Response> {
    if (expiresAt && Date.now() > expiresAt - 120_000) await doRefresh();
    let res: Response;
    try {
      res = await fetch(url, {
        ...init,
        cache: 'no-store',
        credentials: 'omit',
        headers: { Authorization: `Bearer ${access}`, ...(init.headers as Record<string, string> | undefined) },
      });
    } catch (e) {
      throw new SyncError(
        'NETWORK',
        `连不上 www.googleapis.com（${e instanceof Error ? e.message : String(e)}）。先去设置页「保存配置」授权该域名。`
      );
    }
    if (res.status === 401 && !retried) {
      await doRefresh();
      return call(url, init, true);
    }
    return res;
  }

  /** 在 appDataFolder 里按名字找文件；同名只有一份（由我们自己保证不重复建） */
  async function find(name: string): Promise<FileMeta | null> {
    const q = new URLSearchParams({
      spaces: 'appDataFolder',
      q: `name='${name}'`,
      fields: 'files(id,name,modifiedTime,size)',
      pageSize: '1',
    });
    const res = await call(`${DRIVE}?${q.toString()}`);
    expect(res, [200], `查找 ${name}`);
    const j = (await res.json().catch(() => null)) as { files?: FileMeta[] } | null;
    return j?.files?.[0] ?? null;
  }

  async function download(id: string): Promise<string> {
    const res = await call(`${DRIVE}/${encodeURIComponent(id)}?alt=media`);
    if (res.status === 404) throw new SyncError('NOT_FOUND', '下载：文件已被删除');
    expect(res, [200], '下载云端文件');
    return res.text();
  }

  async function getMeta(id: string): Promise<FileMeta | null> {
    const res = await call(`${DRIVE}/${encodeURIComponent(id)}?fields=id,name,modifiedTime,size`);
    if (res.status === 404) return null;
    expect(res, [200], '读取文件元数据');
    return (await res.json().catch(() => null)) as FileMeta | null;
  }

  /** 新建：元数据与内容同一次 multipart 请求落地，不会留下 0 字节的中途文件 */
  async function create(name: string, body: string): Promise<FileMeta> {
    const boundary = `he${Math.random().toString(36).slice(2)}`;
    const meta = JSON.stringify({ name, parents: ['appDataFolder'] });
    const payload =
      `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
      meta +
      `\r\n--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
      body +
      `\r\n--${boundary}--`;
    const res = await call(`${UPLOAD}?uploadType=multipart&fields=id,name,modifiedTime,size`, {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body: payload,
    });
    expect(res, [200, 201], `创建 ${name}`);
    const j = (await res.json().catch(() => null)) as FileMeta | null;
    if (!j?.id) throw new SyncError('SERVER', `创建 ${name}：响应里没有 id`);
    return j;
  }

  /** 覆盖内容。media upload 的响应不带 modifiedTime 时再 get 一次，否则下一次条件写会拿旧 etag */
  async function update(id: string, body: string, ifMatch?: string): Promise<FileMeta> {
    if (ifMatch) {
      const cur = await getMeta(id);
      if (!cur) throw new SyncError('CONFLICT', '云端文件已被删除，本轮放弃写入');
      if (etagOf(cur) !== ifMatch) throw new SyncError('CONFLICT', '云端文件已被其它设备更新，本轮放弃写入');
    }
    const res = await call(`${UPLOAD}/${encodeURIComponent(id)}?uploadType=media&fields=id,modifiedTime,size`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    if (res.status === 404) throw new SyncError('CONFLICT', '云端文件已被删除，本轮放弃写入');
    expect(res, [200], '更新云端文件');
    const j = (await res.json().catch(() => null)) as FileMeta | null;
    return j?.modifiedTime ? j : ((await getMeta(id)) ?? { id });
  }

  /** 有就更新、没有就新建 */
  async function writeFile(name: string, body: string, ifMatch?: string): Promise<FileMeta> {
    const cur = await find(name);
    // 带着 ifMatch 来写、文件却不见了：说明基线被别的设备删掉了，交给编排层重放，不要凭空重建
    if (!cur && ifMatch) throw new SyncError('CONFLICT', '云端文件已被删除，本轮放弃写入');
    if (!cur) return create(name, body);
    return update(cur.id, body, ifMatch);
  }

  return {
    id: 'gdrive',
    label: 'Google Drive',
    needsAuth: true,

    async test() {
      if (!cfg.clientId.trim()) return { ok: false, detail: '还没填 Google Cloud 的 client_id' };
      if (!access) return { ok: false, detail: '还没授权，请点「授权并连接」' };
      try {
        const q = new URLSearchParams({ spaces: 'appDataFolder', pageSize: '1', fields: 'files(id)' });
        const res = await call(`${DRIVE}?${q.toString()}`);
        if (res.status === 401) return { ok: false, detail: 'access_token 已失效，请重新授权' };
        if (res.status === 403) {
          return { ok: false, detail: '没有 drive.appdata 权限：重新授权时请勾选，且 OAuth 客户端类型必须是「Web 应用」' };
        }
        if (!res.ok) return { ok: false, detail: `HTTP ${res.status}` };
        return { ok: true, detail: '已连接 Google Drive（数据在 appDataFolder，你在网盘里看不到）' };
      } catch (e) {
        return { ok: false, detail: isSyncError(e) ? e.message : e instanceof Error ? e.message : String(e) };
      }
    },

    async pull(): Promise<PullResult> {
      const f = await find(SYNC_FILE_NAME);
      if (!f) return { doc: null, etag: '', updatedAt: 0 };
      const text = await download(f.id);
      let raw: unknown;
      try {
        raw = JSON.parse(text);
      } catch {
        throw new SyncError('SERVER', '云端 sync.json 不是合法 JSON，已暂停同步以免覆盖本地');
      }
      if (!isSyncDoc(raw)) throw new SyncError('SERVER', '云端 sync.json 不是本扩展的数据，已暂停同步以免覆盖本地');
      const doc = raw as SyncDoc;
      const mtime = Date.parse(f.modifiedTime ?? '') || 0;
      return { doc, etag: etagOf(f), updatedAt: doc.updatedAt || mtime };
    },

    async push(doc: SyncDoc, ifMatch?: string): Promise<PushResult> {
      const f = await writeFile(SYNC_FILE_NAME, JSON.stringify(doc), ifMatch);
      const mtime = Date.parse(f.modifiedTime ?? '') || 0;
      return { etag: etagOf(f), updatedAt: doc.updatedAt || mtime };
    },

    async remove(): Promise<void> {
      const f = await find(SYNC_FILE_NAME);
      if (!f) return;
      const res = await call(`${DRIVE}/${encodeURIComponent(f.id)}`, { method: 'DELETE' });
      if (res.status === 404) return;
      expect(res, [200, 204], '删除云端 sync.json');
    },

    async pullDict(): Promise<DictPayload | null> {
      const f = await find(DICT_FILE_NAME);
      if (!f) return null;
      // 找到到下载之间被删掉（另一台设备正在清空）：当没有，别抛
      const text = await download(f.id).catch(() => '');
      try {
        const obj = JSON.parse(text) as DictPayload;
        return obj && typeof obj === 'object' && obj.m ? obj : null;
      } catch {
        // 云端那份坏了：当没有，别让词库把整轮同步拖挂
        return null;
      }
    },

    async pushDict(dict: DictPayload): Promise<void> {
      await writeFile(DICT_FILE_NAME, JSON.stringify(dict));
    },
  };
}
