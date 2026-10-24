/**
 * 临时自测（node 直接跑）：npm 无测试框架，这里直接加载 **真实的** src/worker/index.ts。
 *
 * 做法：用项目已有的 esbuild 把 TS 源码转成 CJS，塞进 new Function，import 到的
 * shared 模块用最小 stub 顶掉（这里只验证纯逻辑，不需要 zip/翻译）。这样测的是线上那份代码，
 * 不是复制粘贴的副本，逻辑漂移会直接让自测变红。
 *
 * 覆盖：断点续传过滤（planResume）、分卷算法（splitEntries）、文件名生成（buildJobs）。
 * 运行：node tools/tmp-dl-selftest.mjs
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcPath = path.join(here, '..', 'src', 'worker', 'index.ts');
const source = readFileSync(srcPath, 'utf8');

const { code } = transformSync(source, {
  loader: 'ts',
  format: 'cjs',
  target: 'es2022',
  sourcefile: 'src/worker/index.ts',
});

// ---------- 最小 chrome / shared stub ----------
const store = {};
/** 整轮流程测试用的可控桩：哪些 URL 失败、downloads.search 返回什么、下载调了几次 */
const state = {
  listeners: [],
  downloadCalls: 0,
  failMatch: null,
  searchImpl: async () => [],
};

const chromeStub = {
  storage: {
    local: {
      get: async (keys) => {
        const list = Array.isArray(keys) ? keys : [keys];
        const out = {};
        for (const k of list) if (k in store) out[k] = store[k];
        return out;
      },
      set: async (obj) => {
        Object.assign(store, obj);
      },
    },
  },
  downloads: {
    onChanged: { addListener() {}, removeListener() {} },
    search: async (q) => state.searchImpl(q),
    download: async () => {
      state.downloadCalls++;
      return state.downloadCalls;
    },
    cancel: async () => undefined,
  },
  action: {
    setBadgeText: async () => undefined,
    setBadgeBackgroundColor: async () => undefined,
  },
  runtime: {
    onMessage: {
      addListener(fn) {
        state.listeners.push(fn);
      },
    },
  },
};

const sharedStubs = {
  '../shared/types': {
    CHANNEL: 'hitomi-enhancer',
    DL_JOB_PREFIX: 'dl:job:',
    DL_HISTORY_KEY: 'dl:history',
    DEFAULT_SETTINGS: {
      download: { format: 'webp', concurrency: 8, archive: 'zip', volumeMB: 0, resume: true, historyLimit: 20 },
    },
  },
  '../shared/settings': { clamp: (n, min, max) => Math.min(Math.max(n, min), max) },
  '../shared/zip': { buildZip: () => new Blob([]) },
  '../shared/translate': { translateBatch: async () => ({}) },
};

const moduleObj = { exports: {} };
const fakeRequire = (id) => {
  const m = sharedStubs[id];
  if (!m) throw new Error(`unexpected require: ${id}`);
  return m;
};
const win = {};

/** 退避最长 30s，全速跑测试必须把定时器压扁（同时保留「延迟量级」语义以免逻辑变味） */
const fastTimer = (fn, ms) => globalThis.setTimeout(fn, ms > 1000 ? 0 : Math.min(Math.max(Number(ms) || 0, 0), 5));
const fastClear = (id) => globalThis.clearTimeout(id);

const fetchStub = async (url) => {
  if (state.failMatch && String(url).includes(state.failMatch)) throw new Error('HTTP 503');
  return new Response(new Uint8Array([1, 2, 3, 4]));
};

// eslint-disable-next-line no-new-func
const factory = new Function(
  'require',
  'module',
  'exports',
  'chrome',
  'window',
  'fetch',
  'setTimeout',
  'clearTimeout',
  code
);
factory(fakeRequire, moduleObj, moduleObj.exports, chromeStub, win, fetchStub, fastTimer, fastClear);

const { planResume, splitEntries, buildJobs, fallbackGalleryId } = moduleObj.exports;

// ---------- 迷你断言 ----------
let passed = 0;
const failures = [];
function check(name, cond, detail) {
  if (cond) {
    passed++;
    console.log(`  ok   ${name}`);
  } else {
    failures.push(name);
    console.log(`  FAIL ${name}${detail === undefined ? '' : `  →  ${detail}`}`);
  }
}
const j = (v) => JSON.stringify(v);

// ---------- 1. 断点续传过滤 ----------
console.log('\n[1] 断点续传过滤 planResume()');
const jobs5 = ['001.webp', '002.webp', '003.webp', '004.webp', '005.webp'].map((f) => ({ filename: f }));
const rec = (extra = {}) => ({ format: 'webp', okNames: ['001.webp', '002.webp'], ...extra });

{
  const d = planResume(jobs5, rec(), { resume: false, archive: 'none', format: 'webp' });
  check('开关关闭 → 全量跑', d.applied === false && d.reason === 'disabled' && d.run.length === 5, j(d));
}
{
  const d = planResume(jobs5, null, { resume: true, archive: 'none', format: 'webp' });
  check('无历史记录 → 全量跑', d.applied === false && d.reason === 'no-record' && d.run.length === 5, j(d));
}
{
  const d = planResume(jobs5, rec({ format: 'avif' }), { resume: true, archive: 'none', format: 'webp' });
  check('格式不一致（记录 avif / 本次 webp）→ 忽略续传', d.applied === false && d.reason === 'format-mismatch', j(d));
}
{
  const d = planResume(jobs5, rec(), { resume: true, archive: 'none', format: 'webp' });
  check(
    '散图：跳过 2 页、跑剩下 3 页',
    d.applied === true && j(d.skip) === j(['001.webp', '002.webp']) && j(d.run) === j(['003.webp', '004.webp', '005.webp']),
    j(d)
  );
}
{
  // 用户把 002 删了 → 应该重下它，不能凭 okNames 空跳过
  const landed = (n) => n !== '002.webp';
  const d = planResume(jobs5, rec(), { resume: true, archive: 'none', format: 'webp', landed });
  check(
    '散图：落盘探测发现 002 丢了 → 只跳 001，002 重下',
    d.applied === true && j(d.skip) === j(['001.webp']) && j(d.run) === j(['002.webp', '003.webp', '004.webp', '005.webp']),
    j(d)
  );
}
{
  const d = planResume(jobs5, rec(), { resume: true, archive: 'zip', format: 'webp' });
  check(
    'zip：一律忽略续传（跳过的页没有落盘原始字节，打不出完整包）',
    d.applied === false && d.reason === 'zip-needs-raw-bytes' && j(d.run) === j(jobs5.map((x) => x.filename)),
    j(d)
  );
}
{
  const allOk = ['001.webp', '002.webp', '003.webp', '004.webp', '005.webp'];
  const d = planResume(jobs5, { format: 'webp', okNames: allOk }, { resume: true, archive: 'none', format: 'webp' });
  check('散图：全部命中 → run 为空但 applied 为真', d.applied === true && d.run.length === 0 && d.skip.length === 5, j(d));
}
{
  // 历史记录里的页数和本次不同（作品被补页/删页）：只按文件名交集跳过
  const d = planResume(jobs5, { format: 'webp', okNames: ['001.webp', '099.webp'] }, {
    resume: true,
    archive: 'none',
    format: 'webp',
  });
  check('记录里含本次不存在的页 → 只跳过交集', j(d.skip) === j(['001.webp']) && d.run.length === 4, j(d));
}
{
  const d = planResume(jobs5, { format: 'webp', okNames: ['099.webp'] }, {
    resume: true,
    archive: 'none',
    format: 'webp',
  });
  check('记录与本次无交集 → 视为无可续传', d.applied === false && d.reason === 'no-record' && d.run.length === 5, j(d));
}
{
  const d = planResume(jobs5, { format: 'webp' }, { resume: true, archive: 'none', format: 'webp' });
  check('记录缺 okNames 字段 → 全量跑不炸', d.applied === false && d.run.length === 5, j(d));
}

// ---------- 2. 分卷算法 ----------
console.log('\n[2] 分卷算法 splitEntries()');
const entry = (name, size) => ({ name, data: new Uint8Array(size) });
const sum = (g) => g.reduce((a, e) => a + e.data.length, 0);

{
  const es = [entry('a', 10), entry('b', 10)];
  const g = splitEntries(es, 0);
  check('maxBytes=0（不分卷）→ 单卷', g.length === 1 && g[0].length === 2, j(g.map((x) => x.length)));
}
{
  const g = splitEntries([], 100);
  check('空条目 → [[]]（保持原行为，不会返回 []）', g.length === 1 && g[0].length === 0, j(g));
}
{
  const es = [entry('a', 10), entry('b', 10), entry('c', 10)];
  const g = splitEntries(es, 25);
  check('10+10+10 / 上限25 → [[a,b],[c]]', g.length === 2 && j(g.map((x) => x.map((e) => e.name))) === j([['a', 'b'], ['c']]), j(g.map((x) => x.map((e) => e.name))));
}
{
  const es = [entry('a', 10), entry('b', 15)];
  const g = splitEntries(es, 25);
  check('10+15 恰好等于上限 25 → 同卷（判据是 > 而不是 >=）', g.length === 1 && g[0].length === 2, j(g.map((x) => x.length)));
}
{
  const es = [entry('huge', 50), entry('a', 10)];
  const g = splitEntries(es, 25);
  check('单页超过上限 → 独占一卷且不丢弃', g.length === 2 && g[0][0].name === 'huge' && g[1][0].name === 'a', j(g.map((x) => x.map((e) => e.name))));
}
{
  const sizes = [7, 3, 11, 2, 9, 40, 5, 5, 5];
  const es = sizes.map((s, i) => entry(`e${i}`, s));
  const g = splitEntries(es, 20);
  const eachOk = g.every((grp) => sum(grp) <= 20 || grp.length === 1);
  const orderKept = j(g.flat().map((e) => e.name)) === j(es.map((e) => e.name));
  const allThere = g.flat().length === es.length;
  check('随机体积：每卷不超上限（超大单页除外）、顺序不变、无丢页', eachOk && orderKept && allThere, j(g.map(sum)));
}
{
  const es = [entry('a', 5), entry('b', 5), entry('c', 5)];
  const g = splitEntries(es, 1000);
  check('上限远大于总量 → 仍单卷', g.length === 1 && g[0].length === 3, j(g.map((x) => x.length)));
}

// ---------- 3. 文件名生成（续传/重试靠它对齐） ----------
console.log('\n[3] 文件名生成 buildJobs()');
{
  const files = [
    { name: 'a', url: 'https://x/1.webp?t=1' },
    { name: 'b', url: 'https://x/2.avif' },
    { name: 'c', url: '' },
  ];
  const js = buildJobs(files);
  check('过滤空 url：3 条输入 → 2 个任务', js.length === 2, j(js));
  check('位宽补零 + 扩展名取自 URL', j(js.map((x) => x.filename)) === j(['001.webp', '002.avif']), j(js.map((x) => x.filename)));
}
{
  const many = Array.from({ length: 1200 }, (_, i) => ({ name: String(i), url: `https://x/${i}.webp` }));
  const js = buildJobs(many);
  check('1200 页 → 位宽 4（0001.webp），避免字典序错乱', js[0].filename === '0001.webp' && js[1199].filename === '1200.webp', `${js[0].filename} / ${js[1199].filename}`);
}
{
  check('同一份清单两次生成的文件名完全一致（续传前提）', j(buildJobs([{ name: 'a', url: 'https://x/9.webp' }])) === j(buildJobs([{ name: 'a', url: 'https://x/9.webp' }])));
}

// ---------- 4. 兜底 galleryid ----------
console.log('\n[4] 兜底 galleryid fallbackGalleryId()');
{
  const a = fallbackGalleryId('Some Gallery Title');
  const b = fallbackGalleryId('Some Gallery Title');
  const c = fallbackGalleryId('Another Gallery');
  check('同标题稳定同 id', a === b, `${a} vs ${b}`);
  check('不同标题不同 id', a !== c, `${a} vs ${c}`);
  check('id 非 0 且为 32 位无符号', a > 0 && a <= 0xffffffff, String(a));
}

// ---------- 5. 整轮流程：消息 → 记录 → 历史 → 续传 → 失败页重试 ----------
// 面板直接读 dl:job:<gid> 与 dl:history 渲染，字段名/顺序错一个就白屏，所以这里跑真流程。
console.log('\n[5] 整轮流程（消息驱动真实代码）');

const JOB = (gid) => `dl:job:${gid}`;

function sendMessage(msg) {
  return new Promise((resolve) => {
    const fn = state.listeners[0];
    if (!fn) throw new Error('worker 没注册 onMessage');
    fn(msg, {}, resolve);
  });
}

async function waitUntil(pred, timeoutMs = 4000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    if (await pred()) return true;
    await new Promise((r) => globalThis.setTimeout(r, 5));
  }
  return false;
}

const settled = (gid) => async () => {
  const r = store[JOB(gid)];
  return !!r && r.status !== 'running';
};

/** 前一轮任务彻底收尾后再开下一轮（worker 里 running 是全局单例） */
const idle = async (gid) => {
  await waitUntil(async () => {
    const r = store[JOB(gid)];
    return !r || r.status !== 'running';
  });
  await new Promise((r) => globalThis.setTimeout(r, 20));
};
const dbg = (...a) => {
  if (process.env.DBG) console.log('  [dbg]', ...a);
};

// 5a. zip 全量：记录 + 历史
{
  const files = [
    { name: 'a', url: 'https://x/1.webp' },
    { name: 'b', url: 'https://x/2.webp' },
    { name: 'c', url: 'https://x/3.webp' },
  ];
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow Zip',
    files,
    archive: 'zip',
    volumeMB: 0,
    concurrency: 4,
    galleryid: 777,
    format: 'webp',
  });
  const done = await waitUntil(async () => {
    const r = store[JOB(777)];
    return !!r && r.status !== 'running';
  });
  const rec = store[JOB(777)];
  check('zip：任务能跑完并落记录', done, j(rec));
  check(
    'zip：记录字段齐全且计数正确',
    rec &&
      rec.galleryid === 777 &&
      rec.title === 'Flow Zip' &&
      rec.archive === 'zip' &&
      rec.format === 'webp' &&
      rec.total === 3 &&
      rec.done === 3 &&
      rec.failed === 0 &&
      rec.status === 'done' &&
      typeof rec.startedAt === 'number' &&
      typeof rec.finishedAt === 'number',
    j(rec)
  );
  check('zip：okNames 收齐 3 页', rec && Array.isArray(rec.okNames) && rec.okNames.length === 3, j(rec?.okNames));
  check('zip：失败页清单为空数组', rec && Array.isArray(rec.failedNames) && rec.failedNames.length === 0, j(rec?.failedNames));
  const hist = store['dl:history'];
  check(
    'zip：历史首条就是本次任务（最新在前）',
    Array.isArray(hist) && hist.length >= 1 && hist[0].galleryid === 777 && hist[0].status === 'done',
    j(hist?.map((x) => [x.galleryid, x.status]))
  );
}

// 5b. 散图续传：记录里有 001/002 且文件还在 → 只下 003
{
  const files = [
    { name: 'a', url: 'https://x/1.webp' },
    { name: 'b', url: 'https://x/2.webp' },
    { name: 'c', url: 'https://x/3.webp' },
  ];
  store[JOB(888)] = {
    galleryid: 888,
    title: 'Flow Resumed',
    format: 'webp',
    archive: 'none',
    total: 3,
    done: 2,
    failed: 0,
    status: 'done',
    startedAt: 1,
    finishedAt: 2,
    okNames: ['001.webp', '002.webp'],
    failedNames: [],
  };
  // 落盘探测：001/002 还在磁盘上
  state.searchImpl = async (q) =>
    q.filenameRegex
      ? [
          { filename: 'C:\\Downloads\\hitomi\\Flow Resumed\\001.webp', id: 11, state: 'complete' },
          { filename: 'C:\\Downloads\\hitomi\\Flow Resumed\\002.webp', id: 12, state: 'complete' },
        ]
      : [{ id: q.id ?? 1, state: 'complete' }];

  const before = state.downloadCalls;
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow Resumed',
    files,
    archive: 'none',
    volumeMB: 0,
    concurrency: 4,
    galleryid: 888,
    format: 'webp',
  });
  const ok = await waitUntil(async () => {
    const r = store[JOB(888)];
    return !!r && r.startedAt !== 1 && r.status !== 'running';
  });
  const rec = store[JOB(888)];
  const calls = state.downloadCalls - before;
  dbg('5b', calls, j(rec));
  check('续传：只下一页（另外两页靠记录 + 落盘探测跳过）', ok && calls === 1, `downloads 调用 ${calls} 次`);
  check('续传：done 计入被跳过的 2 页（3/3 而不是 1/3）', rec && rec.done === 3 && rec.total === 3 && rec.status === 'done', j(rec));
}

// 5c. 失败页重试：只重跑 failedNames
{
  state.searchImpl = async (q) => [{ id: q.id ?? 1, state: 'complete' }];
  state.failMatch = '2.webp'; // 让 002 一直失败
  await idle(888);
  const files = [
    { name: 'a', url: 'https://x/1.webp' },
    { name: 'b', url: 'https://x/2.webp' },
    { name: 'c', url: 'https://x/3.webp' },
  ];
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow Retry',
    files,
    archive: 'none',
    volumeMB: 0,
    concurrency: 4,
    galleryid: 999,
    format: 'webp',
  });
  const ok = await waitUntil(settled(999));
  const bad = store[JOB(999)];
  dbg('5c-fail', state.downloadCalls, j(bad));
  check(
    '失败：有页失败 → status=failed 且 failedNames 记到具体页',
    ok && bad && bad.status === 'failed' && j(bad.failedNames) === j(['002.webp']) && bad.done === 2 && bad.failed === 1,
    j(bad)
  );

  state.failMatch = null; // 网络恢复
  const before = state.downloadCalls;
  const resp = await sendMessage({ type: 'hitomi-enhancer:retry-failed', galleryid: 999 });
  const ok2 = await waitUntil(settled(999));
  const after = store[JOB(999)];
  const calls = state.downloadCalls - before;
  check('重试：消息受理并报告重试页数', resp && resp.ok === true && resp.retried === 1, j(resp));
  check('重试：只跑 1 页，不重下已成功的 2 页', ok2 && calls === 1, `downloads 调用 ${calls} 次`);
  check(
    '重试：补齐后 status=done、done=3、failedNames 清空、okNames 收齐',
    after &&
      after.status === 'done' &&
      after.done === 3 &&
      after.failed === 0 &&
      j(after.failedNames) === j([]) &&
      after.okNames.length === 3,
    j(after)
  );
  check('重试：历史里该作品只有一条（按 galleryid 去重，不刷屏）', (() => {
    const hist = store['dl:history'] ?? [];
    return hist.filter((x) => x.galleryid === 999).length === 1 && hist[0].galleryid === 999;
  })(), j((store['dl:history'] ?? []).map((x) => x.galleryid)));
}

// 5d. historyLimit = 0 → 不记录历史
{
  store['settings'] = { download: { format: 'webp', concurrency: 4, archive: 'zip', volumeMB: 0, resume: true, historyLimit: 0 } };
  const files = [{ name: 'a', url: 'https://x/1.webp' }];
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow NoHist',
    files,
    archive: 'zip',
    volumeMB: 0,
    concurrency: 2,
    galleryid: 1234,
    format: 'webp',
  });
  await waitUntil(settled(1234));
  check('historyLimit=0 → 历史被清空（不记录）', Array.isArray(store['dl:history']) && store['dl:history'].length === 0, j(store['dl:history']));
  delete store['settings'];
}

// ---------- 汇总 ----------
console.log(`\n${failures.length === 0 ? 'PASS' : 'FAIL'}: ${passed} 项通过, ${failures.length} 项失败`);
if (failures.length > 0) {
  console.log('失败项:', failures.join(' | '));
  process.exitCode = 1;
}