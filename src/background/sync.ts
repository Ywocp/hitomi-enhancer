/**
 * 云同步编排层（background）。
 *
 * 只做「把纯逻辑 `shared/sync.ts` 和具体后端 `shared/providers/*` 串起来」这件事：
 *   读设置 → 算本地文档 → 抢锁 → 拉云端 → 合并 → 推回 → 回写本地 → 存 meta
 *
 * 设计取舍（细节见 `需求-云同步-v0.6.0.md`）：
 *  - **凭据只在本机**：放在 `sync:meta.creds`，导出配置一律剔除。
 *  - **`sync:meta` 独立成键**，不进 `Settings`，避免被「导出配置」带出去、也避免
 *    设备级元数据污染用户可见的设置。
 *  - **首次连接必须三选一**（合并 / 以本地为准 / 以云端为准）并有备份，绝不静默
 *    覆盖；`needsResolve` 就是给面板弹框用的。
 *  - **写自己触发的变化要挡住**：回写 Settings 会触发 `storage.onChanged`，
 *    不挡住就会立刻又标成 pending、来回抖动。
 */
import { AUTO_TAG_KEY, EHTAG_KEY, type EhtagCache, type Settings } from '../shared/types';
import { fromDictPayload, toDictPayload } from '../shared/ehtag';
import { loadSettings, normalizeSettings } from '../shared/settings';
import {
  SYNC_META_KEY,
  applyAutoTags,
  applyDoc,
  buildDoc,
  correctClock,
  describeMeta,
  emptyMeta,
  mergeDocs,
  reconcileMeta,
  summarizeConflict,
  withDefaults,
  type ConflictSummary,
  type SyncDoc,
  type SyncMeta,
} from '../shared/sync';
import {
  SyncError,
  isSyncError,
  type ProviderId,
  type RemoteProvider,
} from '../shared/providers/types';
import { createWebdavProvider } from '../shared/providers/webdav';
import { baiduAuthorizeUrl, baiduExchangeCode, createBaiduProvider, type BaiduConfig } from '../shared/providers/baidu';
import {
  createOnedriveProvider,
  onedriveAuthorizeUrl,
  onedriveExchangeCode,
  type OnedriveConfig,
} from '../shared/providers/onedrive';
import { createGdriveProvider, gdriveAuthorizeUrl, gdriveExchangeCode, type GdriveConfig } from '../shared/providers/gdrive';
import { challengeOf, randomState, randomVerifier, type OAuthToken } from '../shared/providers/oauth';

export interface SyncReport {
  ok: boolean;
  /** 没配置后端 */
  off?: boolean;
  /** 首次连接需要用户选策略 */
  needsResolve?: boolean;
  conflict?: ConflictSummary;
  /** 做了什么：例如「新增 3 条 / 更新 2 条」 */
  detail?: string;
  error?: string;
  at?: number;
}

export interface SyncStatus {
  provider: ProviderId | 'off';
  label: string;
  configured: boolean;
  needsResolve: boolean;
  pending: boolean;
  lastSyncAt: number;
  lastError?: string;
  summary: string;
  /** 云端概览（最后一次 pull 的结果），给面板显示「云端有 N 条标签」 */
  remote?: { tags: number; settings: number; autoTags: number; updatedAt: number };
  deviceId: string;
  rev: number;
}

const DEFAULT_LABEL: Record<ProviderId | 'off', string> = {
  off: '未启用',
  webdav: 'WebDAV（坚果云 / Nextcloud / 自建）',
  onedrive: 'OneDrive（应用私有目录）',
  gdrive: 'Google Drive（appDataFolder）',
  baidu: '百度网盘（实验性）',
};

// 回写本地期间挡住 onChanged，避免把自己写的数据又标成待同步。
// 用「到什么时候为止」而不是布尔：`storage.onChanged` 是异步派发的，回写函数返回时事件可能还没到，布尔锁会被提前解开，
// 于是自己写的数据又被计成 pending，下一次自动同步再推一遍 —— 无限循环。
let quietUntil = 0;
const QUIET_MS = 1500;
/** 同一时刻只跑一个同步，后来的直接复用 */
let inflight: Promise<SyncReport> | null = null;

// ---------------------------------------------------------------- meta 读写

export async function loadMeta(): Promise<SyncMeta> {
  const cfg = await chrome.storage.local.get(SYNC_META_KEY);
  const raw = cfg[SYNC_META_KEY] as Partial<SyncMeta> | undefined;
  const base = emptyMeta();
  if (!raw || typeof raw !== 'object') return base;
  const meta: SyncMeta = {
    ...base,
    ...raw,
    tags: raw.tags ?? {},
    settings: raw.settings ?? {},
    autoTags: raw.autoTags ?? {},
    deviceId: typeof raw.deviceId === 'string' && raw.deviceId ? raw.deviceId : base.deviceId,
  };
  return meta;
}

async function saveMeta(meta: SyncMeta): Promise<void> {
  await chrome.storage.local.set({ [SYNC_META_KEY]: meta });
}

async function readAutoTags(): Promise<Record<string, string>> {
  const cfg = await chrome.storage.local.get(AUTO_TAG_KEY);
  const raw = cfg[AUTO_TAG_KEY] as Record<string, string> | undefined;
  return raw && typeof raw === 'object' ? raw : {};
}

// ---------------------------------------------------------------- 后端构造

function webdavCfgOf(meta: SyncMeta): { baseUrl: string; username: string; password: string } {
  const c = meta.creds ?? {};
  return { baseUrl: c.baseUrl ?? '', username: c.username ?? '', password: c.password ?? '' };
}

// 键名必须带 onedrive 前缀：百度用的是无前缀的 accessToken/refreshToken，
// 撞在一起会拿百度的**一次性** refresh_token 去刷 OneDrive，刷坏就得重新授权。
function onedriveCfgOf(meta: SyncMeta): OnedriveConfig {
  const c = meta.creds ?? {};
  return {
    clientId: c.onedriveClientId ?? '',
    accessToken: c.onedriveAccessToken ?? '',
    refreshToken: c.onedriveRefreshToken ?? '',
    expiresAt: Number(c.onedriveExpiresAt) || 0,
  };
}

function gdriveCfgOf(meta: SyncMeta): GdriveConfig {
  const c = meta.creds ?? {};
  return {
    clientId: c.gdriveClientId ?? '',
    accessToken: c.gdriveAccessToken ?? '',
    refreshToken: c.gdriveRefreshToken ?? '',
    expiresAt: Number(c.gdriveExpiresAt) || 0,
  };
}

function baiduCfgOf(meta: SyncMeta): BaiduConfig {
  const c = meta.creds ?? {};
  return {
    appKey: c.appKey ?? '',
    secretKey: c.secretKey ?? '',
    accessToken: c.accessToken ?? '',
    refreshToken: c.refreshToken ?? '',
    expiresAt: Number(c.expiresAt) || 0,
    appName: c.appName ?? '',
  };
}

/** OAuth 后端的 token 写回：SW 随时被回收，不写盘等于下次又要用户授权 */
function tokenSinkOf(accessKey: string, refreshKey: string, expKey: string) {
  return async (next: OAuthToken): Promise<void> => {
    const cur = await loadMeta();
    await saveMeta({
      ...cur,
      creds: { ...(cur.creds ?? {}), [accessKey]: next.accessToken, [refreshKey]: next.refreshToken, [expKey]: String(next.expiresAt) },
    });
  };
}

type MetaProvider = ProviderId | 'off';

/** meta 里可能存着本版本不认识的值（降级 / 手改），一律当 off，别让面板整块崩掉 */
function providerOfMeta(meta: SyncMeta): MetaProvider {
  const p = String(meta.provider);
  return p in DEFAULT_LABEL ? (p as MetaProvider) : 'off';
}

function providerOf(meta: SyncMeta): RemoteProvider | null {
  const provider = providerOfMeta(meta);
  if (provider === 'webdav') {
    const cfg = webdavCfgOf(meta);
    if (!cfg.baseUrl) return null;
    return createWebdavProvider(cfg);
  }
  if (provider === 'onedrive') {
    return createOnedriveProvider(
      onedriveCfgOf(meta),
      tokenSinkOf('onedriveAccessToken', 'onedriveRefreshToken', 'onedriveExpiresAt')
    );
  }
  if (provider === 'gdrive') {
    return createGdriveProvider(gdriveCfgOf(meta), tokenSinkOf('gdriveAccessToken', 'gdriveRefreshToken', 'gdriveExpiresAt'));
  }
  if (provider === 'baidu') {
    return createBaiduProvider(baiduCfgOf(meta), async (next) => {
      // refresh_token 一次性：写回失败会让用户掉线，所以这里失败必须抛出去
      const cur = await loadMeta();
      const merged: SyncMeta = {
        ...cur,
        creds: {
          ...(cur.creds ?? {}),
          accessToken: next.accessToken,
          refreshToken: next.refreshToken,
          expiresAt: String(next.expiresAt),
        },
      };
      await saveMeta(merged);
    });
  }
  return null;
}

// ---------------------------------------------------------------- 状态

/** 「配置齐了没有」：决定面板按钮是否可点，所以授权类后端必须连 token 一起齐 */
function isConfigured(meta: SyncMeta): boolean {
  const c = meta.creds ?? {};
  switch (providerOfMeta(meta)) {
    case 'webdav':
      return !!c.baseUrl;
    case 'baidu':
      return !!c.appKey;
    // 授权类后端还要有 token：只填了 client_id 等于没连上，别在面板上亮绿
    case 'onedrive':
      return !!c.onedriveClientId && !!c.onedriveAccessToken;
    case 'gdrive':
      return !!c.gdriveClientId && !!c.gdriveAccessToken;
    default:
      return false;
  }
}

export async function syncStatus(): Promise<SyncStatus> {
  const meta = await loadMeta();
  const provider = providerOfMeta(meta);
  const configured = isConfigured(meta);
  const cfg = await chrome.storage.local.get('lastSyncRemote');
  const remote = cfg.lastSyncRemote as SyncStatus['remote'] | undefined;
  return {
    provider,
    label: DEFAULT_LABEL[provider] ?? DEFAULT_LABEL.off,
    configured,
    needsResolve: !!meta.needsResolve,
    pending: !!meta.pending,
    lastSyncAt: meta.lastSyncAt,
    lastError: meta.lastError,
    summary: describeMeta(meta),
    remote,
    deviceId: meta.deviceId,
    rev: meta.rev,
  };
}

/** 记住上次从云端看到的规模，纯粹为了面板能显示「云端有多少条」 */
async function rememberRemote(doc: SyncDoc | null): Promise<void> {
  const remote = doc
    ? {
        tags: Object.values(doc.tags).filter((e) => e.l !== 'none').length,
        settings: Object.keys(doc.settings).length,
        autoTags: Object.values(doc.autoTags ?? {}).filter((e) => e.v !== '').length,
        updatedAt: doc.updatedAt,
      }
    : { tags: 0, settings: 0, autoTags: 0, updatedAt: 0 };
  await chrome.storage.local.set({ lastSyncRemote: remote });
}

// ---------------------------------------------------------------- 配置 / 授权

export interface SyncConfigInput {
  provider: ProviderId | 'off';
  /** WebDAV：baseUrl / username / password */
  webdav?: { baseUrl: string; username: string; password: string };
  /** 百度：appKey / secretKey / appName */
  baidu?: { appKey: string; secretKey: string; appName: string };
  /** OneDrive：Azure 应用的 clientId（token 由授权流程写，不走这里） */
  onedrive?: { clientId: string };
  /** Google Drive：Google Cloud 的 clientId */
  gdrive?: { clientId: string };
}

/** 保存后端配置。凭据字段是「传了就更新，没传就保留」，避免改个 URL 把密码清空 */
export async function syncConfigure(input: SyncConfigInput): Promise<SyncReport> {
  const meta = await loadMeta();
  const creds: Record<string, string> = { ...(meta.creds ?? {}) };

  if (input.provider === 'off') {
    await saveMeta({ ...meta, provider: 'off', pending: false, lastError: undefined, needsResolve: false });
    return { ok: true, detail: '已关闭同步' };
  }

  if (input.provider === 'webdav') {
    const w = input.webdav ?? { baseUrl: '', username: '', password: '' };
    const baseUrl = w.baseUrl.trim().replace(/\/+$/, '');
    if (!/^https?:\/\//i.test(baseUrl)) return { ok: false, error: 'WebDAV 地址要以 https:// 开头' };
    creds.baseUrl = baseUrl;
    if (w.username !== undefined) creds.username = w.username;
    if (w.password !== undefined) creds.password = w.password;
  } else if (input.provider === 'onedrive') {
    const cid = (input.onedrive?.clientId ?? '').trim();
    if (!cid) return { ok: false, error: 'OneDrive 要填 Azure 应用的 client_id' };
    creds.onedriveClientId = cid;
  } else if (input.provider === 'gdrive') {
    const cid = (input.gdrive?.clientId ?? '').trim();
    if (!cid) return { ok: false, error: 'Google Drive 要填 Google Cloud 的 client_id' };
    creds.gdriveClientId = cid;
  } else {
    const b = input.baidu ?? { appKey: '', secretKey: '', appName: '' };
    if (!b.appKey.trim()) return { ok: false, error: '百度网盘要填 AppKey' };
    if (!b.secretKey.trim()) return { ok: false, error: '百度网盘要填 SecretKey' };
    creds.appKey = b.appKey.trim();
    creds.secretKey = b.secretKey.trim();
    creds.appName = (b.appName ?? '').trim() || 'hitomi-enhancer';
  }

  const changedProvider = meta.provider !== input.provider;
  const changedBase =
    meta.creds?.baseUrl !== creds.baseUrl ||
    meta.creds?.onedriveClientId !== creds.onedriveClientId ||
    meta.creds?.gdriveClientId !== creds.gdriveClientId;
  await saveMeta({
    ...meta,
    // SyncMeta.provider 的联合类型不在本次改动范围里，新后端在这里显式放宽（见 providerOfMeta）
    provider: input.provider as SyncMeta['provider'],
    creds,
    // 换了后端或换了地址 → 之前的 rev/时间戳基线不再适用，重新走「首次连接」
    ...(changedProvider || changedBase ? { rev: 0, updatedAt: 0, lastSyncAt: 0, needsResolve: false, lastError: undefined } : {}),
  });
  return { ok: true, detail: '配置已保存' };
}

/** 面板「测试连接」 */
export async function syncTest(): Promise<{ ok: boolean; detail: string }> {
  const meta = await loadMeta();
  const p = providerOf(meta);
  if (!p) return { ok: false, detail: '还没配置后端' };
  try {
    return await p.test();
  } catch (e) {
    return { ok: false, detail: isSyncError(e) ? e.message : e instanceof Error ? e.message : String(e) };
  }
}

// ---------------------------------------------------------------- 百度授权

const BAIDU_REDIRECT = 'https://hitomi-enhancer.invalid/baidu-callback';

// 起授权流程：返回要打开的授权页 URL，同时把 state 记到 meta 里防 CSRF。
// 百度要求 `redirect_uri` 必须是开放平台里登记过的，这里用一个固定的占位域名（`*.invalid` 不会真的解析），实际靠拦截 URL 变化取 code。
export async function baiduBeginAuth(): Promise<{ ok: boolean; url?: string; error?: string; redirect?: string }> {
  const meta = await loadMeta();
  if (providerOfMeta(meta) !== 'baidu') return { ok: false, error: '先把同步后端切到百度网盘' };
  const cfg = baiduCfgOf(meta);
  if (!cfg.appKey) return { ok: false, error: '还没填 AppKey' };
  const state = Math.random().toString(36).slice(2, 10);
  await saveMeta({ ...meta, creds: { ...(meta.creds ?? {}), oauthState: state } });
  return { ok: true, url: baiduAuthorizeUrl(cfg, BAIDU_REDIRECT, state), redirect: BAIDU_REDIRECT };
}

/** 回调里拿到的 code 换 token 并写盘 */
export async function baiduFinishAuth(code: string, state: string): Promise<SyncReport> {
  const meta = await loadMeta();
  const expect = meta.creds?.oauthState ?? '';
  if (!code) return { ok: false, error: '授权回调里没有 code' };
  if (expect && state && state !== expect) return { ok: false, error: '授权回调的 state 不匹配，请重试' };
  const cfg = baiduCfgOf(meta);
  try {
    const tok = await baiduExchangeCode(cfg.appKey, cfg.secretKey, code, BAIDU_REDIRECT);
    await saveMeta({
      ...meta,
      creds: {
        ...(meta.creds ?? {}),
        accessToken: tok.accessToken,
        refreshToken: tok.refreshToken,
        expiresAt: String(tok.expiresAt),
        oauthState: '',
      },
      rev: 0,
      updatedAt: 0,
      lastSyncAt: 0,
      needsResolve: false,
      lastError: undefined,
    });
    return { ok: true, detail: '百度网盘授权成功' };
  } catch (e) {
    return { ok: false, error: isSyncError(e) ? e.message : e instanceof Error ? e.message : String(e) };
  }
}

// ---------------------------------------------------------------- OneDrive / Google Drive 授权（PKCE）

type OAuthBackend = 'onedrive' | 'gdrive';

/** 回调地址由扩展 ID 决定（https://<ext-id>.chromiumapp.org），用户在 Azure / Google Cloud 里原样登记这一个 */
function redirectUriOf(): string {
  return chrome.identity.getRedirectURL();
}

const tokenKeysOf = (b: OAuthBackend): [string, string, string] =>
  b === 'onedrive'
    ? ['onedriveAccessToken', 'onedriveRefreshToken', 'onedriveExpiresAt']
    : ['gdriveAccessToken', 'gdriveRefreshToken', 'gdriveExpiresAt'];

const clientIdKeyOf = (b: OAuthBackend): string => (b === 'onedrive' ? 'onedriveClientId' : 'gdriveClientId');

/**
 * 起授权流程：返回要打开的授权页 URL。
 *
 * **PKCE 的 verifier 必须落盘**，不能只放内存：用户还停在授权页时 SW 随时可能被回收，
 * 回来换 token 时就找不到它，整个流程白走一遍（而且 code 只能用一次）。
 */
export async function oauthBeginAuth(
  backend: OAuthBackend
): Promise<{ ok: boolean; url?: string; error?: string; redirect?: string }> {
  const meta = await loadMeta();
  const provider = providerOfMeta(meta);
  if (provider !== backend) return { ok: false, error: backend === 'onedrive' ? '先把后端切到 OneDrive' : '先把后端切到 Google Drive' };
  const c = meta.creds ?? {};
  const clientId = (c[clientIdKeyOf(backend)] ?? '').trim();
  if (!clientId) return { ok: false, error: '还没填 client_id，先保存配置' };

  const redirect = redirectUriOf();
  const verifier = randomVerifier();
  const state = randomState();
  const challenge = await challengeOf(verifier);

  await saveMeta({
    ...meta,
    creds: { ...c, oauthVerifier: verifier, oauthState: state, oauthBackend: backend },
  });

  const url =
    backend === 'onedrive'
      ? onedriveAuthorizeUrl(clientId, redirect, state, challenge)
      : gdriveAuthorizeUrl(clientId, redirect, state, challenge);
  return { ok: true, url, redirect };
}

/** 回调拿到的 code 换 token 并写盘；PKCE 材料用一次就清掉 */
export async function oauthFinishAuth(backend: OAuthBackend, code: string, state: string): Promise<SyncReport> {
  const meta = await loadMeta();
  const c = meta.creds ?? {};
  if (!code) return { ok: false, error: '授权回调里没有 code' };
  // state 对不上说明回调不是本机发的这次（或用户开了两个授权页）
  if (c.oauthBackend && c.oauthBackend !== backend) return { ok: false, error: '授权流程对不上，请重新点「授权并连接」' };
  if (c.oauthState && state && state !== c.oauthState) return { ok: false, error: '授权回调的 state 不匹配，请重试' };
  const verifier = c.oauthVerifier ?? '';
  if (!verifier) return { ok: false, error: '本机没留下 PKCE 校验串，请重新授权' };

  const redirect = redirectUriOf();
  const [kAccess, kRefresh, kExp] = tokenKeysOf(backend);
  try {
    const tok =
      backend === 'onedrive'
        ? await onedriveExchangeCode(c[clientIdKeyOf(backend)] ?? '', code, redirect, verifier)
        : await gdriveExchangeCode(c[clientIdKeyOf(backend)] ?? '', code, redirect, verifier);
    await saveMeta({
      ...meta,
      creds: {
        ...c,
        [kAccess]: tok.accessToken,
        // 两家都不保证每次换 token 都回 refresh_token，没回就保留旧值
        [kRefresh]: tok.refreshToken || (c[kRefresh] ?? ''),
        [kExp]: String(tok.expiresAt),
        oauthVerifier: '',
        oauthState: '',
        oauthBackend: '',
      },
      // 换了授权 = 换了账号的可能性不小，重新走一次首次比对
      rev: 0,
      updatedAt: 0,
      lastSyncAt: 0,
      needsResolve: false,
      lastError: undefined,
    });
    return { ok: true, detail: backend === 'onedrive' ? 'OneDrive 授权成功' : 'Google Drive 授权成功' };
  } catch (e) {
    return { ok: false, error: isSyncError(e) ? e.message : e instanceof Error ? e.message : String(e) };
  }
}

// ---------------------------------------------------------------- 同步主体

function errText(e: unknown): string {
  if (isSyncError(e)) return e.message;
  return e instanceof Error ? e.message : String(e);
}

/** 首连之外的主流程。`firstPolicy` 只在首次连接（`needsResolve` 未定）时使用。「先拉后推」：先 `pull` 拿 etag，再 `push(ifMatch)`。 */
async function runSync(
  meta: SyncMeta,
  provider: RemoteProvider,
  opts: { firstPolicy?: 'merge' | 'local' | 'remote'; reason: string }
): Promise<SyncReport> {
  const settings = await loadSettings();
  // 词库已经收录的自动翻译，同步前先剪掉 —— 剪在 buildDoc 之前，墓碑才能搭这一轮的车一起上云；剪在 push 之后就得等用户下次改设置才传得出去
  const autoTags = await pruneAutoByDict(await readAutoTags());

  let cur = meta;
  const lockFn = provider.lock ? provider.lock.bind(provider) : null;
  const unlockFn = provider.unlock ? provider.unlock.bind(provider) : null;

  if (lockFn) {
    try {
      await lockFn(cur.deviceId);
    } catch (e) {
      // 锁被别的设备占着：不报错刷屏，只记下来，下次再说
      const msg = errText(e);
      await saveMeta({ ...cur, lastError: msg });
      return { ok: false, error: msg };
    }
  }

  try {
    let attempt = 0;
    while (attempt < 3) {
      attempt += 1;
      const pulled = await provider.pull();
      const remote = pulled.doc ? withDefaults(pulled.doc) : null;
      await rememberRemote(remote);

      const now = correctClock(Date.now(), remote?.updatedAt ?? 0);
      const localDoc = buildDoc(settings, cur, now, cur.deviceId, autoTags);

      // 云端为空 / 从没同步过 → 没有冲突可言，直接推
      const first = !remote && !cur.updatedAt;
      let merged;
      if (first) {
        merged = mergeDocs(localDoc, null, { device: cur.deviceId, now });
      } else if (opts.firstPolicy === 'remote' && remote) {
        // 以云端为准：云端原样落地，本地改动丢弃
        merged = mergeDocs({ ...localDoc, tags: remote.tags, settings: remote.settings, autoTags: remote.autoTags, rev: remote.rev }, remote, {
          device: cur.deviceId,
          now,
          serverUpdatedAt: remote.updatedAt,
        });
        merged = {
          ...merged,
          doc: { ...remote, device: cur.deviceId, rev: remote.rev + 1, updatedAt: Math.max(remote.updatedAt, now) },
        };
      } else if (opts.firstPolicy === 'local' && remote) {
        merged = mergeDocs({ ...localDoc, rev: Math.max(localDoc.rev, remote.rev) }, null, { device: cur.deviceId, now });
      } else {
        merged = mergeDocs(localDoc, remote, {
          device: cur.deviceId,
          now,
          serverUpdatedAt: remote?.updatedAt ?? 0,
          firstMerge: !!opts.firstPolicy && opts.firstPolicy === 'merge',
        });
      }

      // 云端没变（内容一致）就不用推，省一次写
      const same =
        remote &&
        JSON.stringify(remote.tags) === JSON.stringify(merged.doc.tags) &&
        JSON.stringify(remote.settings) === JSON.stringify(merged.doc.settings) &&
        JSON.stringify(remote.autoTags ?? {}) === JSON.stringify(merged.doc.autoTags ?? {});
      if (same && remote) {
        await applyLocal(settings, merged.doc);
        const next: SyncMeta = {
          ...cur,
          rev: remote.rev,
          updatedAt: remote.updatedAt,
          lastSyncAt: Date.now(),
          lastError: undefined,
          pending: false,
          needsResolve: false,
          tags: merged.doc.tags,
          settings: merged.doc.settings,
          autoTags: merged.doc.autoTags ?? {},
        };
        await saveMeta(next);
        return { ok: true, detail: '云端与本地一致，无需上传', at: next.lastSyncAt };
      }

      try {
        const pushed = await provider.push(merged.doc, pulled.etag || undefined);
        await applyLocal(settings, merged.doc);
        const next: SyncMeta = {
          ...cur,
          rev: pushed.updatedAt ? merged.doc.rev : merged.doc.rev,
          updatedAt: pushed.updatedAt || merged.doc.updatedAt,
          lastSyncAt: Date.now(),
          lastError: undefined,
          pending: false,
          needsResolve: false,
          tags: merged.doc.tags,
          settings: merged.doc.settings,
          autoTags: merged.doc.autoTags ?? {},
        };
        await saveMeta(next);
        await rememberRemote(merged.doc);
        return { ok: true, detail: summarizeMerge(remote, merged.doc), at: next.lastSyncAt };
      } catch (e) {
        if (isSyncError(e) && e.code === 'CONFLICT' && attempt < 3) continue; // 重放
        throw e;
      }
    }
    return { ok: false, error: '云端一直被其它设备改写，请稍后再试' };
  } finally {
    // 词库是附属资源：它失败不能把主流程（设置/标签）的结论改掉，所以放在主流程之外、且自己吞异常。
    // 放 finally 是为了「即便上面推设置失败，词库该同步的还是同步」—— 它们之间没有依赖。
    await syncDict(provider).catch(() => undefined);
    if (unlockFn) await unlockFn().catch(() => undefined);
  }
}

/**
 * 词库同步（可选能力，后端不实现就整段跳过）。
 *
 * 判定规则：比 `updatedAt`；**同版本但 head 不同**才视为内容不同（两台设备分别拉过
 * 同一个 commit 时时间戳不同、内容却一样，只比时间会来回推）。
 *
 * 三条铁律：
 *  - 词库失败不影响主流程（调用方 catch 掉了）；
 *  - 云端没有 / 坏了 → 由本地推上去当权威；
 *  - 本地没有 → 直接采纳云端（没有「合并」语义，词库是只读快照）。
 */
async function syncDict(provider: RemoteProvider): Promise<void> {
  if (!provider.pullDict || !provider.pushDict) return;

  const cfg = await chrome.storage.local.get(EHTAG_KEY);
  const local = cfg[EHTAG_KEY] as EhtagCache | undefined;

  const cloudPayload = await provider.pullDict();
  const cloud = cloudPayload ? fromDictPayload(cloudPayload, 0) : null;

  if (!local || (local.count ?? 0) === 0) {
    if (cloud) {
      quietUntil = Date.now() + QUIET_MS;
      await chrome.storage.local.set({ [EHTAG_KEY]: cloud });
    }
    return;
  }

  // 云端缺失 / 坏掉 → 本地当权威推上去
  if (!cloud) {
    await provider.pushDict(toDictPayload(local));
    return;
  }

  const sameHead = !!local.head && !!cloud.head && local.head === cloud.head;
  if (sameHead) return; // 同一版，什么都不做
  if ((cloud.updatedAt ?? 0) > (local.updatedAt ?? 0)) {
    quietUntil = Date.now() + QUIET_MS;
    await chrome.storage.local.set({ [EHTAG_KEY]: cloud });
    return;
  }
  if ((local.updatedAt ?? 0) > (cloud.updatedAt ?? 0)) {
    await provider.pushDict(toDictPayload(local));
  }
}

function summarizeMerge(remote: SyncDoc | null, merged: SyncDoc): string {
  if (!remote) return '已上传本地数据';
  const r = (o: Record<string, { l?: string; v?: unknown }>) =>
    Object.values(o).filter((e) => (e.l ? e.l !== 'none' : e.v !== '')).length;
  const dt = r(merged.tags) - r(remote.tags);
  const ds = Object.keys(merged.settings).length - Object.keys(remote.settings).length;
  const parts: string[] = [];
  if (dt > 0) parts.push(`新增 ${dt} 条标签`);
  if (dt < 0) parts.push(`减少 ${-dt} 条标签`);
  if (ds > 0) parts.push(`新增 ${ds} 项设置`);
  return parts.length ? parts.join('，') : '已同步';
}

// 把合并结果写回本地（Settings + 自动翻译表）。
// 只写这两个键 —— `sync:meta` 由调用方紧接着保存，这里动它会被覆盖，而且会打乱 `runSync` 刚算好的 rev。
async function applyLocal(base: Settings, doc: SyncDoc): Promise<void> {
  quietUntil = Date.now() + QUIET_MS;
  await chrome.storage.local.set({
    settings: applyDoc(base, doc),
    [AUTO_TAG_KEY]: applyAutoTags(doc.autoTags ?? {}),
  });
}

/** 词库查表（与 content 侧同口径：按小写全 slug，再退到裸名） */
function lookupDict(dict: EhtagCache, slug: string): string | undefined {
  const map = dict.map;
  if (!map) return undefined;
  const lower = slug.toLowerCase();
  const bare = lower.includes(':') ? lower.slice(lower.indexOf(':') + 1) : lower;
  return map[lower] ?? map[bare];
}

// 词库命中过的自动翻译要剪掉（用户要求：词库更新后不再上传该条）。
// 剪掉只是删键，但「删」这个动作必须能被云端看见 —— 所以剪枝后本地自动翻译表少了一条，`reconcileMeta` 自然会为它生成墓碑 `{v:''}`，
// 随下一轮 push 出去。
async function pruneAutoByDict(table: Record<string, string>): Promise<Record<string, string>> {
  const covered = Object.keys(table).filter((k) => {
    const i = k.indexOf('|');
    const target = i < 0 ? '' : k.slice(0, i);
    return target === 'zh-Hans';
  });
  if (covered.length === 0) return table;
  const cfg = await chrome.storage.local.get(EHTAG_KEY);
  const dict = cfg[EHTAG_KEY] as EhtagCache | undefined;
  if (!dict?.map) return table;
  const pruned = { ...table };
  let dropped = 0;
  for (const key of covered) {
    const i = key.indexOf('|');
    const slug = i < 0 ? key : key.slice(i + 1);
    if (lookupDict(dict, slug)) {
      delete pruned[key];
      dropped += 1;
    }
  }
  return dropped > 0 ? pruned : table;
}

// ---------------------------------------------------------------- 对外入口

/** 手动同步（面板按钮） */
export function syncNow(reason = 'manual'): Promise<SyncReport> {
  if (inflight) return inflight;
  inflight = (async () => {
    const meta = await loadMeta();
    const provider = providerOf(meta);
    if (!provider) return { ok: false, off: true, error: '还没配置同步后端' } as SyncReport;
    try {
      return await runSync(meta, provider, { reason });
    } catch (e) {
      const msg = errText(e);
      await saveMeta({ ...meta, lastError: msg });
      return { ok: false, error: msg } as SyncReport;
    }
  })().finally(() => {
    inflight = null;
  });
  return inflight;
}

/** 首次连接：先探一下云端有没有东西，有就返回冲突概览让用户选；没东西就直接把本地推上去。 */
export async function syncFirst(policy?: 'merge' | 'local' | 'remote'): Promise<SyncReport> {
  const meta = await loadMeta();
  const provider = providerOf(meta);
  if (!provider) return { ok: false, off: true, error: '还没配置同步后端' };

  if (!policy) {
    try {
      const pulled = await provider.pull();
      const remote = pulled.doc ? withDefaults(pulled.doc) : null;
      await rememberRemote(remote);
      if (!remote) {
        // 云端空 → 不用问，直接推
        const r = await runSync(meta, provider, { reason: 'first' });
        return r;
      }
      const settings = await loadSettings();
      const autoTags = await pruneAutoByDict(await readAutoTags());
      const localDoc = buildDoc(settings, meta, Date.now(), meta.deviceId, autoTags);
      const conflict = summarizeConflict(localDoc, remote);
      await saveMeta({ ...meta, needsResolve: true });
      return { ok: false, needsResolve: true, conflict, detail: '云端已有数据，请选择合并策略' };
    } catch (e) {
      const msg = errText(e);
      await saveMeta({ ...meta, lastError: msg });
      return { ok: false, error: msg };
    }
  }

  // 选「以云端为准」时先把本地备份下来，可回滚
  let backup: SyncMeta['backup'] | undefined;
  if (policy === 'remote') {
    const settings = await loadSettings();
    const autoTags = await readAutoTags();
    backup = { at: Date.now(), doc: buildDoc(settings, meta, Date.now(), meta.deviceId, autoTags) };
  }

  try {
    const r = await runSync(backup ? { ...meta, backup } : meta, provider, { reason: 'resolve', firstPolicy: policy });
    return r;
  } catch (e) {
    const msg = errText(e);
    await saveMeta({ ...meta, lastError: msg });
    return { ok: false, error: msg };
  }
}

/** 断开：可选连云端文件一起删 */
export async function syncDisconnect(removeRemote: boolean): Promise<SyncReport> {
  const meta = await loadMeta();
  if (removeRemote) {
    const provider = providerOf(meta);
    if (provider) {
      try {
        await provider.remove();
      } catch (e) {
        return { ok: false, error: `删除云端文件失败：${errText(e)}` };
      }
    }
  }
  await chrome.storage.local.remove('lastSyncRemote');
  await saveMeta({ ...emptyMeta(), deviceId: meta.deviceId });
  return { ok: true, detail: removeRemote ? '已断开并删除云端文件' : '已断开同步（云端文件保留）' };
}

// ---------------------------------------------------------------- 变更追踪 / 定时

const AUTO_SYNC_DELAY_MS = 8000;

// 记录本地改动，等一小会儿再自动同步（攒批量，别每敲一个字符都推一次）。
// `quietUntil` 窗口内不能直接 return —— 那会把「同步刚写完、用户马上又改了一项」这类真实改动一起丢掉，要等下一次无关改动才补得回来。
let pendingTimer: ReturnType<typeof setTimeout> | null = null;

async function markPending(): Promise<void> {
  if (Date.now() < quietUntil) {
    if (pendingTimer === null) {
      pendingTimer = setTimeout(() => {
        pendingTimer = null;
        void markPending();
      }, quietUntil - Date.now() + 50);
    }
    return;
  }
  const meta = await loadMeta();
  if (providerOfMeta(meta) === 'off') return;
  const settings = await loadSettings();
  const autoTags = await readAutoTags();
  const { meta: next, changed } = reconcileMeta(settings, meta, Date.now(), meta.deviceId, autoTags);
  if (!changed && !next.pending) return;
  await saveMeta({ ...next, pending: true });
  await scheduleAutoSync();
}

export function watchChanges(): void {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    // 不要在这里判 quietUntil：窗口内到达的真实改动也要登记，markPending 会把它们推迟到窗口结束后按内容比对
    if (changes.settings || changes[AUTO_TAG_KEY] || changes[EHTAG_KEY]) void markPending();
  });
}

async function scheduleAutoSync(): Promise<void> {
  const alarms = (chrome as unknown as { alarms?: typeof chrome.alarms }).alarms;
  if (!alarms?.create) return;
  try {
    await alarms.create('he-sync', { when: Date.now() + AUTO_SYNC_DELAY_MS });
  } catch {
    /* 没权限就只靠手动同步 */
  }
}

export function initSyncAlarms(): void {
  const alarms = (chrome as unknown as { alarms?: typeof chrome.alarms }).alarms;
  if (!alarms?.onAlarm) return;
  alarms.onAlarm.addListener((alarm) => {
    if (alarm.name !== 'he-sync') return;
    void (async () => {
      const meta = await loadMeta();
      if (providerOfMeta(meta) === 'off' || meta.needsResolve) return;
      await syncNow('auto');
    })();
  });
}
