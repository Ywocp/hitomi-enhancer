# Hitomi 增强

Chrome / Edge (MV3) 扩展。为 hitomi.la 增加顶栏控制面板、列表过滤与批量下载。

## 安装

1. 打开 `edge://extensions/`（Chrome 用 `chrome://extensions/`）
2. 打开左下角「**开发人员模式**」
3. 点「**加载解压缩的扩展**」，选择本项目的 `dist/` 目录
4. 打开 hitomi.la，顶栏右侧出现「设置」

> 开发人员模式是硬性前提：Chromium 不允许加载未签名目录。开关关闭时，「加载解压缩的扩展」按钮根本不会出现。

## 功能

### 界面
- **页内常驻侧栏**（视口 ≥1460 时自动展开，主内容让位不遮挡）；窄屏降级为抽屉
- 顶栏吸顶悬浮（阅读页自动关闭，避免挤压画面）
- 标签折叠改为内联「展开 +N / 收起」按钮，不再跳转标签页
- 列表标题自动换行，长标题不再被截断

### 翻译
- 网页 UI 文案：内置字典，不走网络
- **标签 / 画师 / 系列：离线词库优先**（[EhTagTranslation](https://github.com/EhTagTranslation/Database)
  约 3.9 万条已汉化词条，`设置 → 翻译 → 离线词库` 一键下载，存 `chrome.storage.local['ehtag:dict']`），
  未命中的标签回落 Bing / Google 在线机翻并本地缓存；鼠标悬停显示原文
- 标题译文：插入标题元素内部，跟随原标题字色与内边距，字号 0.72em（仅在线机翻，词库不参与）
- 在线机翻连续 3 条整体失败会熔断 10 分钟，避免网络不通时每次翻页都空跑几十个请求

### 过滤
- 类型过滤（6 类复选）+ 语言过滤（40 种，带搜索）+ 页数范围
- 标签黑名单：匹配标签、作者、系列、角色、类型、语言
- 同时接受全 slug（`female:apron`）和裸名（`apron`），支持 `a & b | c` 表达式
- 喜好（绿）/ 厌恶（红）标签高亮
- 本页全部被过滤时自动跳下一页（带防循环保护）
- 翻页、排序、筛选后自动重新应用（MutationObserver）

### 翻页
- 非搜索页分页条插入跳页输入框
- 滚轮快滑自动翻页：底部翻页条可见时连续两次快速下滑进入下一页

### 在线阅读
- 接管画廊页「在线阅读」，用扩展自己的图片 URL 起全屏浮层，不跳 `/reader/`
- **双模式**：`paged` 单页 / `scroll` 纵向懒加载长图流（IntersectionObserver 按预加载距离取图）
- **三档适配**：`width` 占满视口宽 / `height` 占满视口高 / `original` 原始尺寸可拖拽平移
- 翻页：左右半屏点击 / `←` `→` / `PageUp` `PageDown` / 空格 / 滚轮（长页滚到底才翻，避免看不到下半截）
  / `Home` `End` 跳首尾；首尾有 toast 提示，不静默
- **缩放** `+` `-`（0.5–4 倍，会话内记忆）、`F` 全屏、`Esc` 关闭
- **预加载**当前页前后 N 页（可配 1–10），翻页基本无白屏
- 单页加载失败显示「第 N 页加载失败 · 点击重试」占位，不白屏
- 顺带修掉站点阅读页 `#comicImages` 的宽度裁切，图片按比例居中

### 批量下载
- **接管画廊页原版「下载」按钮**，进度同步到原版 `#progressbar` 和按钮文本
- 静默 ZIP 模式（默认）：后台取完全部图片打包成单个 `作品名.zip`，不落散图
- 也可切换为逐张落盘 `下载/hitomi/<作品名>/001.webp`
- 格式 webp / avif（同一作品 avif 通常小 15–38%）
- 并发 1–512 可配，**慢启动爬坡**：从 4 起步，成功就 +1 贴住服务端限流线；
  遇 503 自动减半 + 指数退避（最长 8 次尝试不丢单）
- **分卷**：`download.volumeMB` 设 100–2048 时按体积切成 `作品名.part1.zip`、`.part2.zip`…
  （0 = 不分卷；单卷不拆分单个文件）
- 进度写入 `chrome.storage`，刷新页面不丢
- **断点续传**（默认开）：重跑同一作品时跳过上次已成功的页，只补失败的（zip 模式因不落散图会全量重跑）
- **任务历史**：`dl:history` 记最近 N 条（0–100，默认 20），面板可清空
- **失败页重试**：任务记录里有失败页时，面板出现「重试失败页（N）」，只重跑那几页
  （重试需要本次会话的图片 URL 缓存在内存里，SW 被回收后会提示重新发起下载）

### 配置备份
- 「配置」页可导出/导入 JSON（含全部设置），也支持一键恢复默认
- 导入兼容旧版 0.1.x 的配置结构，会自动迁移

## 开发

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run build       # 产物输出到 dist/
npm run watch       # 监听模式（仍需在扩展页手动刷新）
```

改动后到 `edge://extensions` 点该扩展卡片上的刷新按钮。

## 架构

| 文件 | 执行世界 | 职责 |
|---|---|---|
| `src/page/probe.ts` | MAIN | 读 `galleryinfo`，调用站点 `url_from_url_from_hash()` 生成图片 URL，postMessage 回传 |
| `src/content/index.tsx` | ISOLATED | 顶栏按钮、注入 Shadow DOM 侧栏、调度过滤/增强/翻译、**接管 #dl-button**、原版进度条同步、注入隐藏 worker iframe |
| `src/content/filter.ts` | ISOLATED | 类型 / 语言 / 页数 / 黑名单过滤与喜好厌恶高亮，`a & b \| c` 表达式 |
| `src/content/enhance.ts` | ISOLATED | 标签内联展开、列表页数徽章（IntersectionObserver 懒加载）、预览新标签、跳页输入框 |
| `src/content/translate.ts` | ISOLATED | UI 字典（不走网络）+ 标签/画师/标题译文注入；标签优先查离线词库 |
| `src/content/reader.ts` | ISOLATED | 在线阅读浮层（捕获阶段接管 `read-online`）：paged/scroll 双模式、三档适配、预加载、缩放快捷键 |
| `src/content/wheel.ts` | ISOLATED | 滚轮快滑到列表底部自动翻页 |
| `src/panel/App.tsx` | ISOLATED | Preact 面板（桌面侧栏与移动抽屉复用，6 个 tab） |
| `src/panel/panel.css` | ISOLATED | 面板样式（注入 Shadow DOM，不受站点 CSS 影响） |
| `src/worker/index.ts` | 扩展页(iframe) | **下载执行器**：取图、零依赖 ZIP 打包、落盘、AIMD 并发控制、进度广播、任务记录 / 断点续传 / 失败页重试 |
| `src/shared/zip.ts` | — | 手写 store 模式 ZIP（图片已压缩，deflate 纯浪费 CPU） |
| `src/shared/translate.ts` | 扩展页(iframe) | Bing 主 / Google 备的机器翻译，result 缓存 + 连续失败熔断 |
| `src/shared/ehtag.ts` | — | EhTagTranslation 发布库解析（全 slug + 裸名双 key）与查表，纯逻辑 |
| `src/shared/types.ts` | — | 设置契约、`DEFAULT_SETTINGS`、消息类型、`EHTAG_KEY` / `DL_JOB_PREFIX` / `DL_HISTORY_KEY` |
| `src/shared/settings.ts` | — | `normalizeSettings` 深合并 + clamp + 0.1.x 配置迁移 |
| `src/background/index.ts` | SW | 轻量编排：DNR 规则兜底、windowId、页数批量查询、**离线词库下载与缓存** |
| `public/rules.json` | DNR | 给 CDN 请求补 `Referer: https://hitomi.la/` |

侧栏是**页内 Shadow DOM**（`aside#hitomi-enhancer-sidebar`），不使用 `chrome.sidePanel`——
manifest 不申请该权限，工具栏图标也没有 popup，点击无行为，只有悬停标题。

下载执行器通过 content script 注入的**隐藏 iframe**（`web_accessible_resources`）运行，
拥有完整扩展 API 且不受 SW 回收影响；DNR 的 Referer 补头对它的 fetch 生效。

离线词库由 SW 拉取：URL 是 `github.com/EhTagTranslation/Database/releases/latest/download/db.text.json`，
会 302 到 `release-assets.githubusercontent.com`，所以 manifest 的 `host_permissions`
同时申请了 `github.com`、`release-assets.githubusercontent.com`、`objects.githubusercontent.com`。

## 验证

```bash
# 前置：启动带调试端口的 Edge 并加载 dist（见上）
npm run verify
node tools/tmp-dl-selftest.mjs   # 下载器纯逻辑自测（续传过滤 / 分卷 / 历史 / 重试）
```

`tools/verify.mjs` 会跑 21 项断言：布局（侧栏不遮挡、sticky、搜索区不被挤、译文对齐、徽章行内）、
详情页（标题译文、页数、下载按钮接管、阅读浮层打开/翻页/关闭）、阅读器增强（模式与适配属性、缩放）、
配置页入口、v0.4.0 新增分区、离线词库直出、分卷算法。

在线机翻不可达时（Bing 返回空 body、Google 连不通），两条「标题译文」断言会自动记为 **SKIP**
而不是 FAIL —— 页面此时会打 `document.documentElement.dataset.heMt = 'off'`，标签汉化仍由离线词库
完成（`dataset.heDict = 'hit<n>'`）。

## 实测约束（踩过的坑，别重犯）

1. **DNR 的 `modifyHeaders` 不作用于 `chrome.downloads`**。直下 CDN 返回 `SERVER_BAD_CONTENT`。必须在扩展页面内 `fetch`（DNR 对 fetch 生效）→ blob → downloads。
2. **Referer 必须精确等于 `https://hitomi.la/`**。`www.hitomi.la`、CDN 自身子域、任意第三方站全部 404。
3. **CDN 有 IP 级动态限流**：短时间重复下载同批内容全体 503（curl 单个仍 200）。没有硬并发上限——32 并发实测 0.4s/请求全部成功，64+ 排队但 0 失败。对策是 AIMD 爬坡 + 无限退避重试，而不是降并发上限。
4. **Edge 155 的 `chrome.offscreen.createDocument` 创建的是 about:blank 空壳**（location=about:blank、零脚本），offscreen API 不可用。用 content script 注入的隐藏 iframe（worker.html）替代。
5. **SW 里 `chrome.runtime.sendMessage` 发往扩展页面的响应会丢**（实测返回 undefined）。请求-响应用 `chrome.runtime.connect` 长连接，或干脆让扩展页面直接监听广播。
6. **Edge 对 zip 的安全扫描会让 `downloads.download()` 的 promise 拖几分钟**，期间下载项 bytes 已到位但 state 仍是 in_progress。落盘完成判定必须用 `downloads.onChanged` 事件驱动，且 `download()` 要限时（4s）拿 id，拿不到就用 `filenameRegex` 轮询找回。
7. **静态 DNR `rule_resources` 在 CDP `loadUnpacked` 加载路径下不注册**（`getEnabledRulesets()` 返回空）。动态 `updateDynamicRules` 兜底。
8. **移动端 `nav` 是 `display:none`**。按钮必须挂到 `.drop-button` 旁边（float:right），挂 `nav ul` 里会不可见。
9. **`galleryinfo.files[].name` 是 `001.htm` 占位名**。扩展名一律从 URL 取。
10. **`downloads.download()` 对 data/blob URL 可能先完成再 resolve**。等待逻辑必须先 `downloads.search` 查状态。
11. **IntersectionObserver 在后台标签页不触发**。懒加载页数在用户切回标签页时恢复。
12. **侧栏打开后原标签失去 active 状态**。tab 定位按 URL 查询（host_permissions 使 url 字段可用），不能只靠 `active:true`。
13. **`cdp.mjs load-ext` 只认绝对路径**。传相对路径会得到 `{"code":-32600,"message":"File path cannot be resolved."}`。
14. **`cdp.mjs` 默认页面选择会挑到别人的 tab**。同一实例里还有其它扩展的页面时，用 `CDP_MATCH=hitomi.la` 指定。
15. **SW 被回收后 `eval-sw` 找不到上下文**。先 `cdp.mjs nav chrome-extension://<id>/worker.html` 把扩展页打开，
   再 `CDP_EXT=<id> cdp.mjs eval-sw ...`，或直接在这个扩展页里 `eval`（它有完整扩展 API）。
16. **同一 CDP 执行上下文复用变量**。两次 `eval` 都声明同名 `const` 会 `SyntaxError: Identifier 'x' has already been declared`，
    用 IIFE 包裹或换名。
17. **在线机翻在本机不可达**（实测 2026-10-24：Bing `ttranslatev3` 返回 200 空 body，Google `Failed to fetch`）。
    这是环境问题不是代码回归，页面会打 `dataset.heMt='off'`，`verify.mjs` 的标题译文断言自动 SKIP。

## 调试工具

```bash
node tools/cdp.mjs targets               # 列出页面
node tools/cdp.mjs nav <url>             # 导航
node tools/cdp.mjs eval "expr"           # 页面上下文执行
node tools/cdp.mjs sw                    # 列出扩展 Service Worker
node tools/cdp.mjs eval-sw "expr"        # 在扩展 SW 内执行（需 CDP_EXT=<扩展ID>）
node tools/cdp.mjs load-ext <绝对路径>    # 加载未打包扩展（绕开 --load-extension 限制）
node tools/e2e.mjs 390 844 <url>         # 单会话视口 + 导航 + 断言（E2E_EXPR）
```

启动调试实例：

```bash
msedge --remote-debugging-port=9333 \
  --user-data-dir='C:\path\profile' \
  --no-first-run --disable-gpu about:blank
# 然后用 tools/cdp.mjs load-ext 载入 dist/
```
