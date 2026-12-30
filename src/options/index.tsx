/**
 * 云同步授权 / 配置页（`options.html`）。
 *
 * 为什么必须单独开一个页面、而不是塞进页内侧栏：
 *  - `identity.launchWebAuthFlow` 需要一个正常的扩展页面上下文，页内侧栏是注入到
 *    hitomi 页面里的 Shadow DOM，拿不到扩展的 origin。
 *  - 工具栏图标**不能**改成 `default_popup`——那会让 `chrome.action.onClicked`
 *    彻底失效，而总开关正是靠它。所以入口走 `chrome.runtime.openOptionsPage()`。
 */
import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { CHANNEL } from '../shared/types';
import type { ConflictSummary } from '../shared/sync';
import type { ProviderId } from '../shared/providers/types';
import { originFromBaseUrl, originPatternOf } from '../shared/origin';
import { DEFAULT_THEME, normalizeTheme, watchTheme } from '../shared/theme';

interface Status {
  provider: ProviderId | 'off';
  label: string;
  configured: boolean;
  needsResolve: boolean;
  pending: boolean;
  lastSyncAt: number;
  lastError?: string;
  summary: string;
  remote?: { tags: number; settings: number; autoTags: number; updatedAt: number };
  deviceId: string;
  rev: number;
}

interface Reply {
  ok: boolean;
  error?: string;
  detail?: string;
  needsResolve?: boolean;
  conflict?: ConflictSummary;
  status?: Status;
  url?: string;
  redirect?: string;
}

/** 授权与 API 域名：都得在用户点击那一刻申请，之后 await 出来的调用已经没有手势了 */
const OAUTH_ORIGINS: Record<'onedrive' | 'gdrive', string[]> = {
  onedrive: ['https://login.microsoftonline.com/*', 'https://graph.microsoft.com/*'],
  gdrive: ['https://accounts.google.com/*', 'https://oauth2.googleapis.com/*', 'https://www.googleapis.com/*'],
};

const send = <T,>(type: string, payload: Record<string, unknown> = {}): Promise<T> =>
  chrome.runtime.sendMessage({ type: `${CHANNEL}:${type}`, ...payload }) as Promise<T>;

function fmt(ts: number): string {
  return ts ? new Date(ts).toLocaleString('zh-CN') : '—';
}

function Msg({ kind, text }: { kind: 'ok' | 'err' | 'info'; text: string }) {
  if (!text) return null;
  return <div class={`msg ${kind}`}>{text}</div>;
}

export function App() {
  const [status, setStatus] = useState<Status | null>(null);
  const [provider, setProvider] = useState<ProviderId | 'off'>('off');
  const [baseUrl, setBaseUrl] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [appKey, setAppKey] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [appName, setAppName] = useState('hitomi-enhancer');
  const [clientId, setClientId] = useState('');
  const [gClientId, setGClientId] = useState('');
  // 回调地址由扩展 ID 决定，用户在 Azure / Google Cloud 里要原样登记这一个
  const [redirect, setRedirect] = useState('');
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err' | 'info'; text: string }>({ kind: 'info', text: '' });
  const [busy, setBusy] = useState('');
  const [conflict, setConflict] = useState<ConflictSummary | null>(null);
  // 该 WebDAV 地址的 host 权限是否已授予。
  // 为什么设置页要盯着这个：扩展只有 optional_host_permissions，没授权时跨域 fetch 一律报 "Failed to fetch"，
  // 而浏览器不会自己弹窗 —— 用户只会看到「同步失败」。
  const [perm, setPerm] = useState<'unknown' | 'granted' | 'missing'>('unknown');
  // 设置页要跟面板一样服从「显示功能说明」。这里不引 loadSettings（那会把整套 normalize + 迁移逻辑拉进来），
  // 只读 ui.showHints 一个字段：缺省（老配置还没写过这个键）一律当作 true。
  const [showHints, setShowHints] = useState(true);

  async function refresh() {
    const r = await send<Reply>('sync-status');
    if (r.ok && r.status) {
      setStatus(r.status);
      setProvider(r.status.provider);
    }
  }

  useEffect(() => {
    void refresh();
    setRedirect(chrome.identity.getRedirectURL());
    // 凭据字段不回显（没有读取明文的接口），只告诉用户「已经填过」
    void chrome.storage.local.get('sync:meta').then((cfg) => {
      const creds = (cfg['sync:meta'] as { creds?: Record<string, string> } | undefined)?.creds ?? {};
      setBaseUrl(creds.baseUrl ?? '');
      setUsername(creds.username ?? '');
      setAppKey(creds.appKey ?? '');
      setAppName(creds.appName ?? 'hitomi-enhancer');
      setClientId(creds.onedriveClientId ?? '');
      setGClientId(creds.gdriveClientId ?? '');
      if (creds.password) setPassword('__KEEP__');
      if (creds.secretKey) setSecretKey('__KEEP__');
    });
  }, []);

  const hasPass = password === '__KEEP__';
  const hasSecret = secretKey === '__KEEP__';
  const origin = originFromBaseUrl(baseUrl);

  // 地址一改就重新查一次授权状态（输入法每敲一个字符都会触发，所以只查不问）
  useEffect(() => {
    if (provider !== 'webdav' || !origin) {
      setPerm('unknown');
      return;
    }
    let alive = true;
    void chrome.permissions.contains({ origins: [origin + '/*'] }).then((got) => {
      if (alive) setPerm(got ? 'granted' : 'missing');
    });
    return () => {
      alive = false;
    };
  }, [provider, origin]);

  // 申请该地址的 host 权限。
  // 必须在用户手势的调用栈里执行（点击 → 同步走到 permissions.request），所以 save()/test() 一开始就调用它，不能等 await send(...) 回来再申请。
  async function requestHost(what: string): Promise<boolean> {
    if (provider !== 'webdav') return true;
    const pattern = originPatternOf(baseUrl);
    if (!pattern) {
      setMsg({ kind: 'err', text: `WebDAV 地址填得不对，无法解析出站点：${baseUrl || '（空）'}` });
      return false;
    }
    const granted = await chrome.permissions.request({ origins: [pattern] });
    setPerm(granted ? 'granted' : 'missing');
    if (!granted) {
      setMsg({
        kind: 'err',
        text: `未授予访问 ${origin} 的权限，${what}无法工作。点「重新授权」再试一次。`,
      });
    }
    return granted;
  }

  async function save() {
    setBusy('save');
    setMsg({ kind: 'info', text: '' });
    if (!(await requestHost('保存配置'))) {
      setBusy('');
      return;
    }
    const input: Record<string, unknown> = { provider };
    if (provider === 'webdav') {
      input.webdav = {
        baseUrl,
        username,
        ...(hasPass ? {} : { password }),
      };
    } else if (provider === 'onedrive') {
      input.onedrive = { clientId };
    } else if (provider === 'gdrive') {
      input.gdrive = { clientId: gClientId };
    } else if (provider === 'baidu') {
      input.baidu = {
        appKey,
        appName,
        ...(hasSecret ? {} : { secretKey }),
      };
    }
    const r = await send<Reply>('sync-config', { input });
    setBusy('');
    setMsg(r.ok ? { kind: 'ok', text: r.detail ?? '已保存' } : { kind: 'err', text: r.error ?? '保存失败' });
    await refresh();
  }

  async function test() {
    if (!(await requestHost('测试连接'))) return;
    setBusy('test');
    const r = await send<Reply & { detail: string }>('sync-test');
    setBusy('');
    setMsg({ kind: r.ok ? 'ok' : 'err', text: r.detail ?? (r.error || '未知结果') });
  }

  async function first(policy?: 'merge' | 'local' | 'remote') {
    if (!(await requestHost('连接云端'))) return;
    setBusy('first');
    setMsg({ kind: 'info', text: '正在与云端比对…' });
    const r = await send<Reply>('sync-first', policy ? { policy } : {});
    setBusy('');
    if (r.needsResolve && r.conflict) {
      setConflict(r.conflict);
      setMsg({ kind: 'info', text: '云端已有数据，请先选择合并策略。' });
    } else if (r.ok) {
      setConflict(null);
      setMsg({ kind: 'ok', text: r.detail ?? '已连接' });
    } else {
      setMsg({ kind: 'err', text: r.error ?? '连接失败' });
    }
    await refresh();
  }

  async function now() {
    setBusy('now');
    setMsg({ kind: 'info', text: '同步中…' });
    const r = await send<Reply>('sync-now');
    setBusy('');
    setMsg(r.ok ? { kind: 'ok', text: r.detail ?? '已同步' } : { kind: 'err', text: r.error ?? '同步失败' });
    await refresh();
  }

  async function baiduAuth() {
    setBusy('auth');
    const begin = await send<Reply>('sync-baidu-auth');
    if (!begin.ok || !begin.url) {
      setBusy('');
      setMsg({ kind: 'err', text: begin.error ?? '拿不到授权地址' });
      return;
    }
    try {
      // Edge 不支持 identity.getAuthToken，launchWebAuthFlow 是唯一可行路径
      const redirect = await chrome.identity.launchWebAuthFlow({ url: begin.url, interactive: true });
      if (!redirect) {
        setMsg({ kind: 'err', text: '授权窗口没有返回回调地址' });
        return;
      }
      const u = new URL(redirect);
      const code = u.searchParams.get('code') ?? '';
      const state = u.searchParams.get('state') ?? '';
      const r = await send<Reply>('sync-baidu-code', { code, state });
      setMsg(r.ok ? { kind: 'ok', text: r.detail ?? '授权成功' } : { kind: 'err', text: r.error ?? '换取 token 失败' });
      await refresh();
    } catch (e) {
      setMsg({ kind: 'err', text: `授权窗口被关闭或失败：${e instanceof Error ? e.message : String(e)}` });
    } finally {
      setBusy('');
    }
  }

  /**
   * OneDrive / Google Drive 授权。与百度不同的是它们的 code 换 token 需要 **PKCE verifier**，
   * 而 verifier 存在 background（sync:meta）里，所以整段拆成「起流程 → 开窗口 → 交回 code」三步。
   */
  async function oauthAuth(backend: 'onedrive' | 'gdrive') {
    setBusy('auth');
    setMsg({ kind: 'info', text: '正在准备授权…' });
    // 授权域名必须此刻就申请：跨域 fetch 没有 host 权限一律被拦，而 await 之后手势就没了
    const granted = await chrome.permissions.request({ origins: OAUTH_ORIGINS[backend] });
    if (!granted) {
      setBusy('');
      setMsg({ kind: 'err', text: '未授予访问微软 / 谷歌授权服务器的权限，授权无法完成' });
      return;
    }
    const begin = await send<Reply>('sync-oauth-begin', { backend });
    if (!begin.ok || !begin.url) {
      setBusy('');
      setMsg({ kind: 'err', text: begin.error ?? '拿不到授权地址' });
      return;
    }
    try {
      const redirectUrl = await chrome.identity.launchWebAuthFlow({ url: begin.url, interactive: true });
      if (!redirectUrl) {
        setMsg({ kind: 'err', text: '授权窗口没有返回回调地址' });
        return;
      }
      const u = new URL(redirectUrl);
      // 用户在授权页点了「拒绝」时，回调里带的是 error 而不是 code
      const denied = u.searchParams.get('error');
      if (denied) {
        setMsg({ kind: 'err', text: `授权被拒绝：${u.searchParams.get('error_description') ?? denied}` });
        return;
      }
      const r = await send<Reply>('sync-oauth-code', {
        backend,
        code: u.searchParams.get('code') ?? '',
        state: u.searchParams.get('state') ?? '',
      });
      setMsg(r.ok ? { kind: 'ok', text: r.detail ?? '授权成功' } : { kind: 'err', text: r.error ?? '换取 token 失败' });
      await refresh();
    } catch (e) {
      setMsg({ kind: 'err', text: `授权窗口被关闭或失败：${e instanceof Error ? e.message : String(e)}` });
    } finally {
      setBusy('');
    }
  }

  async function disconnect(removeRemote: boolean) {
    const warn = removeRemote ? '确定要删除云端同步文件吗？其它设备将无法再同步。' : '确定断开同步吗？云端文件会保留。';
    if (!confirm(warn)) return;
    setBusy('disc');
    const r = await send<Reply>('sync-disconnect', { removeRemote });
    setBusy('');
    setMsg(r.ok ? { kind: 'ok', text: r.detail ?? '已断开' } : { kind: 'err', text: r.error ?? '断开失败' });
    setConflict(null);
    await refresh();
  }

  useEffect(() => {
    let revision = 0;
    let mounted = true;
    let enabled = true;
    const watcher = watchTheme(DEFAULT_THEME, (dark) => document.documentElement.classList.toggle('he-dark', enabled && dark));
    const apply = (raw: unknown): void => {
      const current = raw as { enabled?: boolean; ui?: { showHints?: boolean; theme?: unknown } } | undefined;
      enabled = current?.enabled !== false;
      setShowHints(current?.ui?.showHints !== false);
      watcher.update(normalizeTheme(current?.ui?.theme));
    };
    const onChanged = (ch: Record<string, chrome.storage.StorageChange>, area: string) => {
      if (area !== 'local' || !ch.settings) return;
      revision++;
      apply(ch.settings.newValue);
    };
    chrome.storage.onChanged.addListener(onChanged);
    const startRevision = revision;
    void chrome.storage.local.get('settings').then((c) => {
      if (mounted && revision === startRevision) apply(c.settings);
    }).catch(() => undefined);
    return () => {
      mounted = false;
      watcher.dispose();
      chrome.storage.onChanged.removeListener(onChanged);
    };
  }, []);

  return (
    <div class={showHints ? 'wrap' : 'wrap no-hints'}>
      <div>
        <h1>云同步</h1>
        <p class="lead">
          同步「设置 + 三个标签栏 + 自动翻译的标签译文」。下载目录、词库缓存、翻译缓存这类设备级数据不会同步。
        </p>
      </div>

      <div class="card">
        <h2>当前状态</h2>
        <div class="status">
          <div class="line">
            <span class="k">后端</span>
            <span class="v">{status?.label ?? '读取中…'}</span>
          </div>
          <div class="line">
            <span class="k">状态</span>
            <span class="v">{status?.summary ?? '—'}</span>
          </div>
          <div class="line">
            <span class="k">上次同步</span>
            <span class="v">{fmt(status?.lastSyncAt ?? 0)}</span>
          </div>
          <div class="line">
            <span class="k">本地版本</span>
            <span class="v">rev {status?.rev ?? 0} · 设备 {status?.deviceId ?? '—'}</span>
          </div>
          {status?.remote ? (
            <div class="line">
              <span class="k">云端</span>
              <span class="v">
                {status.remote.tags} 条标签 · {status.remote.settings} 项设置 · {status.remote.autoTags} 条自动翻译 ·{' '}
                {fmt(status.remote.updatedAt)}
              </span>
            </div>
          ) : null}
          {status?.lastError ? (
            <div class="line">
              <span class="k">上次错误</span>
              <span class="v">{status.lastError}</span>
            </div>
          ) : null}
        </div>
        <div class="actions">
          <button class="primary" disabled={!status?.configured || !!busy} onClick={() => void now()}>
            {busy === 'now' ? '同步中…' : '立即同步'}
          </button>
          <button disabled={!status?.configured || !!busy} onClick={() => void test()}>
            {busy === 'test' ? '测试中…' : '测试连接'}
          </button>
          <button class="danger" disabled={provider === 'off' || !!busy} onClick={() => void disconnect(false)}>
            断开同步
          </button>
        </div>
      </div>

      <div class="card">
        <h2>选择后端</h2>
        <p class="sub">同时只能用一家；换后端会重新走一次「首次连接」比对。</p>
        <div class="row">
          <label for="prov">后端</label>
          <select id="prov" value={provider} onChange={(e) => setProvider((e.target as HTMLSelectElement).value as ProviderId | 'off')}>
            <option value="off">不启用</option>
            <option value="webdav">WebDAV（坚果云 / Nextcloud / 自建）</option>
            <option value="onedrive">OneDrive（微软账号）</option>
            <option value="gdrive">Google Drive（谷歌账号）</option>
            <option value="baidu">百度网盘（实验性）</option>
          </select>
        </div>

        {provider === 'webdav' ? (
          <>
            <div class="row">
              <label for="base">WebDAV 地址</label>
              <input id="base" type="url" value={baseUrl} onInput={(e) => setBaseUrl((e.target as HTMLInputElement).value)} placeholder="https://dav.jianguoyun.com/dav/hitomi" />
            </div>
            <p class="hint hint-desc">坚果云填「https://dav.jianguoyun.com/dav/」，密码用「应用密码」而不是登录密码。</p>
            {/* 权限状态必须显式摆出来：没授权时扩展的跨域 fetch 一律失败，
                浏览器又不会主动弹窗，用户只会看到一句「同步失败」无从下手。 */}
            {origin ? (
              <div class="row">
                <label>访问权限</label>
                <span class={`v perm ${perm}`}>
                  {perm === 'granted'
                    ? `已授权访问 ${origin}`
                    : perm === 'missing'
                      ? `尚未授权访问 ${origin}，保存配置时会向你申请`
                      : '检查中…'}
                </span>
                {perm === 'missing' ? (
                  <button class="primary" disabled={!!busy} onClick={() => void requestHost('同步')}>
                    重新授权
                  </button>
                ) : null}
              </div>
            ) : null}
            <div class="row">
              <label for="user">用户名</label>
              <input id="user" type="text" value={username} onInput={(e) => setUsername((e.target as HTMLInputElement).value)} />
            </div>
            <div class="row">
              <label for="pass">密码 / 应用密码</label>
              <input
                id="pass"
                type="password"
                value={hasPass ? '' : password}
                placeholder={hasPass ? '已保存（留空则不修改）' : ''}
                onInput={(e) => setPassword((e.target as HTMLInputElement).value || (hasPass ? '__KEEP__' : ''))}
              />
            </div>
          </>
        ) : null}

        {provider === 'onedrive' ? (
          <>
            <div class="row">
              <label for="od-cid">client_id</label>
              <input
                id="od-cid"
                type="text"
                value={clientId}
                onInput={(e) => setClientId((e.target as HTMLInputElement).value)}
                placeholder="Azure 应用注册里的「应用程序(客户端) ID」"
              />
            </div>
            <div class="row">
              <label>回调地址</label>
              <span class="v mono">{redirect || '读取中…'}</span>
            </div>
            <p class="hint hint-desc">
              在 Azure 门户建「应用注册」→ 平台选「移动和桌面应用程序」→ 重定向 URI 填上面这一整行；API 权限加
              Microsoft Graph 的 <code>Files.ReadWrite.AppFolder</code>（委托）。只申请这一项，扩展碰不到你网盘里的其它文件。
            </p>
            <div class="actions">
              <button disabled={!clientId || !!busy} onClick={() => void oauthAuth('onedrive')}>
                {busy === 'auth' ? '授权中…' : '授权并连接'}
              </button>
            </div>
            <div class="tip">
              数据写在应用私有目录 <code>special/approot/hitomi-enhancer/</code>，「我的文件」里看不到，卸载应用才会清除。
              授权走 code + PKCE（S256），client_secret 不存在也不存在泄露问题。
            </div>
          </>
        ) : null}

        {provider === 'gdrive' ? (
          <>
            <div class="row">
              <label for="gd-cid">client_id</label>
              <input
                id="gd-cid"
                type="text"
                value={gClientId}
                onInput={(e) => setGClientId((e.target as HTMLInputElement).value)}
                placeholder="Google Cloud OAuth 2.0 客户端 ID"
              />
            </div>
            <div class="row">
              <label>回调地址</label>
              <span class="v mono">{redirect || '读取中…'}</span>
            </div>
            <p class="hint hint-desc">
              Google Cloud Console 建 OAuth 客户端，类型必须选「Web 应用」（「桌面应用」只收 loopback 端口，扩展没法监听），
              并把上面这一整行填进「已获授权的重定向 URI」。
            </p>
            <div class="actions">
              <button disabled={!gClientId || !!busy} onClick={() => void oauthAuth('gdrive')}>
                {busy === 'auth' ? '授权中…' : '授权并连接'}
              </button>
            </div>
            <div class="tip">
              只用 <code>drive.appdata</code> 这一个 scope —— 它属于「非敏感」范围，不需要 Google 的安全评估与隐私政策审核。
              数据落在 appDataFolder，你在网盘里看不到也删不掉单个文件。
            </div>
          </>
        ) : null}

        {provider === 'baidu' ? (
          <>
            <div class="row">
              <label for="ak">AppKey</label>
              <input id="ak" type="text" value={appKey} onInput={(e) => setAppKey((e.target as HTMLInputElement).value)} />
            </div>
            <div class="row">
              <label for="sk">SecretKey</label>
              <input
                id="sk"
                type="password"
                value={hasSecret ? '' : secretKey}
                placeholder={hasSecret ? '已保存（留空则不修改）' : ''}
                onInput={(e) => setSecretKey((e.target as HTMLInputElement).value || (hasSecret ? '__KEEP__' : ''))}
              />
            </div>
            <div class="row">
              <label for="an">应用名</label>
              <input id="an" type="text" value={appName} onInput={(e) => setAppName((e.target as HTMLInputElement).value)} />
            </div>
            <p class="hint hint-desc">文件会写到 /apps/{appName || 'hitomi-enhancer'}/ 下。</p>
            <div class="actions">
              <button disabled={!appKey || !!busy} onClick={() => void baiduAuth()}>
                {busy === 'auth' ? '授权中…' : '授权并连接'}
              </button>
            </div>
            <div class="tip">
              百度网盘是<strong>实验性</strong>后端，有三条硬约束：
              <ol>
                <li>上传权限要在开放平台单独申请，并完成实名与应用上线审核；没开通时接口返回 31024。</li>
                <li>refresh_token 一次性，用过即失效，本机必须原子写回，中途失败需重新授权。</li>
                <li>上传域名要动态获取，且只能写 /apps/&lt;应用名&gt;/ 目录。</li>
              </ol>
              不想折腾这些就选 WebDAV。
            </div>
          </>
        ) : null}

        <div class="actions">
          <button class="primary" disabled={!!busy} onClick={() => void save()}>
            {busy === 'save' ? '保存中…' : '保存配置'}
          </button>
          <button disabled={provider === 'off' || !!busy} onClick={() => void first()}>
            {busy === 'first' ? '比对中…' : '连接并首次同步'}
          </button>
        </div>
        <Msg kind={msg.kind} text={msg.text} />
      </div>

      {conflict || status?.needsResolve ? (
        <div class="card">
          <h2>云端已有数据</h2>
          <p class="sub">
            {conflict
              ? `云端 ${conflict.remoteTags} 条标签（其中 ${conflict.remoteOnlyTags} 条本地没有），本地独有 ${conflict.localOnlyTags} 条，同一条但归属不同 ${conflict.conflictingTags} 条，设置项差异 ${conflict.differingSettings} 项。`
              : '首次连接还没选策略。'}
          </p>
          <div class="radios">
            <label class={busy === 'first' ? '' : 'on'}>
              <input type="radio" name="pol" checked onChange={() => void first('merge')} />
              <span>
                <b>合并两边（推荐）</b>
                <span>同一项按「谁更新」取舍；首次合并不传播删除，所以两边都不会丢东西。</span>
              </span>
            </label>
            <label>
              <input type="radio" name="pol" onChange={() => void first('local')} />
              <span>
                <b>以本机为准</b>
                <span>用本机数据覆盖云端。适合另一台设备的数据已经不要了。</span>
              </span>
            </label>
            <label>
              <input type="radio" name="pol" onChange={() => void first('remote')} />
              <span>
                <b>以云端为准</b>
                <span>云端覆盖本机（覆盖前会把本机当前数据备份到 sync:meta.backup）。</span>
              </span>
            </label>
          </div>
        </div>
      ) : null}

      <div class="card">
        <h2>危险操作</h2>
        <p class="sub">删除云端文件会连带删掉 .bak 备份，其它设备之后无法再同步。</p>
        <div class="actions">
          <button class="danger" disabled={provider === 'off' || !!busy} onClick={() => void disconnect(true)}>
            断开并删除云端文件
          </button>
        </div>
      </div>
    </div>
  );
}

const root = document.getElementById('root');
if (root) render(<App />, root);
