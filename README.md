# Hitomi 增强

Chrome / Edge (MV3) 扩展。为 hitomi.la 增加顶栏控制面板、列表过滤、翻译、在线阅读与批量下载。

> 当前源码版本 **v0.9.24（画廊预览测试版）**；已发布基线仍为 **v0.9.21**。

## 安装

1. 打开 `edge://extensions/`（Chrome 用 `chrome://extensions/`）
2. 打开左下角「**开发人员模式**」
3. 点「**加载解压缩的扩展**」，选择本项目的 `dist/` 目录
4. 打开 hitomi.la，顶栏右侧出现「设置」

开发人员模式是硬性前提：Chromium 不允许加载未签名目录，开关关闭时「加载解压缩的扩展」按钮根本不会出现。

`manifest.json` 里写了固定 `key`，扩展 ID 恒为 `bmgllbgdcpldpfiodneegaldgbfbaacb`，同一个目录换包即覆盖升级。
从 v0.6.4 及更早版本升级时，旧版本 ID 是按安装路径哈希算的，需要先卸掉旧的那条。

### 打包

```bash
npm run build

# crx：路径必须纯 ASCII，否则 --pack-extension-key 会静默失败
cp -r dist/. release/hitomi-enhancer-<ver>/
msedge --pack-extension=C:\\he-pack\\ext --pack-extension-key=C:\\he-pack\\key.pem --no-message-box

# zip：仓库自带零依赖打包器
node tools/make-zip.cjs release/hitomi-enhancer-<ver> release/hitomi-enhancer-<ver>.zip
```

## 功能

### 界面

三层 UI，职责分开：

| 层 | 载体 | 管什么 | 怎么打开 |
|---|---|---|---|
| 设置面板 | 页内侧栏 `aside#hitomi-enhancer-sidebar`（Shadow DOM） | 筛选、高亮三栏、增强、翻译、下载 | 顶栏「增强」按钮 |
| 工具栏面板 | 工具栏图标 popup（`popup.html`） | 总开关、常用快捷开关、索引桥接选项 | 点扩展图标 |
| 设置页 | `options.html` | 云同步（WebDAV / 百度网盘） | 工具栏面板 / 设置面板入口 |

窄屏（<1460px）下侧栏改为抽屉；手机上点扩展图标在底部弹层里显示工具栏面板。

在页内「增强 → 外观」选择浅色、夜间或定时模式。定时默认按设备本地时间 20:00–07:00 切换，支持跨午夜；开始和结束相同时保持浅色。设置会随配置备份和项目云同步保存。 夜间模式覆盖网页背景、作品信息、搜索与分页，不反色漫画图片，保留收藏/厌恶/屏蔽标签的区分。 顶栏保留站点原图和底色；标题命中使用线型提示，不再叠加彩色色块。 顶栏、详情画廊和列表卡片保留原站各自的圆角及边框；作者栏保留站点各作品类型的颜色区分，夜间使用对应的深色配色；标题译文使用独立纯色背景，配色沿用站点按钮。
云同步传输设置和词库数据，不更新扩展程序本身。手机需单独安装或更新同一版本，再刷新已打开的画廊。

手机端搜索区**并入顶栏第一行**，位置在 logo 与 ☰ 之间（logo 居左、☰ 居右，与站点原版一致）：
`[logo] [搜索输入框 · 吃满剩余宽度] [搜索] [☰]`。搜索按钮压到 30px 把宽度让给输入框，
输入框实测占顶栏 61%；☰ 保持站点原版画法与尺寸（38px），只改定位。

### 画廊详情弹窗

在「增强」开启「列表点画廊以弹窗打开」。点击列表封面或标题，在当前顶栏下方展示站点原生详情和相关画廊；左上角可在新标签页打开，相关画廊在新窗口打开。中键和修饰键沿用浏览器行为；若站点禁止嵌入，可通过左上角链接打开原页。弹窗内启动的下载由原页面负责，关闭弹窗不会中断。

### 过滤

- 类型过滤（6 类复选）、语言过滤（40 种，带搜索）、**页数区间过滤**
- **页数可按类型分别设置**：全局给一个默认区间，再按「同人志 / 漫画 / 画师CG / 游戏CG / 图集 / 动画」逐类覆盖。
  典型用法：同人志限制 `0—10`、画师CG 限制 `0—100`。留空（两项都是 0）表示沿用全局。
- 页数未知的作品不会被过滤，等页数回来再判；页数一到位立即按区间裁剪
- 标签三态：**喜好 / 厌恶 / 屏蔽**，屏蔽优先级最高（隐藏整张卡）
- 点侧栏「页面标签」里的 chip 会先问归到哪一栏（三栏语义差别大，不再默认进喜好）
- 已在任一栏里的标签不再出现在「＋」添加浮层中 —— 跨栏搬运用拖拽，避免手滑误改
- 「清空」一栏需二次确认（就地展开，不弹 `window.confirm`）
- 支持 `a & b` / `a | b` 表达式；可点网页标签拾取、可把标签直接拖进任一栏
- 本页全被过滤时可自动跳到下一页

### 翻译

- 网页 UI 文案：内置字典，不走网络
- **标签 / 画师 / 系列**：离线词库（[EhTagTranslation](https://github.com/EhTagTranslation/Database)）优先，
  未命中回落在线机翻并本地缓存；悬停显示原文
- **标题翻译**：自动模式为 bilibili Index-Translate → Bing → Google；
  译文显示在原标题下方，可在面板切换首选引擎
- 列表卡的译文是色带**之外的独立一行**：标题色带只承载原文（保持原生单行高度），
  译文排在作者行下方。这样长标题换行撑高色带时，也不会压到下面的封面。
- **漫画翻译**（图内文字，默认关闭）：把当前页上传到 vivo 图片翻译，服务端把中文画进图里整张回传。
  内容外发，需用户手动开启。源语言按作品页 language tag 自动决定，中文作品直接跳过。

### 翻页与无缝加载

- 非搜索页分页条插入跳页输入框
- **无缝加载**（默认开）：滚到底自动抓下一页并追加到列表末尾，不重排、不跳转、URL 不变。
  `seamlessPages` 是「一共加载到第几页」；到上限后列表末尾出现「加载下一页」按钮，点一次多加载一页。
- 搜索页同样支持无缝加载

### 在线阅读

- 接管画廊页「在线阅读」，用扩展自己的全屏浮层，不跳 `/reader/`
- 双模式：`scroll` 纵向懒加载（默认）/ `paged` 单页
- 四档适配：`page` 整页（默认）/ `width` 占满宽 / `height` 占满高 / `original` 原始尺寸
- 翻页：左右半屏点击 / `←` `→` / `PageUp` `PageDown` / 空格 / 滚轮
- 快捷键：`+ -` 缩放，`Esc` 关闭，`F` 全屏；预加载前后各 N 页

### 批量下载

- 接管画廊页原版「下载」按钮，点下载后按钮让位给进度条（复刻原站动效）
- 可打包成单个 `作品名.zip`（可按体积分卷 `作品名.part1.zip`…），也可逐张落盘
- 断点续传：重跑同一作品时跳过已成功页；失败页可重试
- AIMD 并发控制（从 4 张爬坡，遇 503 自动退避），任务历史保留在面板里

### 广告拦截

- 用 `declarativeNetRequest` 整域拦截第三方请求，不维护广告域名表
- 可选复用 EasyList / AdGuard 等公开订阅的域名规则
- 面板开关即时生效，无需刷新；站内资源不受影响

### 站点 → hitomi 索引桥接

DLsite / FANZA 作品页上的日文社团名、作者名旁多一个「→ hitomi」按钮，
点开列出它在 hitomi 上的索引页候选。默认不自动跳。

### 配置备份

导出/导入完整配置；云同步支持 WebDAV 与百度网盘。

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
| `src/page/probe.ts` | MAIN | 读 `galleryinfo`，调站点 `url_from_url_from_hash()` 生成图片 URL，postMessage 回传 |
| `src/content/index.tsx` | ISOLATED | 顶栏按钮、注入 Shadow DOM 侧栏、调度过滤/增强/翻译、接管下载按钮、注入 worker iframe、总开关 |
| `src/content/filter.ts` | ISOLATED | 类型 / 语言 / 页数过滤（含按类型区间）、三态标签上色与屏蔽、表达式、标签拾取、页数到位后重过滤 |
| `src/content/enhance.ts` | ISOLATED | 标签内联展开、页数徽章、预览、跳页输入框 |
| `src/content/translate.ts` | ISOLATED | UI 字典 + 标签/画师/标题译文注入 |
| `src/content/reader.ts` | ISOLATED | 在线阅读浮层：双模式、四档适配、预加载、缩放快捷键 |
| `src/content/seamless.ts` | ISOLATED | 无缝加载：nozomi 字节 Range 取页 + galleryblock 片段追加，页码条同步 |
| `src/content/ads.ts` | ISOLATED | 广告 DOM 清理 |
| `src/content/transimage.ts` | ISOLATED | 漫画翻译：换 `<img>.src`，并发爬坡、换图前 decode |
| `src/panel/App.tsx` | ISOLATED | Preact 面板（桌面侧栏与移动抽屉复用） |
| `src/worker/index.ts` | 扩展页(iframe) | 下载执行器：取图、ZIP 打包、落盘、并发控制、进度广播、续传 |
| `src/shared/zip.ts` | — | 手写 store 模式 ZIP |
| `src/shared/translate.ts` | 扩展页(iframe) | 机器翻译，缓存 + 熔断 |
| `src/shared/indextranslate.ts` | — | bilibili Index-Translate 批量翻译 |
| `src/shared/ehtag.ts` | — | EhTagTranslation 解析与查表 |
| `src/shared/ads.ts` | — | DNR 广告规则生成 + 订阅解析 |
| `src/shared/types.ts` | — | 设置契约、默认值、消息类型 |
| `src/shared/settings.ts` | — | `normalizeSettings` 深合并 + clamp + 迁移 |
| `src/shared/sync.ts` | — | 云同步纯逻辑：合并、墓碑、白名单 |
| `src/shared/providers/*.ts` | — | WebDAV / 百度 / OneDrive / Google Drive 后端 |
| `src/background/index.ts` | SW | DNR 规则、广告规则同步、总开关、页数查询、词库下载、云同步入口 |
| `src/options/index.tsx` | 扩展页 | 云同步授权页 |
| `public/rules.json` | DNR | 给 CDN 请求补 `Referer` |

侧栏是**页内 Shadow DOM**，不使用 `chrome.sidePanel`。工具栏图标**带 popup**，
所以 `chrome.action.onClicked` 不会触发 —— 总开关放在 popup 里。

下载执行器通过 content script 注入的隐藏 iframe 运行，拥有完整扩展 API 且不受 SW 回收影响。

## 调试

本仓库只保留构建与打包脚本（`tools/build-bundled-dict.mjs` / `tools/make-icons.mjs` / `tools/make-zip.cjs`）。

```bash
npm run build                            # 产出 dist/
node tools/make-zip.cjs <源目录> <输出>   # 零依赖 ZIP
```

调试时把 `dist/` 加载到 `edge://extensions/`，用浏览器自带 DevTools 直接看。

> **Edge 156 起 `--load-extension` 已失效**（带它启动后扩展列表为空，与 Chrome 137+ 同）。
> 命令行加载要同时补 `--enable-unsafe-extension-debugging`
> `--disable-features=DisableLoadExtensionCommandLineSwitch`。

**读扩展自己的 storage（`settings` / `sync:meta` / `ehtag:dict`）只能用扩展上下文**：
页面里的 `chrome.storage` 是 `undefined`，解压加载的扩展也没有 service_worker target。
可行做法是打开 `chrome-extension://<id>/worker.html`，在它的控制台里执行。

**页内状态**都挂在 `document.documentElement.dataset` 上：`heOff`（总开关关闭）/ `hePages`（每张卡的页数）
/ `heMt`（机翻可用性）/ `heDict`（词库命中数）/ `heDup`（检测到重复注入）/ `heRefilter`（重过滤时间戳）。
面板与注入物则在 `aside#hitomi-enhancer-sidebar` 的 Shadow DOM 里。
