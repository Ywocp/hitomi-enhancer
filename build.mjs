// 构建脚本。走 esbuild 的 **CLI** 而不是 JS API：JS API 会用管道 stdio 拉起原生二进制，在受限沙箱 / 部分 CI 里直接 `spawn EPERM`
// CLI 子进程用 `stdio:'inherit'`，任何环境都能跑，产物逐字节一致（content 63185B / probe 963B / worker 8619B / background 2148B，
// 与旧版 JS API 完全对齐）。
import { spawn, spawnSync } from 'node:child_process';
import { copyFile, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const watch = process.argv.includes('--watch');
const ESBUILD = join(root, 'node_modules', 'esbuild', 'bin', 'esbuild');

const common = [
  '--bundle',
  '--target=chrome114',
  '--legal-comments=none',
  watch ? '--sourcemap=inline' : '--minify',
];

/** 每个入口单独一次调用：CLI 的多入口按 basename 命名，两个 index 会撞名 */
const BUILDS = [
  {
    entry: 'src/content/bootstrap.ts',
    out: 'dist/content.js',
    extra: ['--format=iife', '--loader:.css=text', '--jsx=automatic', '--jsx-import-source=preact'],
  },
  { entry: 'src/page/probe-bootstrap.ts', out: 'dist/probe.js', extra: ['--format=iife'] },
  // document_start 的抢跑拦截（阅读入口），必须早于页面脚本
  { entry: 'src/content/guard.ts', out: 'dist/guard.js', extra: ['--format=iife'] },
  { entry: 'src/worker/index.ts', out: 'dist/worker.js', extra: ['--format=iife'] },
  // 站点 → hitomi 索引桥接。独立入口：dlsite / fanza 上只需要「读几个字段 + 挂个小按钮」，
  // 没有必要为了一个按钮把 168KB 的面板也加载进去。
  { entry: 'src/content/bridge.ts', out: 'dist/bridge.js', extra: ['--format=iife'] },
  { entry: 'src/background/index.ts', out: 'dist/background.js', extra: ['--format=esm'] },
  {
    entry: 'src/options/index.tsx',
    out: 'dist/options.js',
    extra: ['--format=iife', '--jsx=automatic', '--jsx-import-source=preact'],
  },
  // 工具栏面板（点扩展图标弹出）。单独入口而不是塞进 options：popup 与设置页的布局约束完全不同（320px 宽、无滚动条、点一下就关），共用会互相拖累。
  {
    entry: 'src/popup/index.tsx',
    out: 'dist/popup.js',
    extra: ['--format=iife', '--jsx=automatic', '--jsx-import-source=preact'],
  },
];

const argsOf = (b) => [...common, ...b.extra, `--outfile=${b.out}`, b.entry];

function runSync(args) {
  const r = spawnSync(process.execPath, [ESBUILD, ...args], { cwd: root, stdio: 'inherit' });
  if (r.error) throw r.error;
  if (r.status !== 0) process.exit(r.status ?? 1);
}

await mkdir(join(root, 'dist/rules'), { recursive: true });

if (watch) {
  for (const b of BUILDS) {
    const child = spawn(process.execPath, [ESBUILD, ...argsOf(b), '--watch'], { cwd: root, stdio: 'inherit' });
    child.on('exit', (code) => {
      if (code) console.error(`[watch] ${b.entry} 退出，code=${code}`);
    });
  }
  console.log('[watch] 监听中，改动后请在 edge://extensions 点刷新');
} else {
  for (const b of BUILDS) runSync(argsOf(b));
}

// 静态资源
const manifest = JSON.parse(await readFile(join(root, 'manifest.json'), 'utf8'));
await writeFile(join(root, 'dist/manifest.json'), JSON.stringify(manifest, null, 2));
await copyFile(join(root, 'public/rules.json'), join(root, 'dist/rules/rules.json'));
await copyFile(join(root, 'public/worker.html'), join(root, 'dist/worker.html'));
await copyFile(join(root, 'public/options.html'), join(root, 'dist/options.html'));
await copyFile(join(root, 'src/options/options.css'), join(root, 'dist/options.css'));
await copyFile(join(root, 'public/popup.html'), join(root, 'dist/popup.html'));
await copyFile(join(root, 'src/popup/popup.css'), join(root, 'dist/popup.css'));

// 扩展图标：右键菜单项、工具栏按钮、扩展管理页都用 manifest 的 `icons`。
// 没有 icons 时，右键菜单里那一项只会显示通用拼图块 —— 用户认不出是哪个扩展。
await mkdir(join(root, 'dist/icons'), { recursive: true });
for (const size of [16, 32, 48, 128]) {
  await copyFile(join(root, `public/icons/icon-${size}.png`), join(root, `dist/icons/icon-${size}.png`));
}

// 捆绑词库（`public/dict.json`）。
// 它由 `tools/build-bundled-dict.mjs` 从上游 db.text.json 预生成 —— **不在这里现算**，
// 因为 4 MB 的源文件不该成为构建依赖（换台机器 clone 下来就没有）。
let dictNote = '（未捆绑，运行期联网拉取）';
try {
  await copyFile(join(root, 'public/dict.json'), join(root, 'dist/dict.json'));
  dictNote = `${((await stat(join(root, 'dist/dict.json'))).size / 1024 / 1024).toFixed(2)}MB`;
} catch {
  await rm(join(root, 'dist/dict.json'), { force: true });
}

const size = async (p) => `${((await stat(join(root, p))).size / 1024).toFixed(1)}KB`;
if (!watch) {
  console.log(
    `[build] content ${await size('dist/content.js')}  probe ${await size('dist/probe.js')}  ` +
      `worker ${await size('dist/worker.js')}  background ${await size('dist/background.js')}  ` +
      `options ${await size('dist/options.js')}  popup ${await size('dist/popup.js')}  ` +
      `bridge ${await size('dist/bridge.js')}  dict ${dictNote}`
  );
}