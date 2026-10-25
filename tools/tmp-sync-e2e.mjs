/**
 * 云同步**编排层** E2E（node 直接跑）：桩一套 chrome 存储 + 假 WebDAV 服务器，
 * 跑真实的 `src/background/sync.ts`。
 *
 * 纯逻辑和单个 provider 都有各自的 selftest，但「首次连接三选一 / 合并后回写 /
 * 词库更新剪掉自动翻译 / 断开」这些跨层行为只有串起来才看得出来，也是最容易
 * 出现「逻辑都对、顺序错了」的地方。
 *
 * 运行：node tools/tmp-sync-e2e.mjs
 */
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const outdir = mkdtempSync(path.join(tmpdir(), 'he-sync-e2e-'));

// ---------------------------------------------------------------- chrome 桩
/**
 * 只需要 storage.local / storage.onChanged / alarms。
 * `onChanged` 必须**异步**派发：同步代码里靠 quietUntil 时间窗挡自己的写入，
 * 同步派发会让那条逻辑看起来是对的，其实线上是异步的。
 */
const store = new Map();
const changeListeners = [];
const alarmListeners = [];
const createdAlarms = [];

const chromeStub = {
  storage: {
    local: {
      async get(keys) {
        const out = {};
        const want = keys == null ? [...store.keys()] : Array.isArray(keys) ? keys : typeof keys === 'string' ? [keys] : Object.keys(keys);
        for (const k of want) if (store.has(k)) out[k] = structuredClone(store.get(k));
        return out;
      },
      async set(obj) {
        const changes = {};
        for (const [k, v] of Object.entries(obj)) {
          const old = store.get(k);
          store.set(k, structuredClone(v));
          changes[k] = { oldValue: old, newValue: structuredClone(v) };
        }
        setTimeout(() => {
          for (const fn of changeListeners) {
            try {
              fn(changes, 'local');
            } catch {
              /* 监听器自己抛错不影响写入 */
            }
          }
        }, 0);
      },
      async remove(keys) {
        const list = Array.isArray(keys) ? keys : [keys];
        const changes = {};
        for (const k of list) {
          if (store.has(k)) {
            changes[k] = { oldValue: store.get(k) };
            store.delete(k);
          }
        }
        setTimeout(() => {
          for (const fn of changeListeners) {
            try {
              fn(changes, 'local');
            } catch {
              /* ignore */
            }
          }
        }, 0);
      },
    },
    onChanged: {
      addListener: (fn) => changeListeners.push(fn),
    },
  },
  alarms: {
    async create(name, info) {
      createdAlarms.push({ name, info });
    },
    async get(name) {
      return createdAlarms.find((a) => a.name === name);
    },
    onAlarm: { addListener: (fn) => alarmListeners.push(fn) },
  },
};
globalThis.chrome = chromeStub;

buildSync({
  entryPoints: [path.join(here, '..', 'src', 'background', 'sync.ts')],
  outfile: path.join(outdir, 'syncBG.cjs'),
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node18',
  logLevel: 'silent',
});

const S = await import(url(path.join(outdir, 'syncBG.cjs')));

function url(p) {
  return new URL(`file://${p.replace(/\\/g, '/')}`).href;
}

// ---------------------------------------------------------------- 断言框架
const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push({ ok: true, name });
  } catch (e) {
    results.push({ ok: false, name, err: e && e.message ? e.message : String(e) });
  }
}
function eq(actual, expected, label) {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(expected);
  if (a !== b) throw new Error(`${label || ''} 期望 ${b}，实际 ${a}`);
}
function ok(v, label) {
  if (!v) throw new Error(label || '断言失败');
}

// ---------------------------------------------------------------- 假 WebDAV
function startDav() {
  const files = new Map();
  const dirs = new Set(['/dav']);
  let seq = 0;
  const srv = createServer((req, res) => {
    const u = new URL(req.url, 'http://127.0.0.1');
    const p = decodeURIComponent(u.pathname);
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf8');
      if (req.method === 'PROPFIND') {
        if (dirs.has(p)) return void res.writeHead(207).end('<d:multistatus xmlns:d="DAV:"/>');
        const f = files.get(p);
        if (!f) return void res.writeHead(404).end();
        res.writeHead(207, { 'Content-Type': 'application/xml' });
        return void res.end(
          `<d:multistatus xmlns:d="DAV:"><d:response><d:propstat><d:prop><d:getcontentlength>${Buffer.byteLength(f.body, 'utf8')}</d:getcontentlength><d:getetag>"${f.etag}"</d:getetag></d:prop></d:propstat></d:response></d:multistatus>`
        );
      }
      if (req.method === 'MKCOL') {
        if (dirs.has(p)) return void res.writeHead(405).end();
        dirs.add(p);
        return void res.writeHead(201).end();
      }
      if (req.method === 'GET') {
        const f = files.get(p);
        if (!f) return void res.writeHead(404).end();
        res.writeHead(200, { ETag: `"${f.etag}"` });
        return void res.end(f.body);
      }
      if (req.method === 'PUT') {
        files.set(p, { body, etag: `e${++seq}` });
        return void res.writeHead(201).end();
      }
      if (req.method === 'MOVE') {
        const dest = decodeURIComponent(new URL(req.headers.destination).pathname);
        const src = files.get(p);
        if (!src) return void res.writeHead(404).end();
        files.set(dest, { body: src.body, etag: `e${++seq}` });
        files.delete(p);
        return void res.writeHead(201).end();
      }
      if (req.method === 'DELETE') {
        files.delete(p);
        return void res.writeHead(204).end();
      }
      res.writeHead(405).end();
    });
  });
  return new Promise((resolve) => {
    srv.listen(0, '127.0.0.1', () => {
      resolve({
        base: `http://127.0.0.1:${srv.address().port}/dav`,
        files,
        dirs,
        close: () => new Promise((r) => srv.close(r)),
      });
    });
  });
}

const FILE = '/dav/hitomi-enhancer/sync.json';
const settingsOf = () => store.get('settings');
const metaOf = () => store.get('sync:meta');
const autoOf = () => store.get('tagAuto');

const dav = await startDav();

// 起始状态：一份干净设置 + 两条本地标签
await chromeStub.storage.local.set({
  settings: {
    enabled: true,
    filter: { enabled: false, types: [], languages: [], minPages: 0, maxPages: 0, autoNext: false, blacklist: [] },
    highlight: { favorite: ['female:apron'], disliked: [], blocked: [], picking: 'off' },
    enhance: { expandTags: true, showPages: true, previewNewTab: false, pageJump: true, seamless: false, seamlessPages: 10, readerOverlay: true },
    download: { archive: 'none', concurrency: 8, format: 'webp', historyLimit: 20, resume: true, volumeMB: 0 },
    translate: { ui: false, tags: true, titles: false, target: 'zh-Hans', provider: 'bing', offlineDict: true },
    adblock: { enabled: true, useSubscriptions: true, subscriptions: [], subsUpdatedAt: 0 },
    reader: { mode: 'scroll', fit: 'page', preload: 10, shortcuts: true },
    ui: { sidebarOpen: true },
  },
  tagAuto: { 'zh-Hans|female:apron': '围裙' },
});

// ---------------------------------------------------------------- [1] 配置
await check('syncStatus：未配置时 provider=off、configured=false', async () => {
  const s = await S.syncStatus();
  eq(s.provider, 'off', 'provider');
  eq(s.configured, false, 'configured');
  eq(s.summary, '未启用', 'summary');
});

await check('syncConfigure：地址不是 http(s) 时拒绝，不改 meta', async () => {
  const r = await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: 'dav.example.com', username: 'u', password: 'p' } });
  eq(r.ok, false, 'ok');
  eq(metaOf()?.provider, undefined, 'meta 没被改');
});

await check('syncConfigure：保存 WebDAV 后 configured=true，且末尾斜杠被去掉', async () => {
  const r = await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: `${dav.base}//`, username: 'u', password: 'p' } });
  eq(r.ok, true, 'ok');
  const s = await S.syncStatus();
  eq(s.provider, 'webdav', 'provider');
  eq(s.configured, true, 'configured');
  eq(metaOf().creds.baseUrl, dav.base, 'baseUrl 已归一化');
});

await check('syncConfigure：只改用户名不会清掉密码', async () => {
  await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: dav.base, username: 'u2' } });
  eq(metaOf().creds.password, 'p', '密码保留');
  eq(metaOf().creds.username, 'u2', '用户名已更新');
});

await check('syncTest：假服务器可达 → ok', async () => {
  const r = await S.syncTest();
  eq(r.ok, true, `应成功，实际 ${r.detail}`);
});

// ---------------------------------------------------------------- [2] 首连
await check('syncFirst：云端为空时直接推送，不问策略', async () => {
  const r = await S.syncFirst();
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  eq(r.needsResolve, undefined, '不需要用户裁决');
  ok(dav.files.has(FILE), '云端已生成 sync.json');
});

await check('syncFirst：推送内容含本地标签与自动翻译', async () => {
  const doc = JSON.parse(dav.files.get(FILE).body);
  eq(doc.app, 'hitomi-enhancer', 'app');
  ok(doc.tags['female:apron'], '标签已上传');
  eq(doc.tags['female:apron'].l, 'favorite', '标签归属');
  eq(doc.autoTags['zh-Hans|female:apron'].v, '围裙', '自动翻译已上传');
});

await check('syncFirst：已选过策略后 needsResolve 复位、lastSyncAt 有值', async () => {
  const s = await S.syncStatus();
  eq(s.needsResolve, false, 'needsResolve');
  ok(s.lastSyncAt > 0, 'lastSyncAt');
  eq(s.pending, false, 'pending');
});

await check('syncFirst：不同步设备级字段（download.concurrency 不在文档里）', async () => {
  const doc = JSON.parse(dav.files.get(FILE).body);
  ok(!doc.settings['download.concurrency'], '不应包含 download.concurrency');
  ok(!doc.settings['enabled'], '不应包含总开关 enabled');
  ok(doc.settings['reader.preload'], '应包含 reader.preload');
});

// ---------------------------------------------------------------- [3] 改动 → 同步
await check('改本地标签后 syncNow：新标签出现在云端', async () => {
  const cur = settingsOf();
  await chromeStub.storage.local.set({
    settings: { ...cur, highlight: { ...cur.highlight, favorite: [...cur.highlight.favorite, 'female:glasses'] } },
  });
  const r = await S.syncNow('manual');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  const doc = JSON.parse(dav.files.get(FILE).body);
  eq(doc.tags['female:glasses'].l, 'favorite', '新标签已上传');
});

await check('删本地标签后 syncNow：云端留墓碑 l:none（不是消失）', async () => {
  const cur = settingsOf();
  await chromeStub.storage.local.set({
    settings: { ...cur, highlight: { ...cur.highlight, favorite: cur.highlight.favorite.filter((t) => t !== 'female:glasses') } },
  });
  const r = await S.syncNow('manual');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  const doc = JSON.parse(dav.files.get(FILE).body);
  eq(doc.tags['female:glasses'].l, 'none', '墓碑');
});

await check('本地设置项变化后 syncNow：云端同步该叶子的新值', async () => {
  const cur = settingsOf();
  await chromeStub.storage.local.set({ settings: { ...cur, reader: { ...cur.reader, preload: 25 } } });
  await S.syncNow('manual');
  const doc = JSON.parse(dav.files.get(FILE).body);
  eq(doc.settings['reader.preload'].v, 25, 'reader.preload');
});

// ---------------------------------------------------------------- [4] 回写本地
await check('云端被另一设备改了 → syncNow 合并后回写本地（本地拿到云端新增）', async () => {
  const doc = JSON.parse(dav.files.get(FILE).body);
  doc.tags['male:glasses'] = { l: 'disliked', t: Date.now() + 5000, d: 'd-other' };
  dav.files.set(FILE, { body: JSON.stringify(doc), etag: 'remote-1' });
  const r = await S.syncNow('manual');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  ok(settingsOf().highlight.disliked.includes('male:glasses'), '本地已拿到云端新增标签');
});

await check('合并后本地墓碑不复活（被删的 female:glasses 仍不在本地列表）', async () => {
  ok(!settingsOf().highlight.favorite.includes('female:glasses'), '不该复活');
});

await check('回写本地后再同步一次不会把自己写的数据又标成 pending', async () => {
  await new Promise((r) => setTimeout(r, 20)); // 让 onChanged 派发完
  const r = await S.syncNow('manual');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  eq(metaOf().pending, false, 'pending 应为 false');
});

// ---------------------------------------------------------------- [5] 词库剪枝
await check('词库收录自动翻译的标签后：本地自动翻译被剪掉、云端写墓碑', async () => {
  await chromeStub.storage.local.set({
    'ehtag:dict': { updatedAt: Date.now(), count: 1, map: { 'female:apron': '围裙（词库）' } },
  });
  const r = await S.syncNow('manual');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  const auto = autoOf() ?? {};
  ok(!('zh-Hans|female:apron' in auto), `本地自动翻译应被剪掉，实际 ${JSON.stringify(auto)}`);
});

await check('剪枝结果以墓碑形式上云（v 为空串）', async () => {
  const doc = JSON.parse(dav.files.get(FILE).body);
  const ent = doc.autoTags['zh-Hans|female:apron'];
  ok(ent, '云端有该条');
  eq(ent.v, '', 'v 应为空（墓碑）');
});

// ---------------------------------------------------------------- [6] 首次冲突裁决
await check('云端已有数据且未选策略 → needsResolve + 冲突概览', async () => {
  await S.syncDisconnect(false);
  // 云端塞一份「另一台设备」的文档
  const other = {
    app: 'hitomi-enhancer',
    version: 1,
    updatedAt: Date.now() - 1000,
    device: 'd-other',
    rev: 7,
    tags: { 'female:yuri': { l: 'favorite', t: Date.now() - 1000, d: 'd-other' } },
    settings: { 'reader.preload': { v: 30, t: Date.now() - 1000, d: 'd-other' } },
    autoTags: {},
  };
  dav.files.set(FILE, { body: JSON.stringify(other), etag: 'remote-2' });
  // 断开后 meta 被清空，重新配置回同一个地址
  await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: dav.base, username: 'u', password: 'p' } });
  const r = await S.syncFirst();
  eq(r.ok, false, 'ok');
  eq(r.needsResolve, true, 'needsResolve');
  ok(r.conflict, '有冲突概览');
  ok(r.conflict.remoteOnlyTags >= 1, `云端独有应 >=1，实际 ${r.conflict.remoteOnlyTags}`);
  eq(metaOf().needsResolve, true, 'meta.needsResolve');
});

await check('选「合并」：两边标签都在，不传播删除', async () => {
  const r = await S.syncFirst('merge');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  const hs = settingsOf().highlight;
  ok(hs.favorite.includes('female:apron'), '本地原有还在');
  ok(hs.favorite.includes('female:yuri'), '云端那条已合并进来');
  eq(metaOf().needsResolve, false, 'needsResolve 复位');
});

await check('选「以云端为准」：覆盖前把本地存进 backup', async () => {
  await S.syncDisconnect(false);
  dav.files.set(FILE, {
    body: JSON.stringify({
      app: 'hitomi-enhancer',
      version: 1,
      updatedAt: Date.now() - 500,
      device: 'd-other',
      rev: 9,
      tags: { 'female:yuri': { l: 'favorite', t: Date.now() - 500, d: 'd-other' } },
      settings: { 'reader.preload': { v: 40, t: Date.now() - 500, d: 'd-other' } },
      autoTags: {},
    }),
    etag: 'remote-3',
  });
  await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: dav.base, username: 'u', password: 'p' } });
  await S.syncFirst();
  const r = await S.syncFirst('remote');
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  const m = metaOf();
  ok(m.backup && m.backup.doc, '有本地备份');
  ok(settingsOf().highlight.favorite.includes('female:yuri'), '云端标签已落地');
  eq(settingsOf().reader.preload, 40, '云端设置已落地');
});

// ---------------------------------------------------------------- [7] 断开
await check('syncDisconnect(false)：保留云端文件、meta 清空但 deviceId 保留', async () => {
  const devBefore = metaOf().deviceId;
  const r = await S.syncDisconnect(false);
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  ok(dav.files.has(FILE), '云端文件仍在');
  eq(metaOf().provider, 'off', 'provider 已关');
  eq(metaOf().deviceId, devBefore, 'deviceId 保留（不必换新设备身份）');
  eq(metaOf().tags, {}, 'tags 已清空');
});

await check('syncDisconnect(true)：云端文件被删掉', async () => {
  await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: dav.base, username: 'u', password: 'p' } });
  await S.syncFirst();
  ok(dav.files.has(FILE), '先确保有文件');
  const r = await S.syncDisconnect(true);
  eq(r.ok, true, `应成功，实际 ${r.error ?? ''}`);
  ok(!dav.files.has(FILE), '云端文件已删');
});

// ---------------------------------------------------------------- [8] 变更追踪
await check('watchChanges：改设置后 meta.pending=true 并排了 he-sync 闹钟', async () => {
  S.watchChanges();
  await S.syncConfigure({ provider: 'webdav', webdav: { baseUrl: dav.base, username: 'u', password: 'p' } });
  await S.syncFirst();
  await new Promise((r) => setTimeout(r, 20));
  const cur = settingsOf();
  createdAlarms.length = 0;
  await chromeStub.storage.local.set({ settings: { ...cur, ui: { ...cur.ui, sidebarOpen: !cur.ui.sidebarOpen } } });
  // 改动落在 applyLocal 的静默窗口内，markPending 会推迟到窗口结束再登记
  await new Promise((r) => setTimeout(r, 1800));
  eq(metaOf().pending, true, 'pending');
  ok(createdAlarms.some((a) => a.name === 'he-sync'), '已排自动同步闹钟');
});

await check('initSyncAlarms：注册了 he-sync 监听器', async () => {
  S.initSyncAlarms();
  ok(alarmListeners.length > 0, '有监听器');
});

await check('合并不改设备级字段：download.concurrency 保持本机值 8', async () => {
  eq(settingsOf().download.concurrency, 8, 'download.concurrency');
});

// ---------------------------------------------------------------- 汇总
await dav.close();
rmSync(outdir, { recursive: true, force: true });
const failed = results.filter((r) => !r.ok);
for (const r of results) {
  if (r.ok) console.log(`ok   ${r.name}`);
  else console.log(`FAIL ${r.name}\n     ${r.err}`);
}
console.log(`\nPASS: ${results.length - failed.length} 项通过, ${failed.length} 项失败`);
process.exit(failed.length === 0 ? 0 : 1);
