/**
 * WebDAV 站点 origin 解析（v0.6.3 新增）。
 *
 * 为什么单独成一个纯函数：manifest 里只有 optional_host_permissions，跨域 fetch 必须
 * 先拿到用户对该 origin 的授权（chrome.permissions.request 的 origins 要写成
 * `origin/*` 形式，多一个路径段就会整条失效）。设置页要拿它去请求权限，自测要覆盖它，
 * 所以从 UI 里拆出来，不碰 chrome API。
 */

/**
 * 从用户填的 baseUrl 取 origin；解析不了（或不是 http/https）返回 null。
 *
 * 只保留 `协议://主机[:端口]`：
 *  - 坚果云为 https://dav.jianguoyun.com/dav/ → https://dav.jianguoyun.com
 *  - 自建常见 http://192.168.1.10:5005/dav → http://192.168.1.10:5005
 * 路径与查询串都要丢掉 —— 权限是按 origin 授的，带路径会被当成非法 pattern。
 */
export function originFromBaseUrl(baseUrl: string): string | null {
  const raw = (baseUrl ?? '').trim();
  if (!raw) return null;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    // 用户常只填主机名（dav.jianguoyun.com/dav），补 https 再试一次
    try {
      u = new URL('https://' + raw.replace(/^\/+/, ''));
    } catch {
      return null;
    }
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
  if (!u.hostname) return null;
  return u.origin;
}

/** chrome.permissions.request 需要的 match pattern（origin + `/*`） */
export function originPatternOf(baseUrl: string): string | null {
  const origin = originFromBaseUrl(baseUrl);
  return origin ? origin + '/*' : null;
}
