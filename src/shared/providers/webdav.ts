/**
 * WebDAV 后端（坚果云 / Nextcloud / 群晖 / 任意自建）。
 *
 * 三条硬约束，都是实际踩过或文档明确的坑：
 *
 * 1. **fetch 必须 `redirect:'manual'`**。http→https 跳转会让 `PUT` 降级成 `GET`，
 *    表现为「写入返回 2xx 但其实什么都没写」，事后才在别的设备上发现数据没同步。
 * 2. **`cache:'no-store'` + `credentials:'omit'`**。前者避免读到旧正文（GET 被缓存），
 *    后者避免把站点 cookie 带去第三方主机。
 * 3. **写完要回读校验长度**。不信 201/204 —— 现在还有服务端返回 204 却没落盘。
 *    校验用 `PROPFIND Depth:0` 的 `getcontentlength`，与本地字节数比对。
 *
 * 并发策略：`LOCK_TIMEOUT` 的 `.lock` 文件为主（跨设备、跨协议都有效），
 * `If-Match` 只在后端真的回了 ETag 时才用（很多 WebDAV 实现不返回或每次变）。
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

/** 锁文件多久算过期（别的设备崩了不会永久锁死同步） */
const LOCK_TIMEOUT_MS = 15 * 60 * 1000;
/** 续锁间隔 */
export const LOCK_RENEW_MS = 2 * 60 * 1000;
/** 保留几份滚动备份（sync.1.bak … sync.3.bak） */
const SYNC_BAK_N = 3;

export interface WebdavConfig {
  /** 用户填的根目录，末尾斜杠可有可无 */
  baseUrl: string;
  username: string;
  password: string;
}

function joinUrl(base: string, ...parts: string[]): string {
  const root = base.replace(/\/+$/, '');
  const tail = parts
    .map((p) => p.replace(/^\/+|\/+$/g, ''))
    .filter(Boolean)
    .map(encodeURIComponent)
    .join('/');
  return tail ? `${root}/${tail}` : root;
}

/** WebDAV 的 Basic Auth 头（坚果云必须用应用密码，登录密码会被拒） */
function authHeader(cfg: WebdavConfig): string {
  // btoa 只吃 latin1，中文用户名/密码要先转成 UTF-8 字节再编码
  const raw = `${cfg.username}:${cfg.password}`;
  const bytes = new TextEncoder().encode(raw);
  let latin1 = '';
  for (const b of bytes) latin1 += String.fromCharCode(b);
  return `Basic ${btoa(latin1)}`;
}

async function davFetch(cfg: WebdavConfig, url: string, init: RequestInit = {}): Promise<Response> {
  try {
    return await fetch(url, {
      ...init,
      // 三件套：别缓存、别带 cookie、别跟随跳转（见文件头注释）
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'manual',
      headers: { Authorization: authHeader(cfg), ...(init.headers ?? {}) },
    });
  } catch (e) {
    // 走到这里几乎只有两种可能，而浏览器给的原因一律是那句没信息量的 "Failed to fetch"：
    //  1. 扩展没拿到该站点的 host 权限（manifest 里只有 optional_host_permissions，
    //     必须用户点「保存配置」时授权，否则跨域请求直接被拒）→ 让他回设置页重新授权；
    //  2. 地址/证书/网络真的到不了。
    // 原文案直接把 "Failed to fetch" 抛给用户，他只会以为程序坏了，所以在这里补上可操作的话。
    const raw = e instanceof Error ? e.message : String(e);
    throw new SyncError(
      'NETWORK',
      `连不上 ${url}（${raw}）。先在设置页点「保存配置」重新授权该地址；` +
        '坚果云要用「应用密码」而不是登录密码，自建服务器请确认地址可达、证书有效。',
    );
  }
}

/** 把各种非预期状态码翻译成明确的 SyncError */
function expect(res: Response, ok: number[], what: string): void {
  if (ok.includes(res.status)) return;
  if (res.status === 401 || res.status === 403) throw new SyncError('AUTH', `${what}：认证失败（HTTP ${res.status}）`);
  if (res.status === 423) throw new SyncError('LOCKED', `${what}：资源被锁定（HTTP 423）`);
  if (res.status === 409) throw new SyncError('CONFLICT', `${what}：父目录不存在或版本冲突（HTTP 409）`);
  if (res.status === 412) throw new SyncError('CONFLICT', `${what}：条件写失败（HTTP 412）`);
  if (res.status === 404) throw new SyncError('NOT_FOUND', `${what}：不存在（HTTP 404）`);
  if (res.status >= 500) throw new SyncError('SERVER', `${what}：服务端错误（HTTP ${res.status}）`);
  throw new SyncError('SERVER', `${what}：HTTP ${res.status}`);
}

export function createWebdavProvider(cfg: WebdavConfig): RemoteProvider {
  const dirUrl = () => joinUrl(cfg.baseUrl, SYNC_DIR_NAME);
  const fileUrl = () => joinUrl(cfg.baseUrl, SYNC_DIR_NAME, SYNC_FILE_NAME);
  const lockUrl = () => joinUrl(cfg.baseUrl, SYNC_DIR_NAME, '.lock');
  const dictUrl = () => joinUrl(cfg.baseUrl, SYNC_DIR_NAME, DICT_FILE_NAME);

  async function ensureDir(): Promise<void> {
    const res = await davFetch(cfg, dirUrl(), { method: 'MKCOL' });
    // 405 = 已存在，这是正常情况（MKCOL 只在新建时返回 201）
    if (res.status === 201 || res.status === 405 || res.status === 301) return;
    expect(res, [201, 405, 301], 'MKCOL 建目录');
  }

  async function headLength(): Promise<number | null> {
    // PROPFIND Depth:0 比 HEAD 可靠：不少服务端 HEAD 不返回 content-length
    const res = await davFetch(cfg, fileUrl(), {
      method: 'PROPFIND',
      headers: { Depth: '0', 'Content-Type': 'application/xml' },
      body:
        '<?xml version="1.0" encoding="utf-8"?>' +
        '<d:propfind xmlns:d="DAV:"><d:prop><d:getcontentlength/><d:getlastmodified/><d:getetag/></d:prop></d:propfind>',
    });
    if (res.status === 404) return null;
    expect(res, [207, 200], 'PROPFIND');
    const text = await res.text();
    const m = /<[^>]*getcontentlength[^>]*>\s*(\d+)\s*</i.exec(text);
    return m ? Number(m[1]) : null;
  }

  async function readLock(): Promise<{ at: number; device: string } | null> {
    const res = await davFetch(cfg, lockUrl(), { method: 'GET' });
    if (res.status === 404) return null;
    if (res.status !== 200) return null;
    const text = await res.text().catch(() => '');
    try {
      const obj = JSON.parse(text) as { at?: number; device?: string };
      return { at: Number(obj.at) || 0, device: String(obj.device ?? '') };
    } catch {
      // 锁文件内容坏了：按「刚写下去的」处理，宁可等一轮也别两设备同时写
      return { at: Date.now(), device: 'unknown' };
    }
  }

  async function acquireLock(device: string): Promise<void> {
    const cur = await readLock();
    if (cur && Date.now() - cur.at < LOCK_TIMEOUT_MS) {
      throw new SyncError('LOCKED', `另一台设备正在同步（${cur.device || '未知设备'}），稍后再试`);
    }
    const body = JSON.stringify({ at: Date.now(), device });
    const res = await davFetch(cfg, lockUrl(), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    expect(res, [200, 201, 204], '写入锁文件');
  }

  async function releaseLock(): Promise<void> {
    await davFetch(cfg, lockUrl(), { method: 'DELETE' }).catch(() => undefined);
  }

  return {
    id: 'webdav',
    label: 'WebDAV',
    needsAuth: true,

    async test() {
      if (!cfg.baseUrl.trim()) return { ok: false, detail: '还没填服务器地址' };
      if (!/^https?:\/\//i.test(cfg.baseUrl.trim())) return { ok: false, detail: '地址要以 http:// 或 https:// 开头' };
      try {
        const res = await davFetch(cfg, joinUrl(cfg.baseUrl), {
          method: 'PROPFIND',
          headers: { Depth: '0', 'Content-Type': 'application/xml' },
          body: '<?xml version="1.0"?><d:propfind xmlns:d="DAV:"><d:prop><d:resourcetype/></d:prop></d:propfind>',
        });
        if (res.status === 401 || res.status === 403) return { ok: false, detail: `认证失败（HTTP ${res.status}），检查用户名与应用密码` };
        if (res.status === 301 || res.status === 302 || res.status === 307 || res.status === 308) {
          return { ok: false, detail: '服务器要求跳转，请把地址改成跳转后的 https 地址（跳转会破坏写入）' };
        }
        if (res.status === 207 || res.status === 200) return { ok: true, detail: '连接成功' };
        return { ok: false, detail: `服务器返回 HTTP ${res.status}，可能不是 WebDAV 地址` };
      } catch (e) {
        return { ok: false, detail: isSyncError(e) ? e.message : String(e) };
      }
    },

    async pull(): Promise<PullResult> {
      const res = await davFetch(cfg, fileUrl(), { method: 'GET' });
      if (res.status === 404) return { doc: null, etag: '', updatedAt: 0 };
      expect(res, [200], '下载 sync.json');
      const etag = res.headers.get('etag') ?? '';
      const lastMod = Date.parse(res.headers.get('last-modified') ?? '') || 0;
      const text = await res.text();
      let raw: unknown;
      try {
        raw = JSON.parse(text);
      } catch {
        throw new SyncError('SERVER', '云端 sync.json 不是合法 JSON，已暂停同步以免覆盖本地');
      }
      if (!isSyncDoc(raw)) {
        throw new SyncError('SERVER', '云端 sync.json 不是本扩展的数据，已暂停同步以免覆盖本地');
      }
      const doc = raw as SyncDoc;
      return { doc, etag: etag || `len:${text.length}:${lastMod}`, updatedAt: doc.updatedAt || lastMod };
    },

    async push(doc: SyncDoc, ifMatch?: string): Promise<PushResult> {
      await ensureDir();
      const body = JSON.stringify(doc);
      const bytes = new TextEncoder().encode(body).length;
      const tmpUrl = joinUrl(cfg.baseUrl, SYNC_DIR_NAME, `${SYNC_FILE_NAME}.temp`);

      // 先写临时文件，再 MOVE 覆盖：中途失败不会留下半截文档
      const putRes = await davFetch(cfg, tmpUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...(ifMatch ? { 'If-Match': ifMatch } : {}) },
        body,
      });
      expect(putRes, [200, 201, 204], '写入临时文件');

      const tmpLen = await headLengthOf(tmpUrl);
      if (tmpLen !== null && tmpLen !== bytes) {
        throw new SyncError('SERVER', `写入校验失败：本地 ${bytes} 字节，服务器 ${tmpLen} 字节`);
      }

      // 临时文件已校验通过，再滚备份：把现存 sync.json 挪到 .1.bak。
      // 顺序很重要——先滚备份再写临时文件的话，写失败就会只剩备份、没有正式文件。
      await rotateBackups();

      const moveRes = await davFetch(cfg, tmpUrl, {
        method: 'MOVE',
        headers: { Destination: fileUrl(), Overwrite: 'T' },
      });
      if (moveRes.status === 405 || moveRes.status === 501) {
        // 少数服务端不实现 MOVE：退回直接 PUT（此时失去原子性，但仍先校验再接续）
        const direct = await davFetch(cfg, fileUrl(), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body,
        });
        expect(direct, [200, 201, 204], '直接写入 sync.json');
      } else {
        expect(moveRes, [201, 204], 'MOVE 覆盖 sync.json');
      }

      // 不信 2xx：回读真实长度
      const finalLen = await headLength();
      if (finalLen !== null && finalLen !== bytes) {
        throw new SyncError('SERVER', `落盘校验失败：期望 ${bytes} 字节，实际 ${finalLen} 字节`);
      }
      const etag = moveRes.headers.get('etag') ?? `len:${bytes}`;
      return { etag, updatedAt: doc.updatedAt };
    },

    async remove(): Promise<void> {
      const res = await davFetch(cfg, fileUrl(), { method: 'DELETE' });
      if (res.status === 404) return;
      expect(res, [200, 204], '删除云端 sync.json');
    },

    lock: acquireLock,
    unlock: releaseLock,

    /**
     * 拉云端词库。**不做完整性校验**——2.76 MB 的 JSON 走一遍 parse 要 170ms，
     * 校验交给消费方（`fromDictPayload` 有条数下限兜底），那边拿到 null 就当没有。
     */
    async pullDict(): Promise<DictPayload | null> {
      const res = await davFetch(cfg, dictUrl(), { method: 'GET' });
      if (res.status === 404) return null;
      expect(res, [200], '下载 dict.json');
      const text = await res.text();
      try {
        const obj = JSON.parse(text) as DictPayload;
        return obj && typeof obj === 'object' && obj.m ? obj : null;
      } catch {
        // 云端那份坏了：当没有，别让词库把整轮同步拖挂
        return null;
      }
    },

    /**
     * 推云端词库。**不做 MOVE 原子替换**：词库是只读快照，覆盖到一半也只会得到
     * 一份坏文件，下一次 pull 会当它不存在、由本地重新推 —— 代价远小于多一次往返。
     */
    async pushDict(dict: DictPayload): Promise<void> {
      await ensureDir();
      const body = JSON.stringify(dict);
      const res = await davFetch(cfg, dictUrl(), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
      expect(res, [200, 201, 204], '写入 dict.json');
    },
  };

  async function headLengthOf(url: string): Promise<number | null> {
    const res = await davFetch(cfg, url, {
      method: 'PROPFIND',
      headers: { Depth: '0', 'Content-Type': 'application/xml' },
      body:
        '<?xml version="1.0" encoding="utf-8"?>' +
        '<d:propfind xmlns:d="DAV:"><d:prop><d:getcontentlength/></d:prop></d:propfind>',
    });
    if (!res.ok && res.status !== 207) return null;
    const text = await res.text().catch(() => '');
    const m = /<[^>]*getcontentlength[^>]*>\s*(\d+)\s*</i.exec(text);
    return m ? Number(m[1]) : null;
  }

  /**
   * 滚动备份：sync.json → sync.1.bak，sync.1.bak → sync.2.bak …
   *
   * 用 MOVE（服务端同目录改名，原子且便宜）而不是 COPY。服务端不实现 MOVE 时
   * 整段静默跳过——备份只是保险，不能因为它挂掉主流程。
   */
  async function rotateBackups(): Promise<void> {
    const name = (i: number) => (i === 0 ? SYNC_FILE_NAME : `${SYNC_FILE_NAME}.${i}.bak`);
    for (let i = SYNC_BAK_N; i >= 1; i--) {
      const src = i === 1 ? fileUrl() : joinUrl(cfg.baseUrl, SYNC_DIR_NAME, name(i - 1));
      const dst = joinUrl(cfg.baseUrl, SYNC_DIR_NAME, name(i));
      try {
        const res = await davFetch(cfg, src, {
          method: 'MOVE',
          headers: { Destination: dst, Overwrite: 'T' },
        });
        if (res.status === 404) continue; // 上一档还没有，跳过
      } catch {
        return; // 网络抖动也跳过，别让备份拖垮同步
      }
    }
  }
}
