/**
 * 把 EhTagTranslation 的发布库预处理成「捆绑词库」。
 *
 * 为什么要有这个步骤，而不是让 SW 首装去拉 4 MB：
 *  - 用户要求「扩展默认带词库」—— 首装开箱可用、断网可用；
 *  - 原始 db.text.json 是 4.09 MB，而解析后的 cache 只有 2.76 MB（去掉 intro/links 等用不到的字段），
 *    再经 crx/zip 压缩后约 1.2 MB。捆绑解析结果比捆绑原始 JSON 更省。
 *
 * 产物：`public/dict.json`，形状 `{u,c,m}`（updatedAt / count / map），
 * 由 `build.mjs` copy 到 `dist/dict.json`，SW 首装时读它写入 `chrome.storage.local['ehtag:dict']`。
 *
 * 用法：node tools/build-bundled-dict.mjs <db.text.json 路径>
 * 没有源文件时（普通开发机不必然存着 4 MB 原始库）直接跳过，构建仍能继续 —— 只是不捆绑词库。
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const src = process.argv[2] || path.join(root, '.tmp', 'db.text.json');
const out = path.join(root, 'public', 'dict.json');

if (!existsSync(src)) {
  console.log('[dict] 没有源文件，跳过捆绑（运行期照旧联网拉取）:', src);
  process.exit(0);
}

// 用真实的 parseEhtagDatabase 解析，保证捆绑词库与运行期联网拉取的形状完全一致
const tmp = mkdtempSync(path.join(tmpdir(), 'he-dict-'));
buildSync({
  entryPoints: [path.join(root, 'src', 'shared', 'ehtag.ts')],
  outfile: path.join(tmp, 'ehtag.cjs'),
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'node18',
  logLevel: 'silent',
});
const E = await import(new URL(`file://${path.join(tmp, 'ehtag.cjs').replace(/\\/g, '/')}`).href);

const raw = JSON.parse(readFileSync(src, 'utf8'));
const head = raw?.head?.sha ? String(raw.head.sha) : '';
const cache = E.parseEhtagDatabase(raw, Date.now());
rmSync(tmp, { recursive: true, force: true });

// 紧凑键名只是为了让人一眼看出这是构建产物；字段语义与 EhtagCache 一一对应
const payload = { u: cache.updatedAt, c: cache.count, m: cache.map, h: head.slice(0, 12) };
writeFileSync(out, JSON.stringify(payload));
const bytes = Buffer.byteLength(JSON.stringify(payload));
console.log(
  `[dict] 捆绑词库已生成 public/dict.json：${cache.count} 条 / ${Object.keys(cache.map).length} key，` +
    `${(bytes / 1024 / 1024).toFixed(2)} MB（来源 head=${head.slice(0, 12) || 'n/a'}）`
);
