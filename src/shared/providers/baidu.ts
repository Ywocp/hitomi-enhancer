/**
 * 百度网盘后端（**实验性**）。
 *
 * 为什么标实验性（都是官方文档的硬约束，不是实现偷懒）：
 *  - 上传权限要**单独申请**，且需实名 + 应用上线审核；未开通时接口返回
 *    `31024 没有申请上传权限`。普通用户开箱用不了，只有愿意自建应用的能跑。
 *  - `access_token` 30 天有效，但 **`refresh_token` 是一次性的**：用过即失效，
 *    下次必须用「上一次刷新响应里的新 refresh_token」。所以刷新后必须**原子地**
 *    写回存储——中途失败就会把用户踢下线，要求重新授权。
 *  - 上传域名必须走「获取上传域名」接口动态取，不能写死。
 *  - 只允许写 `/apps/<应用名>/` 目录，且路径要 URL 编码。
 *
 * 因此这里的失败处理比其它后端更保守：任何「可能是权限没配」的情况都直说，
 * 并提示改用 WebDAV，而不是假装能修。
 */
import { isSyncDoc, type SyncDoc } from '../sync';
import {
  SYNC_DIR_NAME,
  SYNC_FILE_NAME,
  SyncError,
  isSyncError,
  type PullResult,
  type PushResult,
  type RemoteProvider,
} from './types';

const OAUTH_AUTHORIZE = 'https://openapi.baidu.com/oauth/2.0/authorize';
const OAUTH_TOKEN = 'https://openapi.baidu.com/oauth/2.0/token';
const XPAN_FILE = 'https://pan.baidu.com/rest/2.0/xpan/file';
const UPLOAD_HOST_API = 'https://pan.baidu.com/api/getuploadhost';

export interface BaiduConfig {
  /** 应用 AppKey */
  appKey: string;
  /** 应用 SecretKey（只存本机） */
  secretKey: string;
  accessToken: string;
  refreshToken: string;
  /** token 过期时间戳（ms） */
  expiresAt: number;
  /** 应用名（上传路径 /apps/<应用名>/），默认用目录名 */
  appName: string;
}

/** 刷新回调：编排层据此把新 token 原子写回存储 */
export type BaiduTokenSink = (next: { accessToken: string; refreshToken: string; expiresAt: number }) => Promise<void>;

function apiErr(json: unknown): string | null {
  const o = json as { errno?: number; error?: string; error_description?: string } | null;
  if (!o) return null;
  if (typeof o.error === 'string') return `${o.error}${o.error_description ? `：${o.error_description}` : ''}`;
  if (typeof o.errno === 'number' && o.errno !== 0) return `errno ${o.errno}${o.errno === 31024 ? '（没有申请上传权限）' : ''}`;
  return null;
}

function errnoHint(errno: number): string {
  switch (errno) {
    case -6:
      return 'access_token 无效或已过期';
    case 31024:
      return '应用没有上传权限，需在百度开放平台单独申请（这也是本后端标「实验性」的原因）';
    case 31061:
      return '文件已存在';
    case 31064:
      return '上传路径错误（只能写在 /apps/<应用名>/ 下）';
    case 31066:
      return '文件不存在';
    default:
      return `errno ${errno}`;
  }
}

export function baiduAuthorizeUrl(cfg: BaiduConfig, redirectUri: string, state: string): string {
  const q = new URLSearchParams({
    response_type: 'code',
    client_id: cfg.appKey,
    redirect_uri: redirectUri,
    scope: 'basic,netdisk',
    state,
  });
  return `${OAUTH_AUTHORIZE}?${q.toString()}`;
}

/** 把授权码换成 token（code 10 分钟有效且只能用一次） */
export async function baiduExchangeCode(
  appKey: string,
  secretKey: string,
  code: string,
  redirectUri: string
): Promise<{ accessToken: string; refreshToken: string; expiresAt: number }> {
  const q = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    client_id: appKey,
    client_secret: secretKey,
    redirect_uri: redirectUri,
  });
  const res = await fetch(`${OAUTH_TOKEN}?${q.toString()}`, { method: 'GET', cache: 'no-store', credentials: 'omit' });
  const json = (await res.json().catch(() => null)) as
    | { access_token?: string; refresh_token?: string; expires_in?: number; errno?: number; error?: string; error_description?: string }
    | null;
  const err = apiErr(json);
  if (err || !json?.access_token) throw new SyncError('AUTH', `换取 token 失败：${err ?? '响应缺少 access_token'}`);
  return {
    accessToken: json.access_token,
    refreshToken: json.refresh_token ?? '',
    expiresAt: Date.now() + (Number(json.expires_in) || 2592000) * 1000,
  };
}

export function createBaiduProvider(cfg: BaiduConfig, sink: BaiduTokenSink): RemoteProvider {
  /** 内存里的最新 token；刷新后立刻更新，避免同一轮里重复刷新把 refresh_token 用掉 */
  let access = cfg.accessToken;
  let refresh = cfg.refreshToken;
  let expiresAt = cfg.expiresAt;

  const dirPath = () => `/apps/${cfg.appName || SYNC_DIR_NAME}/`;
  const filePath = () => `${dirPath()}${SYNC_FILE_NAME}`;

  /**
   * 一次性 refresh_token：必须原子写回。刷新成功但写回失败时抛 AUTH，
   * 因为内存里的新 token 已经生效、存储里的旧 token 已作废，继续用会一直 401。
   */
  async function doRefresh(): Promise<void> {
    if (!refresh) throw new SyncError('AUTH', '没有 refresh_token，需要重新授权');
    const q = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refresh,
      client_id: cfg.appKey,
      client_secret: cfg.secretKey,
    });
    const res = await fetch(`${OAUTH_TOKEN}?${q.toString()}`, { method: 'GET', cache: 'no-store', credentials: 'omit' });
    const json = (await res.json().catch(() => null)) as
      | { access_token?: string; refresh_token?: string; expires_in?: number; errno?: number; error?: string; error_description?: string }
      | null;
    const err = apiErr(json);
    if (err || !json?.access_token) throw new SyncError('AUTH', `刷新 token 失败：${err ?? '响应缺少 access_token'}`);
    const next = {
      accessToken: json.access_token,
      // 百度「一定会」回新的 refresh_token；真没回就保留旧的（虽然大概率已失效）
      refreshToken: json.refresh_token ?? refresh,
      expiresAt: Date.now() + (Number(json.expires_in) || 2592000) * 1000,
    };
    access = next.accessToken;
    refresh = next.refreshToken;
    expiresAt = next.expiresAt;
    try {
      await sink(next);
    } catch (e) {
      throw new SyncError(
        'AUTH',
        `新 token 已签发但写回本机存储失败（${e instanceof Error ? e.message : String(e)}），请重新授权百度网盘`
      );
    }
  }

  /** 统一入口：token 快过期先刷，401 时再刷一次 */
  async function apiOnce(url: string, init: RequestInit = {}): Promise<Response> {
    if (expiresAt && Date.now() > expiresAt - 60_000) await doRefresh();
    try {
      return await fetch(url, { ...init, cache: 'no-store', credentials: 'omit' });
    } catch (e) {
      throw new SyncError('NETWORK', e instanceof Error ? e.message : String(e));
    }
  }

  async function api(url: string, init: RequestInit = {}): Promise<Response> {
    let res = await apiOnce(url, init);
    if (res.status === 401 || res.status === 403) {
      // token 被服务端提前判定失效（例如在别处刷新过）→ 强制刷一次再试
      await doRefresh();
      res = await apiOnce(url, init);
    }
    if (res.status >= 500) throw new SyncError('SERVER', `百度服务端错误（HTTP ${res.status}）`);
    return res;
  }

  async function listDir(): Promise<Array<{ fs_id: number; path: string; size: number; mtime: number }>> {
    const q = new URLSearchParams({ method: 'list', dir: dirPath(), access_token: access });
    const res = await api(`${XPAN_FILE}?${q.toString()}`);
    const json = (await res.json().catch(() => null)) as
      | { errno?: number; list?: Array<{ fs_id: number; path: string; size: number; server_mtime: number }> }
      | null;
    if (!json) throw new SyncError('SERVER', '列目录：响应不是 JSON');
    if (json.errno === 31066 || json.errno === -9) return []; // 目录不存在 / 路径不存在
    if (json.errno !== 0 && typeof json.errno === 'number') throw new SyncError('SERVER', `列目录：${errnoHint(json.errno)}`);
    return (json.list ?? []).map((f) => ({ fs_id: f.fs_id, path: f.path, size: f.size, mtime: f.server_mtime }));
  }

  /** 上传域名必须动态取 */
  async function uploadHost(): Promise<string> {
    const q = new URLSearchParams({ access_token: access });
    const res = await api(`${UPLOAD_HOST_API}?${q.toString()}`).catch(() => null);
    if (res?.ok) {
      const json = (await res.json().catch(() => null)) as
        | { errno?: number; servers?: Array<{ server?: string }> }
        | null;
      const server = json?.servers?.[0]?.server;
      if (server) return server.replace(/^https?:\/\//, '');
    }
    return 'd.pcs.baidu.com';
  }

  return {
    id: 'baidu',
    label: '百度网盘（实验性）',
    needsAuth: true,

    async test() {
      if (!cfg.appKey.trim()) return { ok: false, detail: '还没填 AppKey' };
      if (!access) return { ok: false, detail: '还没授权，请点「连接」完成授权' };
      try {
        const q = new URLSearchParams({ method: 'uinfo', access_token: access });
        const res = await api(`https://pan.baidu.com/rest/2.0/xpan/nas?${q.toString()}`);
        const json = (await res.json().catch(() => null)) as { errno?: number; baidu_name?: string } | null;
        if (json?.errno === 0) return { ok: true, detail: `已连接：${json.baidu_name ?? '未知账号'}` };
        if (json?.errno === -6) return { ok: false, detail: 'access_token 已失效，请重新授权' };
        return { ok: false, detail: `HTTP ${res.status}${json?.errno ? `，${errnoHint(json.errno)}` : ''}` };
      } catch (e) {
        return { ok: false, detail: isSyncError(e) ? e.message : String(e) };
      }
    },

    async pull(): Promise<PullResult> {
      const files = await listDir();
      const target = files.find((f) => f.path === filePath());
      if (!target) return { doc: null, etag: '', updatedAt: 0 };

      // 文档很小（< 100KB），拿 dlink 直接 GET 比走 PCS 下载接口更简单
      const metaRes = await api(
        `https://pan.baidu.com/rest/2.0/xpan/multimedia?method=filemetas&dlink=1&fsids=[${target.fs_id}]&access_token=${access}`
      );
      const metaJson = (await metaRes.json().catch(() => null)) as
        | { errno?: number; list?: Array<{ dlink?: string }> }
        | null;
      const dlink = metaJson?.list?.[0]?.dlink;
      if (!dlink) throw new SyncError('SERVER', '下载：拿不到 dlink（可能需要「basic,netdisk」scope）');

      const res = await api(`${dlink}&access_token=${encodeURIComponent(access)}`);
      if (res.status === 404) return { doc: null, etag: '', updatedAt: 0 };
      if (!res.ok) throw new SyncError('SERVER', `下载 sync.json：HTTP ${res.status}`);
      const text = await res.text();
      let raw: unknown;
      try {
        raw = JSON.parse(text);
      } catch {
        throw new SyncError('SERVER', '云端 sync.json 不是合法 JSON，已暂停同步以免覆盖本地');
      }
      if (!isSyncDoc(raw)) throw new SyncError('SERVER', '云端 sync.json 不是本扩展的数据，已暂停同步以免覆盖本地');
      const doc = raw as SyncDoc;
      return { doc, etag: `fs:${target.fs_id}:${target.size}:${target.mtime}`, updatedAt: doc.updatedAt || target.mtime * 1000 };
    },

    async push(doc: SyncDoc, ifMatch?: string): Promise<PushResult> {
      // 百度不支持条件写：用 fs_id + 大小比对模拟（拿到就说明别人改过）
      if (ifMatch) {
        const files = await listDir();
        const cur = files.find((f) => f.path === filePath());
        const nowEtag = cur ? `fs:${cur.fs_id}:${cur.size}:${cur.mtime}` : '';
        if (cur && nowEtag !== ifMatch) throw new SyncError('CONFLICT', '云端文件已被其它设备更新');
      }

      const host = await uploadHost();
      const body = new FormData();
      body.append('file', new Blob([JSON.stringify(doc)], { type: 'application/json' }), SYNC_FILE_NAME);

      const q = new URLSearchParams({
        method: 'upload',
        access_token: access,
        path: filePath(),
        ondup: 'overwrite',
      });
      // 单步上传：上限 2GB，我们的文档 < 100KB
      const res = await api(`https://${host}/rest/2.0/pcs/file?${q.toString()}`, { method: 'POST', body });
      const json = (await res.json().catch(() => null)) as
        | { errno?: number; error_code?: number; error_msg?: string; path?: string; size?: number; fs_id?: number; mtime?: number }
        | null;
      const code = json?.errno ?? json?.error_code;
      if (typeof code === 'number' && code !== 0) {
        const hint = errnoHint(code);
        const kind = code === 31024 ? 'CONFIG' : code === -6 ? 'AUTH' : 'SERVER';
        throw new SyncError(kind, `上传失败：${hint}${json?.error_msg ? `（${json.error_msg}）` : ''}`);
      }
      if (!res.ok) throw new SyncError('SERVER', `上传失败：HTTP ${res.status}`);

      return {
        etag: `fs:${json?.fs_id ?? 0}:${json?.size ?? 0}:${json?.mtime ?? 0}`,
        updatedAt: doc.updatedAt,
      };
    },

    async remove(): Promise<void> {
      const q = new URLSearchParams({
        method: 'delete',
        access_token: access,
        async: '0',
      });
      const body = new URLSearchParams({ filelist: JSON.stringify([filePath()]) });
      const res = await api(`${XPAN_FILE}?${q.toString()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      const json = (await res.json().catch(() => null)) as { errno?: number } | null;
      if (json?.errno === 0 || json?.errno === 31066) return;
      if (typeof json?.errno === 'number') throw new SyncError('SERVER', `删除失败：${errnoHint(json.errno)}`);
    },
  };
}
