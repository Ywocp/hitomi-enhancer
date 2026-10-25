/**
 * 云同步**后端**自测（node 直接跑）：起一个进程内的假 WebDAV 服务器，跑真实 provider。
 *
 * 为什么必须测这一层：纯逻辑（sync.ts）已经覆盖了合并裁决，但「PUT→PROPFIND 校验→
 * MOVE」「锁文件过期」「备份滚动」「redirect:'manual'」「Basic Auth 中文编码」这些
 * 全是真实服务端行为差异最大的地方，靠读代码看不出对错。
 *
 * 运行：node tools/tmp-provider-selftest.mjs
 */
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const outdir = mkdtempSync(path.join(tmpdir(), 'he-prov-'));

buildSync({
  entryPoints: [path.join(here, '..', 'src', 'shared', 'providers', 'webdav.ts')],
  outfile: path.join(outdir, 'webdav.cjs'),
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node18',
  logLevel: 'silent',
});

const W = await import(url(path.join(outdir, 'webdav.cjs')));

function url(p) {
  return new URL(`file://${p.replace(/\\/g, '/')}`).href;
}

// ---------- 断言框架 ----------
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

// ---------- 极简假 WebDAV 服务器 ----------
/**
 * 只实现本扩展用到的动词：PROPFIND / GET / PUT / MOVE / DELETE / MKCOL。
 * 刻意复刻了两个坑：
 *   - PROPFIND 的 getcontentlength 走真实字节数（`push` 的落盘校验依赖它）
 *   - 可选 `?redirect=1` 让 PUT 返回 301，验证 provider 是拿 `redirect:'manual'`
 *     接住的（跟随跳转会把 PUT 变 GET，静默丢写）
 */
function startDav(opts = {}) {
  const files = new Map(); // path -> { body: string, mtime: number }
  const dirs = new Set(['/dav']);
  const log = [];
  let etagSeq = 0;

  const srv = createServer((req, res) => {
    const u = new URL(req.url, 'http://127.0.0.1');
    const p = decodeURIComponent(u.pathname);
    log.push(`${req.method} ${p}`);

    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf8');

      if (opts.requireAuth && req.headers.authorization !== opts.requireAuth) {
        res.writeHead(401).end('unauthorized');
        return;
      }

      if (req.method === 'PROPFIND') {
        if (dirs.has(p)) {
          res.writeHead(207, { 'Content-Type': 'application/xml' });
          res.end('<?xml version="1.0"?><d:multistatus xmlns:d="DAV:"><d:response><d:href>' + p + '</d:href></d:response></d:multistatus>');
          return;
        }
        const f = files.get(p);
        if (!f) {
          res.writeHead(404).end();
          return;
        }
        const len = Buffer.byteLength(f.body, 'utf8');
        res.writeHead(207, { 'Content-Type': 'application/xml' });
        res.end(
          '<?xml version="1.0"?><d:multistatus xmlns:d="DAV:"><d:response><d:propstat><d:prop>' +
            `<d:getcontentlength>${len}</d:getcontentlength>` +
            `<d:getlastmodified>${new Date(f.mtime).toUTCString()}</d:getlastmodified>` +
            `<d:getetag>"${f.etag}"</d:getetag>` +
            '</d:prop><d:status>HTTP/1.1 200 OK</d:status></d:propstat></d:response></d:multistatus>'
        );
        return;
      }

      if (req.method === 'MKCOL') {
        if (dirs.has(p)) {
          res.writeHead(405).end();
          return;
        }
        dirs.add(p);
        res.writeHead(201).end();
        return;
      }

      if (req.method === 'GET') {
        const f = files.get(p);
        if (!f) {
          res.writeHead(404).end();
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json', ETag: `"${f.etag}"`, 'Last-Modified': new Date(f.mtime).toUTCString() });
        res.end(f.body);
        return;
      }

      if (req.method === 'PUT') {
        if (opts.redirectOnPut) {
          res.writeHead(301, { Location: `https://127.0.0.1:1${p}` }).end();
          return;
        }
        // 模拟「服务端收下了但没落盘」：写一半
        const stored = opts.truncateOnPut ? body.slice(0, Math.max(0, body.length - 5)) : body;
        files.set(p, { body: stored, mtime: Date.now(), etag: `e${++etagSeq}` });
        res.writeHead(201, { ETag: `"e${etagSeq}"` }).end();
        return;
      }

      if (req.method === 'MOVE') {
        const dest = req.headers.destination ? decodeURIComponent(new URL(req.headers.destination).pathname) : '';
        const src = files.get(p);
        if (!src) {
          res.writeHead(404).end();
          return;
        }
        if (opts.noMove) {
          res.writeHead(501).end();
          return;
        }
        files.set(dest, { body: src.body, mtime: Date.now(), etag: `e${++etagSeq}` });
        files.delete(p);
        res.writeHead(201, { ETag: `"e${etagSeq}"` }).end();
        return;
      }

      if (req.method === 'DELETE') {
        if (!files.has(p)) {
          res.writeHead(404).end();
          return;
        }
        files.delete(p);
        res.writeHead(204).end();
        return;
      }

      res.writeHead(405).end();
    });
  });

  return new Promise((resolve) => {
    srv.listen(0, '127.0.0.1', () => {
      const port = srv.address().port;
      resolve({
        base: `http://127.0.0.1:${port}/dav`,
        files,
        dirs,
        log,
        close: () => new Promise((r) => srv.close(r)),
      });
    });
  });
}

function docWith(tags, rev = 1) {
  return {
    app: 'hitomi-enhancer',
    version: 1,
    updatedAt: 1000,
    device: 'd-aaa',
    rev,
    tags,
    settings: {},
    autoTags: {},
  };
}

const both = { baseUrl: '', username: '', password: '' };

// ---------- [1] 建目录 / 首次拉空 ----------
let dav = await startDav();
both.baseUrl = dav.base;
let prov = W.createWebdavProvider(both);

await check('pull：云端没有文件时返回 doc:null（不是抛错）', async () => {
  const r = await prov.pull();
  eq(r.doc, null, 'doc');
  eq(r.etag, '', 'etag');
});

await check('push：自动 MKCOL 建目录，且 GET 能读回同一份文档', async () => {
  const doc = docWith({ 'female:apron': { l: 'favorite', t: 10, d: 'd-aaa' } });
  await prov.push(doc);
  ok(dav.dirs.has('/dav/hitomi-enhancer'), '目录已建');
  const r = await prov.pull();
  eq(r.doc.tags, doc.tags, '读回的标签');
  eq(r.doc.rev, 1, 'rev');
});

await check('push：先写 .temp 再 MOVE（不直接覆盖 sync.json）', async () => {
  const puts = dav.log.filter((l) => l.startsWith('PUT '));
  ok(puts.length > 0, '有 PUT');
  ok(puts.every((l) => l.includes('.temp')), `所有 PUT 都写临时文件，实际：${puts.join(',')}`);
  ok(dav.log.some((l) => l.startsWith('MOVE ')), '有 MOVE');
});

await check('push：落盘长度校验通过后才返回（无残留 .temp）', async () => {
  ok(!dav.files.has('/dav/hitomi-enhancer/sync.json.temp'), '.temp 已被 MOVE 走');
  ok(dav.files.has('/dav/hitomi-enhancer/sync.json'), 'sync.json 存在');
});

await check('pull：etag 可用（服务端回 ETag 时用它）', async () => {
  const r = await prov.pull();
  ok(r.etag.startsWith('"') || r.etag.startsWith('e') || r.etag.startsWith('len:'), `etag=${r.etag}`);
});

await check('pull：updatedAt 取文档自己的 updatedAt', async () => {
  const r = await prov.pull();
  eq(r.updatedAt, 1000, 'updatedAt');
});

// ---------- [2] 备份滚动 ----------
await check('push：第二次推送把旧 sync.json 滚成 sync.1.bak', async () => {
  const before = dav.files.get('/dav/hitomi-enhancer/sync.json').body;
  await prov.push(docWith({ 'female:apron': { l: 'favorite', t: 20, d: 'd-aaa' } }, 2));
  const bak = dav.files.get('/dav/hitomi-enhancer/sync.json.1.bak');
  ok(bak, 'sync.1.bak 存在');
  eq(bak.body, before, '备份内容 = 上一版');
});

await check('push：第三次推送滚出 sync.2.bak，1.bak 也跟着滚', async () => {
  const v2 = dav.files.get('/dav/hitomi-enhancer/sync.json').body;
  await prov.push(docWith({ 'female:apron': { l: 'favorite', t: 30, d: 'd-aaa' } }, 3));
  eq(dav.files.get('/dav/hitomi-enhancer/sync.json.1.bak').body, v2, '1.bak = v2');
  ok(dav.files.has('/dav/hitomi-enhancer/sync.json.2.bak'), '2.bak 存在');
});

await check('备份只保留 3 份（不会无限长）', async () => {
  for (let i = 0; i < 5; i++) {
    await prov.push(docWith({ 'female:apron': { l: 'favorite', t: 100 + i, d: 'd-aaa' } }, 10 + i));
  }
  const baks = [...dav.files.keys()].filter((k) => /sync\.json\.\d+\.bak$/.test(k)).sort();
  eq(baks.length, 3, `备份份数，实际 ${baks.join(',')}`);
  ok(!dav.files.has('/dav/hitomi-enhancer/sync.json.4.bak'), '没有第 4 份');
});

// ---------- [3] 锁 ----------
await check('lock：能拿到锁并写出 .lock', async () => {
  await prov.lock('d-aaa');
  ok(dav.files.has('/dav/hitomi-enhancer/.lock'), '.lock 存在');
  eq(JSON.parse(dav.files.get('/dav/hitomi-enhancer/.lock').body).device, 'd-aaa', 'device');
});

await check('lock：别的设备此时抢锁应被拒（LOCKED）', async () => {
  let err = null;
  try {
    await prov.lock('d-bbb');
  } catch (e) {
    err = e;
  }
  ok(err, '应当抛错');
  eq(err.code, 'LOCKED', '错误码');
});

await check('unlock：删掉锁文件后另一台能拿到', async () => {
  await prov.unlock();
  ok(!dav.files.has('/dav/hitomi-enhancer/.lock'), '锁已释放');
  await prov.lock('d-bbb');
  eq(JSON.parse(dav.files.get('/dav/hitomi-enhancer/.lock').body).device, 'd-bbb', 'device');
  await prov.unlock();
});

await check('lock：过期锁（>15min）不再阻塞，可直接接管', async () => {
  dav.files.set('/dav/hitomi-enhancer/.lock', {
    body: JSON.stringify({ at: Date.now() - 16 * 60 * 1000, device: 'd-dead' }),
    mtime: Date.now(),
    etag: 'lock',
  });
  await prov.lock('d-ccc');
  eq(JSON.parse(dav.files.get('/dav/hitomi-enhancer/.lock').body).device, 'd-ccc', '接管后 device');
  await prov.unlock();
});

await check('lock：内容坏掉时按「刚写下去」处理，宁可等也不并发写', async () => {
  dav.files.set('/dav/hitomi-enhancer/.lock', { body: 'not json', mtime: Date.now(), etag: 'bad' });
  let err = null;
  try {
    await prov.lock('d-ddd');
  } catch (e) {
    err = e;
  }
  ok(err && err.code === 'LOCKED', '应当拒绝');
  dav.files.delete('/dav/hitomi-enhancer/.lock');
});

await dav.close();

// ---------- [4] 失败路径 ----------
await check('push：服务端截断写入时抛「落盘校验失败」，不静默成功', async () => {
  const d2 = await startDav({ truncateOnPut: true });
  const p2 = W.createWebdavProvider({ baseUrl: d2.base, username: '', password: '' });
  let err = null;
  try {
    await p2.push(docWith({ a: { l: 'favorite', t: 1, d: 'd-aaa' } }));
  } catch (e) {
    err = e;
  }
  ok(err, '应当抛错');
  ok(/校验失败/.test(err.message), `错误信息应提到校验，实际：${err.message}`);
  await d2.close();
});

await check('push：服务器 301 跳转时不被静默吞掉（redirect:manual）', async () => {
  const d3 = await startDav({ redirectOnPut: true });
  const p3 = W.createWebdavProvider({ baseUrl: d3.base, username: '', password: '' });
  let err = null;
  try {
    await p3.push(docWith({}));
  } catch (e) {
    err = e;
  }
  ok(err, '301 应变成错误而不是「悄悄成功」');
  ok(!d3.files.has('/dav/hitomi-enhancer/sync.json'), '确实没写进去');
  await d3.close();
});

await check('push：服务端不支持 MOVE 时退回直接 PUT', async () => {
  const d4 = await startDav({ noMove: true });
  const p4 = W.createWebdavProvider({ baseUrl: d4.base, username: '', password: '' });
  await p4.push(docWith({ 'female:apron': { l: 'favorite', t: 5, d: 'd-aaa' } }));
  ok(d4.files.has('/dav/hitomi-enhancer/sync.json'), 'sync.json 已写入');
  const r = await p4.pull();
  eq(r.doc.tags, { 'female:apron': { l: 'favorite', t: 5, d: 'd-aaa' } }, '内容正确');
  await d4.close();
});

await check('pull：云端是别的程序的文件 → 报错且明说「以免覆盖本地」', async () => {
  const d5 = await startDav();
  d5.files.set('/dav/hitomi-enhancer/sync.json', { body: '{"app":"other"}', mtime: Date.now(), etag: 'x' });
  const p5 = W.createWebdavProvider({ baseUrl: d5.base, username: '', password: '' });
  let err = null;
  try {
    await p5.pull();
  } catch (e) {
    err = e;
  }
  ok(err, '应当抛错');
  ok(/以免覆盖本地/.test(err.message), `实际：${err.message}`);
  await d5.close();
});

await check('pull：云端 JSON 损坏 → 报错不覆盖', async () => {
  const d6 = await startDav();
  d6.files.set('/dav/hitomi-enhancer/sync.json', { body: '{oops', mtime: Date.now(), etag: 'y' });
  const p6 = W.createWebdavProvider({ baseUrl: d6.base, username: '', password: '' });
  let err = null;
  try {
    await p6.pull();
  } catch (e) {
    err = e;
  }
  ok(err && /合法 JSON/.test(err.message), `实际：${err?.message}`);
  await d6.close();
});

await check('test：401 → 明确提示认证失败', async () => {
  const d7 = await startDav({ requireAuth: 'Basic ' + Buffer.from('u:p').toString('base64') });
  const bad = W.createWebdavProvider({ baseUrl: d7.base, username: 'u', password: 'wrong' });
  const r = await bad.test();
  eq(r.ok, false, 'ok');
  ok(/认证失败/.test(r.detail), `实际：${r.detail}`);
  const good = W.createWebdavProvider({ baseUrl: d7.base, username: 'u', password: 'p' });
  const r2 = await good.test();
  eq(r2.ok, true, 'ok');
  await d7.close();
});

await check('Basic Auth：中文用户名/密码不会抛 btoa 异常（UTF-8 编码）', async () => {
  const expected = 'Basic ' + Buffer.from('张三:密码123', 'utf8').toString('base64');
  const d8 = await startDav({ requireAuth: expected });
  const p8 = W.createWebdavProvider({ baseUrl: d8.base, username: '张三', password: '密码123' });
  const r = await p8.test();
  eq(r.ok, true, `认证应成功，实际：${r.detail}`);
  await d8.close();
});

await check('test：地址不是 http(s) 时直接给结论，不发请求', async () => {
  const p9 = W.createWebdavProvider({ baseUrl: 'dav.example.com/x', username: '', password: '' });
  const r = await p9.test();
  eq(r.ok, false, 'ok');
  ok(/http/.test(r.detail), `实际：${r.detail}`);
});

await check('remove：删除云端 sync.json，重复删不报错', async () => {
  const d10 = await startDav();
  const p10 = W.createWebdavProvider({ baseUrl: d10.base, username: '', password: '' });
  await p10.push(docWith({}));
  await p10.remove();
  ok(!d10.files.has('/dav/hitomi-enhancer/sync.json'), '已删除');
  await p10.remove(); // 第二次 404，不应抛
  await d10.close();
});

await check('push：新增数据后 pull 能读回，且 autoTags 一并保留', async () => {
  const d11 = await startDav();
  const p11 = W.createWebdavProvider({ baseUrl: d11.base, username: '', password: '' });
  const doc = {
    ...docWith({ 'female:apron': { l: 'favorite', t: 9, d: 'd-aaa' } }),
    autoTags: { 'zh-Hans|female:apron': { v: '围裙', t: 9, d: 'd-aaa' } },
    settings: { 'reader.preload': { v: 12, t: 9, d: 'd-aaa' } },
  };
  await p11.push(doc);
  const r = await p11.pull();
  eq(r.doc.autoTags, doc.autoTags, 'autoTags');
  eq(r.doc.settings, doc.settings, 'settings');
  await d11.close();
});

// ---------- 汇总 ----------
rmSync(outdir, { recursive: true, force: true });
const failed = results.filter((r) => !r.ok);
for (const r of results) {
  if (r.ok) console.log(`ok   ${r.name}`);
  else console.log(`FAIL ${r.name}\n     ${r.err}`);
}
console.log(`\nPASS: ${results.length - failed.length} 项通过, ${failed.length} 项失败`);
process.exit(failed.length === 0 ? 0 : 1);
