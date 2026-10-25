/**
 * 云同步纯逻辑自测（node 直接跑）。
 *
 * 做法：用项目的 esbuild 把 **真实的** `src/shared/sync.ts` 打成 CJS（它不碰任何 chrome API，
 * 可以直接在 Node 里 require），然后逐条断言。测的是线上那份代码，不是复制粘贴的副本。
 *
 * 覆盖：同步范围白名单、路径读写、diff 精确性、墓碑、LWW 与同毫秒决胜、
 *       首次合并不传播删除、时钟校正、损坏文档、applyDoc 回写。
 *
 * 运行：node tools/tmp-sync-selftest.mjs
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const outdir = mkdtempSync(path.join(tmpdir(), 'he-sync-'));

buildSync({
  entryPoints: [path.join(here, '..', 'src', 'shared', 'sync.ts')],
  outfile: path.join(outdir, 'sync.cjs'),
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node18',
  logLevel: 'silent',
});

const S = await import(pathToUrl(path.join(outdir, 'sync.cjs')));

function pathToUrl(p) {
  return new URL(`file://${p.replace(/\\/g, '/')}`).href;
}

// ---------- 断言框架 ----------
const results = [];
function check(name, fn) {
  try {
    const r = fn();
    if (r === false) throw new Error('断言返回 false');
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

const DEV = 'd-aaa';
const DEV2 = 'd-bbb';
const base = () => structuredClone(S.emptyMeta());
const settings = (patch = {}) => {
  const s = JSON.parse(JSON.stringify(S.__DEFAULT_SETTINGS ?? {}));
  return s && Object.keys(s).length ? s : null;
};

// sync.ts 没导出 DEFAULT_SETTINGS，这里用最小可用的 Settings 形状（只填断言要用的部分）
function mkSettings(over = {}) {
  const s = {
    enabled: true,
    filter: { enabled: false, types: [], languages: [], minPages: 0, maxPages: 0, blacklist: [], autoNext: false },
    highlight: { favorite: [], disliked: [], blocked: [], picking: 'off' },
    enhance: {
      expandTags: true, showPages: true, previewNewTab: false, pageJump: true,
      seamless: true, seamlessPages: 10, readerOverlay: true,
    },
    download: { format: 'webp', concurrency: 8, archive: 'zip', volumeMB: 0, resume: true, historyLimit: 20 },
    translate: { ui: true, tags: true, titles: true, target: 'zh-Hans', provider: 'auto', offlineDict: true },
    adblock: { enabled: true, useSubscriptions: true, subscriptions: ['https://a.txt'], subsUpdatedAt: 0 },
    reader: { mode: 'scroll', fit: 'page', preload: 10, shortcuts: true },
    ui: { sidebarOpen: true },
  };
  return deepAssign(s, over);
}
function deepAssign(t, s) {
  for (const [k, v] of Object.entries(s)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && t[k] && typeof t[k] === 'object' && !Array.isArray(t[k]))
      deepAssign(t[k], v);
    else t[k] = Array.isArray(v) ? [...v] : v;
  }
  return t;
}

// ---------------------------------------------------------------- [1] 同步范围
check('同步范围：enabled（总开关）不在白名单', () => !S.SYNC_SETTING_PATHS.includes('enabled'));
check('同步范围：download.* 一律不同步', () => !S.SYNC_SETTING_PATHS.some((p) => p.startsWith('download.')));
check('同步范围：highlight.picking 不同步（面板临时态）', () => !S.SYNC_SETTING_PATHS.includes('highlight.picking'));
check('同步范围：adblock.subsUpdatedAt 不同步（本地缓存时间）', () => !S.SYNC_SETTING_PATHS.includes('adblock.subsUpdatedAt'));
check('同步范围：三个标签栏不在设置白名单里（走 tags 通道）', () =>
  !S.SYNC_SETTING_PATHS.some((p) => p.startsWith('highlight.')));
check('同步范围：核心项都在白名单', () => {
  const must = ['enhance.seamlessPages', 'reader.fit', 'translate.target', 'adblock.subscriptions', 'filter.minPages'];
  return must.every((p) => S.SYNC_SETTING_PATHS.includes(p));
});

// ---------------------------------------------------------------- [2] 摊平与 diff
check('flattenSettings 只收白名单里的叶子', () => {
  const f = S.flattenSettings(mkSettings());
  eq(f.enabled, undefined, 'enabled');
  eq(f['enhance.seamlessPages'], 10, 'seamlessPages');
  eq(Array.isArray(f['adblock.subscriptions']), true, 'subscriptions 是数组');
});
check('flattenTags：同标签只留优先级最高的那一栏', () => {
  const s = mkSettings();
  s.highlight.favorite = ['x', 'y'];
  s.highlight.disliked = ['y'];
  // y 同时出现在 favorite 与 disliked，blocked 为空 → 按 屏蔽 > 厌恶 > 喜好 归到 disliked
  const f1 = S.flattenTags(s);
  eq(f1.x, 'favorite');
  eq(f1.y, 'disliked');
  s.highlight.blocked = ['y'];
  eq(S.flattenTags(s).y, 'blocked', '进了屏蔽栏则屏蔽胜出');
});
check('diffSettings：没变就是空对象', () => {
  eq(S.diffSettings(mkSettings(), mkSettings()), {});
});
check('diffSettings：只报变了的路径', () => {
  const next = mkSettings();
  next.enhance.seamlessPages = 3;
  eq(S.diffSettings(mkSettings(), next), { 'enhance.seamlessPages': 3 });
});
check('diffSettings：数组按内容比较（顺序敏感）', () => {
  const next = mkSettings();
  next.adblock.subscriptions = ['https://a.txt'];
  eq(S.diffSettings(mkSettings(), next), {});
  next.adblock.subscriptions = ['https://b.txt'];
  eq(S.diffSettings(mkSettings(), next), { 'adblock.subscriptions': ['https://b.txt'] });
});
check('diffTags：新增 / 换栏 / 删除都有记录，删除是墓碑', () => {
  const prev = mkSettings();
  prev.highlight.favorite = ['a', 'b'];
  prev.highlight.blocked = ['c'];
  const next = mkSettings();
  next.highlight.favorite = ['a'];
  next.highlight.blocked = ['b', 'c'];
  const d = S.diffTags(prev, next);
  eq(d.a, undefined, 'a 没变');
  eq(d.b, 'blocked', 'b 换栏');
  eq(d.c, undefined, 'c 没变');
  prev.highlight.favorite = ['a', 'b', 'gone'];
  eq(S.diffTags(prev, next).gone, 'none', 'gone 墓碑');
});

// ---------------------------------------------------------------- [3] reconcileMeta
check('reconcileMeta：首次把所有非空项都打上时间戳', () => {
  const s = mkSettings();
  s.highlight.favorite = ['fav1'];
  const r = S.reconcileMeta(s, base(), 1000, DEV);
  eq(r.changed, true);
  eq(r.meta.tags.fav1, { l: 'favorite', t: 1000, d: DEV });
  eq(r.meta.settings['enhance.seamlessPages'].v, 10);
});
check('reconcileMeta：第二次同样状态不再改时间戳', () => {
  const s = mkSettings();
  const r1 = S.reconcileMeta(s, base(), 1000, DEV);
  const r2 = S.reconcileMeta(s, r1.meta, 2000, DEV);
  eq(r2.changed, false);
  eq(r2.meta.settings['enhance.seamlessPages'].t, 1000, '时间戳不该被刷新');
});
check('reconcileMeta：删掉的标签变成墓碑', () => {
  const s = mkSettings();
  s.highlight.favorite = ['x'];
  const r1 = S.reconcileMeta(s, base(), 1000, DEV);
  const s2 = mkSettings();
  const r2 = S.reconcileMeta(s2, r1.meta, 2000, DEV);
  eq(r2.meta.tags.x, { l: 'none', t: 2000, d: DEV });
});
check('reconcileMeta：改动才打新时间戳', () => {
  const s = mkSettings();
  const r1 = S.reconcileMeta(s, base(), 1000, DEV);
  const s2 = mkSettings();
  s2.reader.preload = 20;
  const r2 = S.reconcileMeta(s2, r1.meta, 3000, DEV);
  eq(r2.meta.settings['reader.preload'], { v: 20, t: 3000, d: DEV });
  eq(r2.meta.settings['enhance.seamlessPages'].t, 1000, '没动的项保持原时间戳');
});

// ---------------------------------------------------------------- [4] LWW 与同毫秒
const tag = (l, t, d = DEV) => ({ l, t, d });
check('LWW：时间戳大的胜（标签）', () => {
  const r = S.mergeDocs(
    { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000) }, settings: {} },
    { ...S.emptyDoc(DEV2, 4000), tags: { a: tag('disliked', 4000) }, settings: {} },
    { device: DEV, now: 6000 }
  );
  eq(r.doc.tags.a.l, 'favorite');
});
check('LWW：同毫秒用 deviceId 字典序决胜，且两边算出同一结果', () => {
  const local = { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000, 'd-aaa') } };
  const remote = { ...S.emptyDoc(DEV2, 5000), tags: { a: tag('disliked', 5000, 'd-bbb') } };
  const r1 = S.mergeDocs(local, remote, { device: DEV, now: 6000 });
  const r2 = S.mergeDocs(remote, local, { device: DEV2, now: 6000 });
  eq(r1.doc.tags.a.l, 'disliked', 'd-bbb 更大');
  eq(r2.doc.tags.a.l, 'disliked', '反向也一致');
});
check('LWW：墓碑更新则删除生效', () => {
  const r = S.mergeDocs(
    { ...S.emptyDoc(DEV, 9000), tags: { a: tag('none', 9000) } },
    { ...S.emptyDoc(DEV2, 8000), tags: { a: tag('blocked', 8000) } },
    { device: DEV, now: 9500 }
  );
  eq(r.doc.tags.a.l, 'none');
});
check('LWW：墓碑更旧则标签复活（视为重新加入）', () => {
  const r = S.mergeDocs(
    { ...S.emptyDoc(DEV, 9000), tags: { a: tag('favorite', 9000) } },
    { ...S.emptyDoc(DEV2, 8000), tags: { a: tag('none', 8000) } },
    { device: DEV, now: 9500 }
  );
  eq(r.doc.tags.a.l, 'favorite');
});
check('设置项走普通 LWW（逐项，不整体覆盖）', () => {
  const r = S.mergeDocs(
    { ...S.emptyDoc(DEV, 5000), settings: { 'reader.preload': { v: 20, t: 5000, d: DEV }, 'reader.fit': { v: 'page', t: 1000, d: DEV } } },
    { ...S.emptyDoc(DEV2, 4000), settings: { 'reader.preload': { v: 3, t: 4000, d: DEV2 }, 'reader.fit': { v: 'width', t: 4000, d: DEV2 } } },
    { device: DEV, now: 6000 }
  );
  eq(r.doc.settings['reader.preload'].v, 20, '本地较新');
  eq(r.doc.settings['reader.fit'].v, 'width', '云端较新');
});

// ---------------------------------------------------------------- [5] 首次合并不传播删除
check('首次合并：云端墓碑不会删掉本地标签', () => {
  const local = { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000) } };
  const remote = { ...S.emptyDoc(DEV2, 9000), tags: { a: tag('none', 9000) } };
  const merged = S.mergeDocs(local, remote, { device: DEV, now: 9000, firstMerge: true });
  eq(merged.doc.tags.a.l, 'favorite');
});
check('首次合并：本地墓碑也不会删掉云端标签', () => {
  const local = { ...S.emptyDoc(DEV, 9000), tags: { a: tag('none', 9000) } };
  const remote = { ...S.emptyDoc(DEV2, 5000), tags: { a: tag('blocked', 5000) } };
  const merged = S.mergeDocs(local, remote, { device: DEV, now: 9000, firstMerge: true });
  eq(merged.doc.tags.a.l, 'blocked');
});
check('首次合并：两边都有真值 → 取较新', () => {
  const merged = S.mergeDocs(
    { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000) } },
    { ...S.emptyDoc(DEV2, 4000), tags: { a: tag('disliked', 4000) } },
    { device: DEV, now: 6000, firstMerge: true }
  );
  eq(merged.doc.tags.a.l, 'favorite');
});
check('首次合并：同时间戳不同栏 → 屏蔽 > 厌恶 > 喜好', () => {
  const merged = S.mergeDocs(
    { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000, 'd-bbb') } },
    { ...S.emptyDoc(DEV2, 5000), tags: { a: tag('blocked', 5000, 'd-aaa') } },
    { device: DEV, now: 6000, firstMerge: true }
  );
  eq(merged.doc.tags.a.l, 'blocked');
});
check('首次合并：并集（各自独有的都保留）', () => {
  const merged = S.mergeDocs(
    { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000) } },
    { ...S.emptyDoc(DEV2, 5000), tags: { b: tag('blocked', 5000) } },
    { device: DEV, now: 6000, firstMerge: true }
  );
  eq(Object.keys(merged.doc.tags).sort(), ['a', 'b']);
});
check('非首次合并：删除照常传播（与 firstMerge 对照）', () => {
  const merged = S.mergeDocs(
    { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000) } },
    { ...S.emptyDoc(DEV2, 9000), tags: { a: tag('none', 9000) } },
    { device: DEV, now: 9000 }
  );
  eq(merged.doc.tags.a.l, 'none');
});

// ---------------------------------------------------------------- [6] 时钟校正
check('时钟校正：服务端更新则压成 server+1', () => {
  eq(S.correctClock(1000, 5000), 5001);
});
check('时钟校正：本地超前 5 分钟以上也压成 server+1', () => {
  eq(S.correctClock(1000 + 10 * 60 * 1000, 1000), 1001);
});
check('时钟校正：正常误差内保留本机时间', () => {
  eq(S.correctClock(1000 + 60 * 1000, 1000), 1000 + 60 * 1000);
});
check('时钟校正：没有服务端时间就原样返回', () => {
  eq(S.correctClock(1234, 0), 1234);
});

// ---------------------------------------------------------------- [7] 文档校验与损坏处理
check('isSyncDoc：合法文档通过', () => {
  eq(S.isSyncDoc(S.emptyDoc(DEV, 1)), true);
});
check('isSyncDoc：app 不对 / 缺字段 / null 都拒绝', () => {
  eq(S.isSyncDoc(null), false);
  eq(S.isSyncDoc({}), false);
  eq(S.isSyncDoc({ ...S.emptyDoc(DEV, 1), app: 'other' }), false);
  eq(S.isSyncDoc({ ...S.emptyDoc(DEV, 1), tags: null }), false);
  eq(S.isSyncDoc('{"app":"hitomi-enhancer"}'), false);
});
check('mergeDocs：云端为 null 时原样返回本地', () => {
  const local = { ...S.emptyDoc(DEV, 5000), tags: { a: tag('favorite', 5000) } };
  const r = S.mergeDocs(local, null, { device: DEV, now: 6000 });
  eq(r.doc.tags.a.l, 'favorite');
  eq(r.doc.updatedAt, 6000);
});

// ---------------------------------------------------------------- [8] 回写本地
check('applyTags：三栏重建，墓碑不出现', () => {
  const out = S.applyTags(mkSettings(), {
    a: tag('favorite', 1),
    b: tag('blocked', 1),
    c: tag('none', 1),
  });
  eq(out.highlight.favorite, ['a']);
  eq(out.highlight.blocked, ['b']);
  eq(out.highlight.disliked, []);
});
check('applySettings：只套白名单内的路径', () => {
  const out = S.applySettings(mkSettings(), {
    'reader.preload': { v: 42, t: 1, d: DEV },
    'download.concurrency': { v: 99, t: 1, d: DEV },
    '不存在的路径': { v: 1, t: 1, d: DEV },
  });
  eq(out.reader.preload, 42);
  eq(out.download.concurrency, 8, '设备级字段不该被云端覆盖');
});
check('applyDoc：标签与设置一起套用', () => {
  const doc = {
    ...S.emptyDoc(DEV, 1),
    tags: { z: tag('disliked', 1) },
    settings: { 'reader.fit': { v: 'height', t: 1, d: DEV } },
  };
  const out = S.applyDoc(mkSettings(), doc);
  eq(out.highlight.disliked, ['z']);
  eq(out.reader.fit, 'height');
});
check('applyDoc 不修改入参（纯函数）', () => {
  const s = mkSettings();
  const snapshot = JSON.stringify(s);
  S.applyDoc(s, { ...S.emptyDoc(DEV, 1), tags: { q: tag('favorite', 1) }, settings: {} });
  eq(JSON.stringify(s), snapshot);
});

// ---------------------------------------------------------------- [9] 冲突概览
check('summarizeConflict：数出云端独有 / 本地独有 / 冲突 / 设置差异', () => {
  const local = {
    ...S.emptyDoc(DEV, 1),
    tags: { a: tag('favorite', 1), b: tag('favorite', 1), c: tag('blocked', 1) },
    settings: { 'reader.preload': { v: 20, t: 1, d: DEV } },
  };
  const remote = {
    ...S.emptyDoc(DEV2, 1),
    tags: { a: tag('disliked', 1), d: tag('blocked', 1), e: tag('none', 1) },
    settings: { 'reader.preload': { v: 3, t: 1, d: DEV2 } },
  };
  const c = S.summarizeConflict(local, remote);
  eq(c.remoteTags, 2, '云端非墓碑数');
  eq(c.remoteOnlyTags, 1, 'd 是云端独有（e 是墓碑不计）');
  eq(c.localOnlyTags, 2, 'b / c 本地独有');
  eq(c.conflictingTags, 1, 'a 冲突');
  eq(c.differingSettings, 1);
});
check('summarizeConflict：云端为空时全零', () => {
  const c = S.summarizeConflict({ ...S.emptyDoc(DEV, 1), tags: { a: tag('favorite', 1) } }, null);
  eq(c.remoteTags, 0);
  eq(c.localOnlyTags, 0, '没有云端就不算「本地独有」');
});

check('describeMeta：四种状态文案', () => {
  eq(S.describeMeta(null), '未启用');
  eq(S.describeMeta({ ...base(), provider: 'off' }), '未启用');
  eq(S.describeMeta({ ...base(), provider: 'webdav' }), '尚未同步');
  eq(S.describeMeta({ ...base(), provider: 'webdav', pending: true }), '有未上传的改动');
  eq(S.describeMeta({ ...base(), provider: 'webdav', lastError: 'boom' }), '上次失败：boom');
});
check('buildDoc：rev 自增、updatedAt 用传入的 now', () => {
  const m = { ...base(), rev: 7 };
  const doc = S.buildDoc(mkSettings(), m, 12345, DEV);
  eq(doc.rev, 8);
  eq(doc.updatedAt, 12345);
  eq(doc.device, DEV);
  eq(doc.app, 'hitomi-enhancer');
});
check('newDeviceId 每次不同', () => {
  const a = S.newDeviceId();
  const b = S.newDeviceId();
  return a !== b && a.startsWith('d-');
});

// ---------------------------------------------------------------- [10] 自动翻译标签
const at = (v, t, d = DEV) => ({ v, t, d });

check('autoTagKey：目标语言参与分键（同标签不同语言各存一份）', () => {
  eq(S.autoTagKey('Apron', 'zh-Hans'), 'zh-Hans|apron');
  eq(S.autoTagKey('apron', 'zh-Hant'), 'zh-Hant|apron');
});
check('自动翻译与词库译文分开存（不在 Settings 里）', () => {
  const paths = S.SYNC_SETTING_PATHS.join(',');
  return !paths.includes('tagAuto') && !paths.includes('autoTag');
});
check('withDefaults：老文档缺 autoTags 时补空表', () => {
  const legacy = { app: 'hitomi-enhancer', version: 1, updatedAt: 1, device: DEV, rev: 1, tags: {}, settings: {} };
  eq(S.withDefaults(legacy).autoTags, {});
  eq(S.withDefaults(S.emptyDoc(DEV, 1)).autoTags, {});
});
check('reconcileMeta：新译文打时间戳，消失的条目写墓碑', () => {
  const m = S.reconcileMeta(mkSettings(), base(), 1000, DEV, { 'zh-Hans|foo': '福' });
  eq(m.changed, true);
  eq(m.meta.autoTags['zh-Hans|foo'], { v: '福', t: 1000, d: DEV });
  const m2 = S.reconcileMeta(mkSettings(), m.meta, 2000, DEV, {});
  eq(m2.meta.autoTags['zh-Hans|foo'], { v: '', t: 2000, d: DEV });
});
check('reconcileMeta：译文没变就不刷新时间戳', () => {
  const m1 = S.reconcileMeta(mkSettings(), base(), 1000, DEV, { 'zh-Hans|foo': '福' });
  const m2 = S.reconcileMeta(mkSettings(), m1.meta, 5000, DEV, { 'zh-Hans|foo': '福' });
  eq(m2.changed, false);
  eq(m2.meta.autoTags['zh-Hans|foo'].t, 1000);
});
check('自动翻译冲突：以较新的译文为准（用户明确要求）', () => {
  const local = { ...S.emptyDoc(DEV, 5000), autoTags: { k: at('旧译', 5000) } };
  const remote = { ...S.emptyDoc(DEV2, 9000), autoTags: { k: at('新译', 9000) } };
  const r = S.mergeDocs(local, remote, { device: DEV, now: 9500 });
  eq(r.doc.autoTags.k.v, '新译');
});
check('自动翻译：本地较新则本地赢', () => {
  const local = { ...S.emptyDoc(DEV, 9000), autoTags: { k: at('新译', 9000) } };
  const remote = { ...S.emptyDoc(DEV2, 5000), autoTags: { k: at('旧译', 5000) } };
  eq(S.mergeDocs(local, remote, { device: DEV, now: 9500 }).doc.autoTags.k.v, '新译');
});
check('自动翻译：非首次合并传播删除', () => {
  const local = { ...S.emptyDoc(DEV, 9000), autoTags: { k: at('', 9000) } };
  const remote = { ...S.emptyDoc(DEV2, 5000), autoTags: { k: at('旧译', 5000) } };
  eq(S.mergeDocs(local, remote, { device: DEV, now: 9500 }).doc.autoTags.k.v, '');
});
check('自动翻译：首次合并不传播删除（与标签一致）', () => {
  const local = { ...S.emptyDoc(DEV, 5000), autoTags: { k: at('译', 5000) } };
  const remote = { ...S.emptyDoc(DEV2, 9000), autoTags: { k: at('', 9000) } };
  eq(S.mergeDocs(local, remote, { device: DEV, now: 9500, firstMerge: true }).doc.autoTags.k.v, '译');
});
check('applyAutoTags：墓碑不落回本地表', () => {
  eq(S.applyAutoTags({ a: at('甲', 1), b: at('', 1) }), { a: '甲' });
});
check('pruneAutoTagsByDict：词库有了就剪掉机器译文', () => {
  const local = { 'zh-Hans|apron': '围裙', 'zh-Hans|foo': '福' };
  const dict = { apron: '围裙 ♀' };
  const r = S.pruneAutoTagsByDict(local, (slug) => dict[slug]);
  eq(r.kept, { 'zh-Hans|foo': '福' }, '只留词库没有的');
  eq(r.dropped, ['zh-Hans|apron']);
});
check('pruneAutoTagsByDict：词库查不到则全部保留', () => {
  const local = { 'zh-Hans|a': '甲', 'zh-Hant|a': '甲' };
  const r = S.pruneAutoTagsByDict(local, () => undefined);
  eq(Object.keys(r.kept).length, 2);
  eq(r.dropped, []);
});
check('pruneAutoTagsByDict：同标签不同语言分别判断（词库命中则都剪）', () => {
  const local = { 'zh-Hans|a': '甲', 'zh-Hant|a': '甲' };
  const r = S.pruneAutoTagsByDict(local, () => '甲');
  eq(r.dropped.sort(), ['zh-Hans|a', 'zh-Hant|a']);
});
check('剪枝 + reconcileMeta 形成墓碑（能上传删除）', () => {
  const m1 = S.reconcileMeta(mkSettings(), base(), 1000, DEV, { 'zh-Hans|apron': '围裙' });
  const pruned = S.pruneAutoTagsByDict({ 'zh-Hans|apron': '围裙' }, () => '围裙 ♀');
  const m2 = S.reconcileMeta(mkSettings(), m1.meta, 2000, DEV, pruned.kept);
  eq(m2.meta.autoTags['zh-Hans|apron'].v, '', '变成墓碑');
  eq(m2.changed, true);
});

// ---------- 汇总 ----------
rmSync(outdir, { recursive: true, force: true });
const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name}${r.ok ? '' : `\n        ${r.err}`}`);
console.log(`\n${failed.length ? 'FAIL' : 'PASS'}: ${results.length - failed.length} 项通过, ${failed.length} 项失败`);
process.exit(failed.length ? 1 : 0);
