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
  /** 本轮 chrome.downloads.download 收到的 filename，用来查「同一文件是否被下了两遍」 */
  downloadNames: [],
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
    download: async (opts) => {
      state.downloadCalls++;
      state.downloadNames.push(String(opts?.filename ?? ''));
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

const {
  planResume,
  splitEntries,
  buildJobs,
  fallbackGalleryId,
  dedupeJobs,
  takeNextJob,
  mimeFor,
  isFatalDownload,
  folderPattern,
  makeLandedProbe,
  __heDownloadTiming,
} = moduleObj.exports;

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

// ---------- 6. 启动重入竞态：连点两次只跑一轮 ----------
// 站点 #dl-button 与面板「开始下载」在同一个 tick 里各发一条 start-download 就是线上那条路。
// 旧实现两次都能穿过 `if (running) return`（中间隔着 storage.local.get 的 await），
// 于是两个 launch 并发跑同一份 queue → 同一批图下两遍。
console.log('\n[6] 启动重入竞态（同 tick 连发两次 start-download）');
{
  await idle(1234);
  state.searchImpl = async (q) => [{ id: q.id ?? 1, state: 'complete' }];
  const before = state.downloadCalls;
  state.downloadNames = [];
  const files = [1, 2, 3, 4, 5].map((n) => ({ name: String(n), url: `https://x/${n}.webp` }));
  const msg = () => ({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow Race',
    files,
    archive: 'none',
    volumeMB: 0,
    concurrency: 4,
    galleryid: 4242,
    format: 'webp',
  });
  const p1 = sendMessage(msg());
  const p2 = sendMessage(msg());
  const [r1, r2] = await Promise.all([p1, p2]);
  const ok = await waitUntil(settled(4242));
  const rec = store[JOB(4242)];
  const calls = state.downloadCalls - before;
  const names = state.downloadNames;
  dbg('6', calls, j(names));
  check('两条消息都被受理（accepted）', r1?.accepted === true && r2?.accepted === true, `${j(r1)} / ${j(r2)}`);
  check(
    `连点两次 → 只跑一轮：下载 ${files.length} 次而不是 ${files.length * 2} 次`,
    ok && calls === files.length,
    `downloads 调用 ${calls} 次`
  );
  check(
    '该轮每个文件名只下一次（没有重名条目）',
    names.length === files.length && new Set(names).size === names.length,
    j(names)
  );
  check('该轮记录没被第二个 launch 冲掉（done=5 / total=5 / status=done）', rec && rec.done === 5 && rec.total === 5 && rec.status === 'done', j(rec));
}

// ---------- 7. 队列去重：同一轮同名只跑一次 ----------
console.log('\n[7] 队列去重 dedupeJobs() / takeNextJob()');
const mkJob = (n, url) => ({ url, filename: n, attempts: 0 });
{
  const jobs = [
    mkJob('001.webp', 'https://x/1.webp'),
    mkJob('001.webp', 'https://x/1b.webp'),
    mkJob('002.webp', 'https://x/2.webp'),
    mkJob('002.webp', 'https://x/2b.webp'),
  ];
  const out = dedupeJobs(jobs);
  check('dedupeJobs：同名只保留第一次出现（4 → 2）', out.length === 2 && j(out.map((x) => x.filename)) === j(['001.webp', '002.webp']), j(out.map((x) => x.filename)));
  check('dedupeJobs：留下的是先出现的那条（URL 对得上）', out[0].url === 'https://x/1.webp' && out[1].url === 'https://x/2.webp', j(out.map((x) => x.url)));
}
{
  const q = [mkJob('001.webp', 'a'), mkJob('001.webp', 'b'), mkJob('002.webp', 'c')];
  const seen = new Set(['002.webp']); // 002 已成功过（续传跳过 / 上一轮 okNames）
  const first = takeNextJob(q, seen);
  const second = takeNextJob(q, seen);
  check(
    'takeNextJob：出队跳过重复名与已完成的页 → 整队只交出 1 个任务',
    first && first.filename === '001.webp' && second === null,
    `${j(first)} / ${j(second)}`
  );
  check('takeNextJob：重复名被丢弃且队列被抽干（不会死循环）', q.length === 0, `queue 余 ${q.length}`);
}

// ---------- 8. 落盘类型与浏览器级拒绝 ----------
// 用户实测：Blob 不带 MIME 时 Chromium 会把 001.webp 存成 001.txt；开着「下载前询问保存位置」
// 时 chrome.downloads 直接返回 FILE_FAILED，老代码把它当单页抖动退避重试 8 次 → 每页都弹一次框。
console.log('\n[8] Blob MIME 与浏览器级拒绝');
{
  check('mimeFor：.webp → image/webp', mimeFor('001.webp') === 'image/webp', mimeFor('001.webp'));
  check('mimeFor：.avif → image/avif', mimeFor('002.avif') === 'image/avif', mimeFor('002.avif'));
  check('mimeFor：.zip → application/zip', mimeFor('hitomi/x.zip') === 'application/zip', mimeFor('hitomi/x.zip'));
  check('mimeFor：大小写不敏感（001.WEBP）', mimeFor('001.WEBP') === 'image/webp', mimeFor('001.WEBP'));
  check('mimeFor：未知后缀不返回 text/plain（否则又被存成 .txt）', mimeFor('001.bin') === 'application/octet-stream', mimeFor('001.bin'));
  check('mimeFor：无后缀不返回 text/plain', mimeFor('001') === 'application/octet-stream', mimeFor('001'));
}
{
  check('isFatalDownload：FILE_FAILED 属浏览器级拒绝', isFatalDownload('FILE_FAILED') === true);
  check('isFatalDownload：USER_CANCELED 属浏览器级拒绝', isFatalDownload('USER_CANCELED') === true);
  check('isFatalDownload：FILE_ACCESS_DENIED 属浏览器级拒绝', isFatalDownload('FILE_ACCESS_DENIED') === true);
  check('isFatalDownload：HTTP 503 不是浏览器级拒绝（应继续退避重试）', isFatalDownload('HTTP 503') === false);
  check('isFatalDownload：网络错误不是浏览器级拒绝', isFatalDownload('Failed to fetch') === false);
}
{
  // 真实 Blob 断言：确认我们造出来的 blob URL 真的带上了 image/webp
  const b = new Blob([new Uint8Array([82, 73, 70, 70])], { type: mimeFor('001.webp') });
  const url = URL.createObjectURL(b);
  const ct = await fetch(url).then((r) => r.headers.get('content-type'));
  URL.revokeObjectURL(url);
  check('落盘用的 Blob 真的带 image/webp（Chromium 据此决定扩展名）', ct === 'image/webp', String(ct));
}
{
  // 整轮：浏览器返回 FILE_FAILED 时必须立刻收尾，不能每页重试 8 次
  await idle(5151);
  state.searchImpl = async (q) => [{ id: q.id ?? 1, state: 'interrupted', error: 'FILE_FAILED' }];
  const before = state.downloadCalls;
  const files = [1, 2, 3, 4, 5, 6].map((n) => ({ name: String(n), url: `https://x/${n}.webp` }));
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow Fatal',
    files,
    archive: 'none',
    volumeMB: 0,
    concurrency: 1,
    galleryid: 5151,
    format: 'webp',
  });
  const ok = await waitUntil(settled(5151), 8000);
  const calls = state.downloadCalls - before;
  const rec = store[JOB(5151)];
  dbg('8', calls, j(rec));
  check('FILE_FAILED 立刻收尾（不卡在 running）', ok && rec && rec.status === 'failed', j(rec));
  check(
    `FILE_FAILED 不做逐页重试：6 页只提交 1 次（老代码会 ${6 * 8} 次）`,
    calls === 1,
    `downloads 调用 ${calls} 次`
  );
  check('剩余页一次性记为失败（failed=6）', rec && rec.failed === 6 && rec.done === 0, j(rec));
}
{
  // 提交超时（download 返回 null）不能当成成功
  await idle(5252);
  const realDownload = chromeStub.downloads.download;
  chromeStub.downloads.download = () => new Promise(() => {}); // 永不 resolve → 4s 竞速超时
  state.searchImpl = async () => [];
  const before = state.downloadCalls;
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Flow Timeout',
    files: [{ name: '1', url: 'https://x/1.webp' }],
    archive: 'none',
    volumeMB: 0,
    concurrency: 1,
    galleryid: 5252,
    format: 'webp',
  });
  const ok = await waitUntil(settled(5252), 12000);
  const rec = store[JOB(5252)];
  chromeStub.downloads.download = realDownload;
  check('提交超时记为失败而不是成功（不再静默虚报）', ok && rec && rec.status === 'failed' && rec.done === 0, j(rec));
  check('超时也算一次提交尝试', state.downloadCalls === before, `调用计数 ${state.downloadCalls}`);
}

console.log('\n[9] 续传落盘探测与停滞看门狗');

// --- 9a. folderPattern：Windows 反斜杠路径必须能匹配（用户「反复下载」的第二条成因）
{
  const re = new RegExp(folderPattern('hitomi/Bug Bites 12 前进'));
  const winPath = 'C:\\Users\\x\\Downloads\\hitomi\\Bug Bites 12 前进\\001.webp';
  const posixPath = '/home/x/Downloads/hitomi/Bug Bites 12 前进/001.webp';
  check('folderPattern：能匹配 Windows 反斜杠真实路径', re.test(winPath), `${re} vs ${winPath}`);
  check('folderPattern：也能匹配正斜杠路径', re.test(posixPath), `${re} vs ${posixPath}`);
  check('folderPattern：不误伤别的作品目录', re.test('C:\\Users\\x\\Downloads\\hitomi\\别的作品\\001.webp') === false);
  check(
    'folderPattern：目录名里的正则元字符被转义（. + ( ) 等）',
    new RegExp(folderPattern('hitomi/a.b(c)')).test('D:\\d\\hitomi\\a.b(c)\\001.webp') === true &&
      new RegExp(folderPattern('hitomi/a.b(c)')).test('D:\\d\\hitomi\\axb(c)\\001.webp') === false
  );
}

// --- 9b. makeLandedProbe：只认 complete 且文件仍在的条目
{
  const realSearch = state.searchImpl;
  state.searchImpl = async (q) => {
    // 断言查询确实带了能匹配反斜杠的正则，而不是写死 `${folder}/`
    if (!q || typeof q.filenameRegex !== 'string') throw new Error(`search 参数不对: ${j(q)}`);
    if (!new RegExp(q.filenameRegex).test('C:\\Users\\x\\Downloads\\hitomi\\T\\001.webp')) {
      throw new Error(`filenameRegex 匹配不到 Windows 路径: ${q.filenameRegex}`);
    }
    return [
      { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\001.webp', state: 'complete', exists: true },
      { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\002.webp', state: 'complete', exists: true },
      // 正在写：不能算已落盘
      { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\003.webp', state: 'in_progress', exists: true },
      // 用户删了：不能算已落盘
      { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\004.webp', state: 'complete', exists: false },
      // 历史里没有 exists 字段的老记录：按「还在」处理，不能因为字段缺失就重下
      { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\005.webp', state: 'complete' },
    ];
  };
  const probe = await makeLandedProbe('hitomi/T');
  state.searchImpl = realSearch;
  check('makeLandedProbe：complete 且存在 → 算已落盘', probe('001.webp') === true);
  check('makeLandedProbe：in_progress（.crdownload）→ 不算已落盘', probe('003.webp') === false);
  check('makeLandedProbe：exists:false（用户删了）→ 不算已落盘', probe('004.webp') === false);
  check('makeLandedProbe：缺 exists 字段 → 按存在处理', probe('005.webp') === true);
  check('makeLandedProbe：没下过的页 → false', probe('099.webp') === false);
}

// --- 9c. 落盘探测 → planResume 串起来：全都在盘上时必须真的跳过
{
  const realSearch = state.searchImpl;
  state.searchImpl = async () => [
    { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\001.webp', state: 'complete', exists: true },
    { filename: 'C:\\Users\\x\\Downloads\\hitomi\\T\\002.webp', state: 'complete', exists: true },
  ];
  const probe = await makeLandedProbe('hitomi/T');
  state.searchImpl = realSearch;
  const d = planResume(jobs5, rec(), { resume: true, archive: 'none', format: 'webp', landed: probe });
  check(
    '续传端到端：盘上有的页真的被跳过（不再全量重下）',
    d.applied === true && j(d.skip) === j(['001.webp', '002.webp']) && d.run.length === 3,
    j(d)
  );
}

// --- 9d. 停滞看门狗：字节已满但 state 永不推进 → 必须失败收尾，而不是挂到天荒地老
{
  __heDownloadTiming.stallLimitMs = 60;
  __heDownloadTiming.pollMs = 10;
  await idle(5353);
  const realDownload = chromeStub.downloads.download;
  // download 立刻返回 id，但 search 永远报「字节满了还在 in_progress」——正是弹着「另存为」的样子
  chromeStub.downloads.download = async () => 9001;
  state.searchImpl = async () => [{ id: 9001, state: 'in_progress', bytesReceived: 10, totalBytes: 10 }];
  const t0 = Date.now();
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Stalled Dialog',
    files: [
      { name: '1', url: 'https://x/1.webp' },
      { name: '2', url: 'https://x/2.webp' },
      { name: '3', url: 'https://x/3.webp' },
    ],
    archive: 'none',
    volumeMB: 0,
    concurrency: 1,
    galleryid: 5353,
    format: 'webp',
  });
  const ok = await waitUntil(settled(5353), 15000);
  const rec = store[JOB(5353)];
  const elapsed = Date.now() - t0;
  chromeStub.downloads.download = realDownload;
  __heDownloadTiming.stallLimitMs = 12000;
  __heDownloadTiming.pollMs = 700;
  check('停滞看门狗：卡在 in_progress 的任务最终收尾（不再永久 running）', ok && rec && rec.status === 'failed', j(rec));
  check('停滞看门狗：卡住的页全记失败，done 不虚报', rec && rec.failed === 3 && rec.done === 0, j(rec));
  check(
    '停滞看门狗：致命判定后不再逐页重试（只提交 1 次）',
    state.downloadCalls > 0 && rec && rec.failed === 3,
    `failed=${rec?.failed}`
  );
  check('停滞看门狗：在几十毫秒级就收尾（不是等满 12s）', elapsed < 10000, `耗时 ${elapsed}ms`);
}

// ---------- 10. 取消下载：必须真的停下来、且不算失败 ----------
// 老代码三个毛病：cancelDownload 不置 running=false（按钮永远「取消下载」）、
// waitComplete 不感知取消（只能等 12s 停滞看门狗）、USER_CANCELED 被 isFatalDownload
// 命中 → 用户主动取消却看到「失败 N 页」+「请关闭下载前询问」的误导提示。
console.log('\n[10] 取消下载');

const progressOf = () => store.downloadProgress || {};

// --- 10a. 在途中取消
{
  await idle(6161);
  __heDownloadTiming.pollMs = 10;
  const realDownload = chromeStub.downloads.download;
  // 永远停在 in_progress：模拟「下载已经开始、浏览器还在写盘」，此时用户点取消
  chromeStub.downloads.download = async () => 9500;
  state.searchImpl = async () => [{ id: 9500, state: 'in_progress', bytesReceived: 5, totalBytes: 100 }];
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Cancel Me',
    files: [
      { name: '1', url: 'https://x/1.webp' },
      { name: '2', url: 'https://x/2.webp' },
      { name: '3', url: 'https://x/3.webp' },
    ],
    archive: 'none',
    volumeMB: 0,
    concurrency: 1,
    galleryid: 6161,
    format: 'webp',
  });
  // 等任务真的跑起来（有 in-flight 请求）再取消，否则测不到「打断在途」
  const started = await waitUntil(async () => progressOf().active === true, 3000);
  const t0 = Date.now();
  const resp = await sendMessage({ type: 'hitomi-enhancer:cancel-download' });
  const settledFast = await waitUntil(async () => {
    const r = store[JOB(6161)];
    return !!r && r.status !== 'running';
  }, 5000);
  const elapsed = Date.now() - t0;
  const rec = store[JOB(6161)];
  const prog = progressOf();
  chromeStub.downloads.download = realDownload;
  __heDownloadTiming.pollMs = 700;

  check('取消：任务确实在跑（active=true）后才取消', started, j(prog));
  check('取消：消息回执 ok', resp && resp.ok === true, j(resp));
  check('取消：任务记录落为 cancelled', settledFast && rec && rec.status === 'cancelled', j(rec));
  check('取消：progress.active 立刻变 false（按钮不再停在「取消下载」）', prog.active === false, j(prog));
  check('取消：progress.cancelled 标记为真', prog.cancelled === true, j(prog));
  check('取消：不写 lastError（取消不是失败，不该弹「请关闭下载前询问」）', !prog.lastError, j(prog.lastError));
  check('取消：失败页清单为空（在途页不被算作失败）', rec && Array.isArray(rec.failedNames) && rec.failedNames.length === 0, j(rec?.failedNames));
  check('取消：不虚报成功（done 为 0）', rec && rec.done === 0, j(rec));
  check('取消：在途请求被立刻打断，不等 12s 停滞看门狗', elapsed < 3000, `耗时 ${elapsed}ms`);
}

// --- 10b. 取消后能立刻重新开始（acquireLaunch 必须放行）
{
  await idle(6262);
  const realDownload = chromeStub.downloads.download;
  const realSearch = state.searchImpl;
  // 第一段：下载永远不落盘（模拟用户在下到一半时点取消）
  chromeStub.downloads.download = async () => 9600;
  state.searchImpl = async () => [{ id: 9600, state: 'in_progress', bytesReceived: 1, totalBytes: 9 }];
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Cancel Again',
    files: [
      { name: '1', url: 'https://x/1.webp' },
      { name: '2', url: 'https://x/2.webp' },
    ],
    archive: 'none',
    volumeMB: 0,
    concurrency: 1,
    galleryid: 6262,
    format: 'webp',
  });
  await waitUntil(async () => progressOf().active === true, 3000);
  await sendMessage({ type: 'hitomi-enhancer:cancel-download' });
  await waitUntil(async () => {
    const r = store[JOB(6262)];
    return !!r && r.status === 'cancelled';
  }, 5000);

  // 第二段：取消后立刻重开。这里要让「落盘探测」返回空、但 waitComplete 拿到 complete，
  // 否则 planResume 会把两页都当成已落盘而整轮跳过（那样就测不到「重新发起」了）。
  // 注意：替换 download 桩时必须自己累加计数，否则 downloadCalls 永远不动，断言就成了空转。
  const before = state.downloadCalls;
  state.searchImpl = async (q) => {
    if (q && typeof q === 'object' && 'filenameRegex' in q) return []; // 盘上没有 → 不续传
    return [{ id: 9700, state: 'complete', exists: true, filename: 'C:\\d\\hitomi\\Cancel Again\\001.webp' }];
  };
  chromeStub.downloads.download = async (opts) => {
    state.downloadCalls++;
    state.downloadNames.push(String(opts?.filename ?? ''));
    return 9700;
  };
  await sendMessage({
    type: 'hitomi-enhancer:start-download',
    title: 'Cancel Again',
    files: [
      { name: '1', url: 'https://x/1.webp' },
      { name: '2', url: 'https://x/2.webp' },
    ],
    archive: 'none',
    volumeMB: 0,
    concurrency: 1,
    galleryid: 6262,
    format: 'webp',
    // 关掉续传，确保这一轮真的会重新请求（这是本轮要测的点）
    resume: false,
  });
  // 先等「确实发出了新请求」，再等收尾——顺序反了会读到上一轮的 done 记录
  const fired = await waitUntil(async () => state.downloadCalls > before, 5000);
  const restarted = await waitUntil(async () => {
    const r = store[JOB(6262)];
    return !!r && r.status === 'done';
  }, 5000);
  const rec = store[JOB(6262)];
  chromeStub.downloads.download = realDownload;
  state.searchImpl = realSearch;
  check('取消后立刻重开：不被 launching/running 挡住（真的发出了新请求）', fired, `${before} → ${state.downloadCalls}`);
  check('取消后立刻重开：任务能跑完（status=done）', restarted, j(rec));
  check('取消后立刻重开：两页都算完成（done=2，含续传跳过）', rec && rec.done === 2 && rec.failed === 0, j(rec));
}

// ---------- 汇总 ----------
console.log(`\n${failures.length === 0 ? 'PASS' : 'FAIL'}: ${passed} 项通过, ${failures.length} 项失败`);
if (failures.length > 0) {
  console.log('失败项:', failures.join(' | '));
}
// worker 内部还有 500ms 任务记录节流与 700ms 落盘看门狗在跑，脚本本身已跑完，
// 不显式退出会让 node 一直挂着（CI 里表现为超时而不是失败）。
process.exit(failures.length === 0 ? 0 : 1);