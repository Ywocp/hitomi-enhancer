/**
 * OneDrive 后端（Microsoft Graph）。
 *
 * 三条硬约束：
 * 1. **必须带 `offline_access`**，否则只拿到 1 小时的 access_token，用户每天都得重新授权。
 * 2. 根是 `special/approot`（应用私有目录）：只申请 `Files.ReadWrite.AppFolder` 就能读写，
 *    碰不到用户其它文件 —— 这是让用户敢点「授权」的关键。
 * 3. 条件写靠 `If-Match` + `eTag`；412 一律当 CONFLICT 交给编排层重放。
 *    别用 `@microsoft.graph.conflictBehavior`，那个只在「新建」时生效，覆盖写不看它。
 */
import { isSyncDoc, type SyncDoc } from '../sync';
import type { DictPayload } from '../types';
import {
  DICT_FILE_NAME,
  SYNC_DIR_NAME,
  SYNC_FILE_NAME,
  SyncError,
  isSyncError,
  type PullResult,
  type PushResult,
  type RemoteProvider,
} from './types';
import { tokenFromForm, type OAuthToken } from './oauth';

const AUTHORIZE = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize';
const TOKEN = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';
const GRAPH = 'https://graph.microsoft.com/v1.0/me/drive/special/approot';
/** approot 下再套一层目录，和其它后端保持同样的路径语义 */
const DIR = `:/${SYNC_DIR_NAME}`;

export const ONEDRIVE_SCOPE = 'Files.ReadWrite.AppFolder offline_access';

export interface OnedriveConfig {
  clientId: string;
  accessToken: string;
  refreshToken: string;
  /** 过期时间戳（ms） */
  expiresAt: number;
}

export type OnedriveTokenSink = (next: OAuthToken) => Promise<void>;

/**
 * 授权地址。手动拼而不是用 URLSearchParams：它把空格编成 `+`，
 * 而 scope 里必须有空格分隔两项，个别租户的登录页不认 `+`。
 */
export function onedriveAuthorizeUrl(clientId: string, redirectUri: string, state: string, challenge: string): string {
  const p = [
    `client_id=${encodeURIComponent(clientId)}`,
    'response_type=code',
    `redirect_uri=${encodeURIComponent(redirectUri)}`,
    'response_mode=query',
    `scope=${encodeURIComponent(ONEDRIVE_SCOPE)}`,
    `state=${encodeURIComponent(state)}`,
    `code_challenge=${encodeURIComponent(challenge)}`,
    'code_challenge_method=S256',
  ];
  return `${AUTHORIZE}?${p.join('&')}`;
}

export function onedriveExchangeCode(clientId: string, code: string, redirectUri: string, verifier: string): Promise<OAuthToken> {
  return tokenFromForm(
    TOKEN,
    { grant_type: 'authorization_code', code, client_id: clientId, redirect_uri: redirectUri, code_verifier: verifier },
    '用授权码换 token'
  );
}

function refreshToken(clientId: string, refresh: string): Promise<OAuthToken> {
  return tokenFromForm(TOKEN, { grant_type: 'refresh_token', refresh_token: refresh, client_id: clientId, scope: ONEDRIVE_SCOPE }, '刷新 token');
}

/** 把 Graph 的状态码翻译成 SyncError（412/409 是并发，401 是凭据，别混成一个「失败」） */
function expect(res: Response, okList: number[], what: string): void {
  if (okList.includes(res.status)) return;
  if (res.status === 401) throw new SyncError('AUTH', `${what}：授权已失效（HTTP 401），请重新授权`);
  if (res.status === 403) throw new SyncError('AUTH', `${what}：没有权限（HTTP 403），确认应用已获得 Files.ReadWrite.AppFolder`);
  if (res.status === 404) throw new SyncError('NOT_FOUND', `${what}：不存在（HTTP 404）`);
  if (res.status === 409) throw new SyncError('CONFLICT', `${what}：资源已存在（HTTP 409）`);
  if (res.status === 412) throw new SyncError('CONFLICT', `${what}：条件写失败，云端已被其它设备改写（HTTP 412）`);
  if (res.status === 429) throw new SyncError('NETWORK', `${what}：被限流（HTTP 429），稍后自动重试`);
  if (res.status >= 500) throw new SyncError('SERVER', `${what}：OneDrive 服务端错误（HTTP ${res.status}）`);
  throw new SyncError('SERVER', `${what}：HTTP ${res.status}`);
}

export function createOnedriveProvider(cfg: OnedriveConfig, sink: OnedriveTokenSink): RemoteProvider {
  let access = cfg.accessToken;
  let refresh = cfg.refreshToken;
  let expiresAt = cfg.expiresAt;

  /** 刷新成功后立刻写回：SW 随时会被回收，只更新内存等于没更新 */
  async function doRefresh(): Promise<void> {
    if (!refresh) throw new SyncError('AUTH', '没有 refresh_token，需要重新授权 OneDrive');
    const next = await refreshToken(cfg.clientId, refresh);
    access = next.accessToken;
    // 微软「可能」换发 refresh_token；没回就沿用旧的
    refresh = next.refreshToken || refresh;
    expiresAt = next.expiresAt;
    try {
      await sink({ accessToken: access, refreshToken: refresh, expiresAt });
    } catch (e) {
      throw new SyncError('AUTH', `新 token 已签发但写回本机失败（${e instanceof Error ? e.message : String(e)}），请重新授权`);
    }
  }

  /** 统一出口：快到点先刷；401 时强刷一次再试 */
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
        `连不上 graph.microsoft.com（${e instanceof Error ? e.message : String(e)}）。先去设置页「保存配置」授权该域名，并确认扩展有 identity 权限。`
      );
    }
    if (res.status === 401 && !retried) {
      await doRefresh();
      return call(url, init, true);
    }
    return res;
  }

  const fileUrl = (name: string) => `${GRAPH}${DIR}/${name}`;
  const contentUrl = (name: string) => `${fileUrl(name)}:/content`;

  /** 建目录。已存在返回 409，这是正常情况 */
  async function ensureDir(): Promise<void> {
    const res = await call(`${GRAPH}${DIR}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: SYNC_DIR_NAME, folder: {} }),
    });
    if (res.status === 409) return;
    expect(res, [200, 201], '创建应用私有目录');
  }

  interface Item {
    id?: string;
    eTag?: string;
    size?: number;
    lastModifiedDateTime?: string;
  }

  /** 只取元数据：`eTag` 在 content 下载的重定向里拿不到，条件写必须要它 */
  async function meta(name: string): Promise<Item | null> {
    const res = await call(`${fileUrl(name)}?$select=id,eTag,size,lastModifiedDateTime`);
    if (res.status === 404) return null;
    expect(res, [200], `读取 ${name} 元数据`);
    return (await res.json().catch(() => null)) as Item | null;
  }

  async function readJson(name: string): Promise<string | null> {
    const res = await call(contentUrl(name));
    if (res.status === 404) return null;
    expect(res, [200], `下载 ${name}`);
    return res.text();
  }

  async function writeJson(name: string, body: string, ifMatch?: string): Promise<Item> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (ifMatch) headers['If-Match'] = ifMatch;
    const res = await call(contentUrl(name), { method: 'PUT', headers, body });
    if (res.status === 404 && ifMatch) {
      // 带 If-Match 写一个不存在的文件：Graph 有时回 404 而不是 412，语义同样是「基线没了」
      throw new SyncError('CONFLICT', `写入 ${name}：上次看到的版本已经不在了`);
    }
    expect(res, [200, 201], `写入 ${name}`);
    return (await res.json().catch(() => null)) as Item;
  }

  return {
    id: 'onedrive',
    label: 'OneDrive（Microsoft Graph）',
    needsAuth: true,

    async test() {
      if (!cfg.clientId.trim()) return { ok: false, detail: '还没填 Azure 应用的 client_id' };
      if (!access) return { ok: false, detail: '还没授权，请点「授权并连接」' };
      try {
        // approot 只有拿到 AppFolder 权限才存在，用它探活正好验证了 scope 对不对
        const res = await call(`${GRAPH}?$select=id,name`);
        if (res.status === 401) return { ok: false, detail: 'access_token 已失效，请重新授权' };
        if (res.status === 403) return { ok: false, detail: '没有 Files.ReadWrite.AppFolder 权限，检查 Azure 应用的重定向 URI 与 scope' };
        if (res.status === 404) return { ok: false, detail: '这个账号拿不到应用私有目录，确认授权时用的是 OneDrive 个人版 / 商业版账号' };
        if (!res.ok) return { ok: false, detail: `HTTP ${res.status}` };
        const j = (await res.json().catch(() => null)) as { name?: string } | null;
        return { ok: true, detail: `已连接：${j?.name ?? 'approot'}` };
      } catch (e) {
        return { ok: false, detail: isSyncError(e) ? e.message : e instanceof Error ? e.message : String(e) };
      }
    },

    async pull(): Promise<PullResult> {
      const item = await meta(SYNC_FILE_NAME);
      if (!item) return { doc: null, etag: '', updatedAt: 0 };
      const text = await readJson(SYNC_FILE_NAME);
      if (text === null) return { doc: null, etag: '', updatedAt: 0 };
      let raw: unknown;
      try {
        raw = JSON.parse(text);
      } catch {
        throw new SyncError('SERVER', '云端 sync.json 不是合法 JSON，已暂停同步以免覆盖本地');
      }
      if (!isSyncDoc(raw)) throw new SyncError('SERVER', '云端 sync.json 不是本扩展的数据，已暂停同步以免覆盖本地');
      const doc = raw as SyncDoc;
      const mtime = Date.parse(item.lastModifiedDateTime ?? '') || 0;
      return { doc, etag: item.eTag ?? '', updatedAt: doc.updatedAt || mtime };
    },

    async push(doc: SyncDoc, ifMatch?: string): Promise<PushResult> {
      await ensureDir();
      const item = await writeJson(SYNC_FILE_NAME, JSON.stringify(doc), ifMatch);
      const mtime = Date.parse(item?.lastModifiedDateTime ?? '') || 0;
      return { etag: item?.eTag ?? '', updatedAt: doc.updatedAt || mtime };
    },

    async remove(): Promise<void> {
      // 目录留着：下次连接还要用，删了反而要多一次建目录的往返
      const res = await call(fileUrl(SYNC_FILE_NAME), { method: 'DELETE' });
      if (res.status === 404) return;
      expect(res, [200, 204], '删除云端 sync.json');
    },

    // 词库走同一个目录。与 WebDAV 一样**不做完整性校验**：2.76 MB 的 parse 交给消费方
    async pullDict(): Promise<DictPayload | null> {
      const item = await meta(DICT_FILE_NAME);
      if (!item) return null;
      const text = await readJson(DICT_FILE_NAME);
      if (text === null) return null;
      try {
        const obj = JSON.parse(text) as DictPayload;
        return obj && typeof obj === 'object' && obj.m ? obj : null;
      } catch {
        // 云端那份坏了：当没有，别让词库把整轮同步拖挂
        return null;
      }
    },

    async pushDict(dict: DictPayload): Promise<void> {
      await ensureDir();
      await writeJson(DICT_FILE_NAME, JSON.stringify(dict));
    },
  };
}
