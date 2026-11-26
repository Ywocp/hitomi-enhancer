# Hitomi 增强

Chrome / Edge (MV3) 扩展。为 hitomi.la 增加顶栏控制面板、列表过滤与批量下载。

> 当前版本 **v0.8.7**。接手开发或换对话继续时，先读 [`交接文档.md`](交接文档.md)。
> 历史版本演进见该文档第五节，逐版本实测数据见 [`测试报告-MV3实测.md`](测试报告-MV3实测.md)。

## 安装

> **升级前先卸掉旧版本**（v0.6.5 之前装的）。v0.6.4 及更早的 `dist/` 没有 `key` 字段，
> 扩展 ID 是「安装目录绝对路径的哈希」算出来的 —— 换个版本目录就会变成另一个 ID 的扩展，
> 于是新旧两份同时加载、页面上两个侧栏。从 v0.6.5 起 `manifest.json` 里写了固定 `key`，
> ID 恒为 `bmgllbgdcpldpfiodneegaldgbfbaacb`，同一个目录换包即覆盖升级。
> 已经在跑两个的：到 `edge://extensions/` 把旧的那条删掉（保留指向最新 release 目录的那条）。

1. 打开 `edge://extensions/`（Chrome 用 `chrome://extensions/`）
2. 打开左下角「**开发人员模式**」
3. 点「**加载解压缩的扩展**」，选择本项目的 `dist/` 目录
4. 打开 hitomi.la，顶栏右侧出现「设置」

> 开发人员模式是硬性前提：Chromium 不允许加载未签名目录。开关关闭时，「加载解压缩的扩展」按钮根本不会出现。

打包成 `.crx`（拷到模拟器 / 另一台机器测试用）：

```bash
npm run build
# 1) crx：先复制到 release 目录再打包，打完删掉 _metadata/
cp -r dist/. release/hitomi-enhancer-<ver>/ && rm -rf release/hitomi-enhancer-<ver>/_metadata
MSEDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
"$MSEDGE" --pack-extension="D:\\File\\WorkBuddy\\hitomi扩展\\release\\hitomi-enhancer-<ver>" \
  --pack-extension-key="D:\\File\\WorkBuddy\\hitomi扩展\\.keys\\hitomi-enhancer.pem" --no-message-box
# 产物是 release/hitomi-enhancer-<ver>.crx（同目录的 .pem 不用，私钥已在 .keys/）

# 2) zip：仓库自带的零依赖打包器（本机没有 zip CLI，也不许用 PowerShell 5.1）
node tools/make-zip.cjs release/hitomi-enhancer-<ver> release/hitomi-enhancer-<ver>.zip
```

两个要点：
- **打包前先关掉调试用的 Edge**。`--pack-extension` 在目标 crx 被别的进程持有时只报
  「无法替换 crx 文件。请检查该文件是否正在使用中」而**不生成任何文件**——很容易被误读成「打包成功但没输出」。
- `make-zip.cjs` 输出的是**平铺结构**（`manifest.json` 在根，没有外层目录）。Chrome 装 zip 要求这样；
  带一层 `hitomi-enhancer-0.7.1/` 目录会装不上。

Edge / Chrome 现在默认拒绝安装第三方商店外的 crx（会提示「无法从此网站添加到浏览器」），
测试机上需要把 `dist/` 直接「加载解压缩的扩展」，或者用企业策略 `ExtensionInstallForcelist` 白名单。
MuMu 等 Android 模拟器里的浏览器**不支持任何扩展**，crx 只能给桌面 Chromium 用。

## 功能

### 界面

**三层 UI（v0.7.0）**——三处入口职责分开，不再把什么都塞进页内侧栏：

| 层 | 载体 | 管什么 | 怎么打开 |
|---|---|---|---|
| 设置面板 | 页内侧栏 `aside#hitomi-enhancer-sidebar`（Shadow DOM） | 与当前页面相关的配置：筛选、高亮三栏、增强、翻译、下载 | 顶栏「增强」按钮 |
| 工具栏面板 | 工具栏图标 popup（`popup.html`） | 全局总开关、不常用功能快捷开关、索引桥接选项 | 点扩展图标 |
| 设置页 | `options.html` | 高级配置：云同步（WebDAV / 百度网盘）、授权、冲突处理 | 工具栏面板 / 设置面板里的入口 |

- **工具栏图标改成 popup 之后，点图标不再直接切总开关**。这是 Chromium 的硬规则：
  manifest 里一旦有 `action.default_popup`，`chrome.action.onClicked` **永远不会触发**。
  所以总开关搬进 popup 第一行（大字 + 即时状态文案），图标徽章继续显示灰色 `OFF`，
  title 也改成「点击打开面板」，避免「以为切换了其实只是开了个面板」的误解
- **总开关**：关闭后页内一切注入（侧栏、顶栏按钮、阅读器接管、翻译、下载按钮、广告拦截，
  共 12 类）全部撤掉；重新打开会整套装回去。设置面板标题右侧也有同一个开关（状态同步）
- **显示功能说明（v0.7.4，`ui.showHints` 默认开）**：设置面板、工具栏面板、设置页三处**共用同一个开关**，
  关掉后每项功能下面的解释文字（`.hint-desc`）全部隐藏，只留控件本身。**只藏静态说明** ——
  错误提示、空状态、进度、同步失败这类动态文案不带 `.hint-desc`，照常显示。
  为什么这么切：说明文字占的纵向空间比开关本身还多，熟手看几十遍之后只想看控件；
  但把「同步失败」一起藏掉就是事故
- **「恢复默认设置」是两段式的（v0.7.5）**：它是全项目唯一一个**会不可撤销地删数据**的按钮 ——
  三栏里累积的高亮 / 喜欢 / 屏蔽标签清单就存在 `settings.highlight` 里，误点一次全丢。
  现在点第一下只展开红框说明（点名「高亮 / 屏蔽的标签清单会被清空」）加「确认恢复 / 取消」，
  再点确认才真的写回默认值。没用 `window.confirm()`：面板在页面 Shadow DOM 里，
  它会阻塞整个标签页，弹窗样式也和面板两套
- **页内常驻侧栏**（视口 ≥1460 时自动展开，主内容让位不遮挡）；窄屏降级为抽屉
- 顶栏吸顶悬浮（阅读页自动关闭，避免挤压画面）
- **顶栏响应式收拢**：站点只在自己 768px 以下收拢，769–1060 是死区（导航与搜索区互相挤压、
  页面还出横向滚动条）。扩展补一个 **960px 断点**（`html.he-compact-nav`）：
  导航折进汉堡、`.drop-button` 露出、搜索区换到色块外的第二行并整宽铺开。
  **深蓝色块只画第一行**——原站的 `.navbar` 写死 `height:40px`，搜索区 `.header-table`
  靠 `float:right` 溢出到色块外面，所以扩展只给 `.header-table` 加
  `float:none;clear:both`，绝不把 `.navbar` 改成 flex（那会把色块撑成两行、压住搜索框）
- **站内导航并入面板（v0.7.0 起，`ui.navMerge` 默认开）**：收拢态下把站点顶栏的
  Languages / Tags / Artists / Series / Characters 这些链接搬进设置面板顶部（`.sitenav`），
  顶栏的 `nav` 隐掉（`html.he-nav-merged`），窄屏只剩 logo + ☰ + 搜索框。
  面板里存的是 `{label, href}` 数据而不是搬真实 DOM 节点：面板是 Shadow DOM 里的 Preact 树，
  搬节点会让站点自己的事件绑定与 `:hover` 规则一起失效，而且每次 render 都会重挂子节点。
  关掉这个开关就退回「汉堡 + 下拉」的老行为（工具栏面板里可切）
- **☰ 就是面板入口（v0.7.1）**：收拢态不再插「增强」文字按钮，改成接管站点原版的三条横杠
  （`.drop-button`，38×28）。用**捕获阶段** `click` + `stopPropagation` 掐掉站点「展开空 nav」
  的原生行为，只留 `togglePanel()`；宽屏或关总开关时用 `releaseDropButton()` 还回去。
  抽屉的外部点击关闭要显式排除 ☰，否则「先开再关」表现为点了没反应
- **搜索框补背景（v0.7.0）**：站点 `search.css` 里 `#query-input` **完全没有** `background` /
  `color` / `border` 声明，只有 padding/width/height。桌面下它继承深色底看不出问题，
  收拢态第二行 + 移动端 WebView 里就成了「白字浮在深蓝图块上」，看起来像没有背景。
  扩展补白底 + 深色字 + 1px 边框 + 圆角（`:focus` 换边框色），不改站点的尺寸规则
- **手机列表卡改纵向流式（v0.7.6）**：站点在 ≤768px 把封面绝对定位在卡片顶部 60px，
  再用 `.dj-content{padding-top:240px}` 给它让位 —— 这套几何按「标题一行」硬算
  （60px = h1 一行 32px + 作者行 25px）。扩展让标题换行 + 追加译文行后 h1 涨到 79~143px，
  封面照旧停在 60px，于是封面压住标题与作者行。现在手机断点下卡片是
  `display:flex;flex-direction:column`，用 `order` 排成「标题 → 作者行 → 封面 → 信息表」，
  卡片高度由内容决定，1~3 行标题都不重叠
- **搜索框与搜索按钮回到同一行（v0.7.6）**：`.header-table` 在收拢态改成
  `display:flex;align-items:center`，`.search-input` 吃 `flex:1`、按钮保持自身宽度。
  v0.7.5 写的是 `.search-input{display:block;width:100%}`，block 占满一行后按钮被挤到第二行
  —— 而站点原版这两个元素是同一行的两个 table-cell
- **画廊宽度自适应**：站点把 `.navbar` / `.container` 写死 `max-width:1060px`，
  且 `@media (min-width:768px){.container{width:1060px}}` 把宽度锁死，宽屏两侧永远留白。
  视口 ≥960 时挂 `html.he-fluid` 放开上限（`max-width:none;width:auto`），
  有侧栏时 `body.he-sidebar-on` 的 `padding-right` 天然让出 360px；<960 时同步解掉容器锁，
  实测 500/700/768/820/900/921/960/1000px 全部无横向滚动条
- **标签折叠**改内联按钮，不再跳转标签页。两种模式：设置里「展开被省略的标签」关闭时，
  容器末尾出「展开 +N / 收起 −」按钮；开启时直接把隐藏项摊开、不再生成按钮。
  **只有真被站点藏起来的标签才会出标记** —— 站点偶尔会给个 `...` 却没实际隐藏内容，
  旧代码只看省略号就建按钮，于是「标签不到 10 个也出现展开」
- 列表标题自动换行，长标题不再被截断
- **三栏按类别分组（v0.6.7）**：喜好/厌恶/屏蔽三栏里的 chip 与「页面标签栏」用同一套分组
  （标签 / 画师 / 系列 / 角色 / 类型 / 语言 / 社团 / 圈子），**默认只铺「标签」组**，其余收在
  「展开全部 N 个（含画师/角色等）」后面。分不清类别的 slug 一律归「标签」——
  宁可多显示，不能把用户存过的标签藏起来
- **列表页补「角色」行（v0.6.7）**：站点自己在列表页**不渲染角色**（实测 `galleryblock/<id>.html`
  只有 Series / Type / Language / Tags 四行），但同一份 `galleries/<id>.js` 里就有 `characters`。
  扩展复用了页数那一次请求把角色带回来，往 `.dj-desc` 末尾插一行，插完补跑上色与翻译
- **详情页角色/画师/社团/系列也翻译与高亮（v0.6.7）**：以前 `TAG_SELECTOR` 写死 `/tag/`，
  `/character/…` 一条都进不来 —— 详情页「角色」行一直显示英文就是这个原因
- **浏览器原生右键菜单（v0.6.8）**：网页任意位置右键都能看到本扩展的两项
  （命中 `documentUrlPatterns: ['*://*.hitomi.la/*']` 才出现）：
  - 「打开这个标签的画廊列表」—— 右键点在标签链接上用那个标签；点在空白处用当前页的代表标签
    （详情页优先系列，没有则取第一个标签；列表页取首卡的首个标签）
  - 「Hitomi 增强：云同步设置」—— 直接开设置页
  菜单项前面显示的是扩展图标（`manifest.icons`），所以 **v0.6.8 补了整套 16/32/48/128 图标**
  ——没有 icons 时右键菜单里只会显示通用拼图块
- **chip 右键 / 长按不受开关限制（v0.6.8）**：面板里的 chip 右键（桌面）或长按 500ms（手机）
  一律打开该标签的画廊列表，不再要求先打开 `chipOpen`。左键才是有歧义的那个动作，
  右键在任何情况下都只可能是「打开」，没有理由关掉它
- **列表页「点画廊」在新标签页打开（v0.6.4）**：面板「增强」页一个开关，封面与标题都生效。
  标题那个 `<a>` 自己**不带 class**（`lillie` 挂在父级 `h1` 上），所以旧 `previewNewTab` 的选择器
  `.gallery-content a.lillie` 从来没命中过标题；新选择器是精确的两处
  `.gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a`，
  不能用 `a[href$=".html"]`（卡片里的 `/tag/…-all.html` / `/type/…-all.html` 也符合）
- **图片加载失败自动重试（v0.6.5）**：hitomi 的图床是 CDN 池，单次请求偶发落到坏节点就破图，
  以前只写「点击重试」要人手动点。现在每页最多自动重试 2 次（间隔 1.2s / 2.4s，URL 追加
  `he_retry=N` 绕开这次失败的那一份缓存），占位文字会倒计时；两次都失败才回到「点击重试」。
  手动点重试会把计数清零，等于再给一次完整机会
- **阅读入口抢跑拦截（v0.6.4）**：站点 85ms 就把「在线阅读」按钮塞进 DOM，而主脚本是 `document_end`
  注入、还要先 `await loadSettings()`（实测约 200ms）—— 这段窗口里点按钮就是一次原生 `/reader/` 跳转，
  用户看到的是「有时会加载到原生阅读」。现在多注入一条 `guard.js`（`document_start`）先无条件拦下
  并记住目标，主脚本就绪后接管那次点击；主脚本自己也是「先拦再问」：拿不到画廊数据就等 1.5s，
  仍然没有才 `location.href` 退回原生，**绝不静默吞掉点击**
- **页数徽章不再一张张往外冒（v0.6.4）**：旧实现 `rootMargin` 只有 400px 且逐张懒加载，
  实测「不滚动时 25 张卡只有 4 张有徽章」。现在 `rootMargin` 放到 1200px，并且首屏整页一次性入队
  （详情页跳过 —— 那里的 `.gallery-content` 是「相关作品」，会把阅读器预热挤下去），
  SW 侧并发 3→6、内容侧每批 20→30。首张徽章耗时写进 `dataset.hePagesMs`
- **封面渲染一律交回站点**：原站用 `.dj-img1` + `.dj-img2` 两个绝对定位元素叠出「书页错位」效果，
  扩展早期给它加过 `display:flex` 做垂直居中，结果重新布局了绝对定位子元素、封面被顶起并跨卡片溢出。
  现在扩展不写任何改布局的 `.dj-img*` 规则，**只做几何加固**（v0.6.3）：钉死「卡片是定位祖先、
  `.dj-img-cont` 是 300×220 绝对定位盒、三个封面层是绝对定位」这三件事，不锁 left/right/top、
  也不加 `overflow:hidden`（站点有悬停滑出效果）。目的是外部样式把这套定位链打掉时，封面不会
  按原始尺寸铺开压住标题与信息表。跑起来之后可以用 `document.documentElement.dataset.heLayoutWarn`
  看自检结果（有异常才有值）

### 广告拦截
- 用 `declarativeNetRequest` **整域拦截** hitomi.la 页面上的一切第三方请求：条件是
  `initiatorDomains: ['hitomi.la']` + `excludedRequestDomains: ['hitomi.la','gold-usergeneratedcontent.net']`
  + `domainType: 'thirdParty'`，不维护广告域名表（投放域名每天换壳，黑名单必然漏）
- 另有 3 条路径兜底规则（`/lv/esnk/`、`adManager.js`、`ad-provider.js`，priority 200），
  防跨站复用同一投放代码时漏拦
- 只拦 `script / sub_frame / image / media / ping / xmlhttprequest / other / object / websocket / csp_report`，
  **不拦** `stylesheet` / `font` / `main_frame`，避免误伤字体与跳转
- DOM 层再清一遍已插入的占位节点（`__clb` 系 iframe、`ins.eas6a…`、`data-clocid/clipid/admpid` 标记、
  1px 跟踪像素、随机 class 弹窗容器），清理后空壳祖先最多上溯 3 层、只删无内容层
- 站内资源（hitomi.la 与图片 CDN）完全不受影响；面板开关即时生效（`chrome.storage` 变更 → SW 重算动态规则），
  无需刷新；关闭时只保留 id=1 的 Referer 兜底规则
- **叠加公用订阅清单**（和 uBlock / AdBlock / AdGuard 用同一批公开订阅）：
  - 默认订阅 EasyList、AdGuard Base（`filters.adtidy.org/.../filters/2.txt`）、Peter Lowe 域名表
  - 只取其中的**域名型规则**（`||host^`、`||host^$opts`、裸域名、`0.0.0.0 host`），
    元素隐藏（`##`）、例外（`@@`）、正则规则全部丢弃 —— DNR 的 block 规则按域名/路径拦，解析不了 CSS 选择器
  - 解析结果去重后落 `chrome.storage.local['adblock:subs']`（24 小时 TTL），
    按每 300 个域名一条规则切成 `requestDomains` 规则（id 200 起，priority 150），上限 40 条 / 12000 个域名
  - 面板「更新订阅」可强制重拉；全部源都失败时沿用旧缓存，不会把已有防护清空
  - 订阅里的站内域（hitomi.la / gold-usergeneratedcontent.net 及其子域）会被自动丢弃，避免自伤

### 翻译
- 网页 UI 文案：内置字典，不走网络
- **标签 / 画师 / 系列：离线词库优先**（[EhTagTranslation](https://github.com/EhTagTranslation/Database)
  约 3.9 万条已汉化词条，存 `chrome.storage.local['ehtag:dict']`），
  未命中的标签回落 Bing / Google 在线机翻并本地缓存；鼠标悬停显示原文
  - **首装零条 → 自动拉取**：全新安装时词库是空的，SW 启动（含 `onInstalled`）就会检查并自动下载，
    用户不用先点按钮；实测新 profile 打开后直接 `dict-status` 即可见 `count: 39089`
  - **定期自动更新**：优先用 `chrome.alarms` 建 `ehtag-refresh`（`periodInMinutes: 1440`）每天刷一次；
    manifest 未申请 `alarms` 权限时静默退回「SW 启动时惰性检查是否超过 24h TTL」，功能不受影响
  - 拉取失败**不覆盖旧缓存**（不会把已有词库清空），失败时间戳记在 `ehtag:dict:error`，
    1 小时内不重试，避免离线时每次 SW 唤醒都去打 GitHub
  - 面板「更新词库」按钮仍可手动强制刷新（`dict-update` 消息签名未变）
- 标题译文：插入标题元素内部，跟随原标题字色与内边距，字号 0.72em（仅在线机翻，词库不参与）
- 在线机翻连续 3 条整体失败会熔断 10 分钟，避免网络不通时每次翻页都空跑几十个请求
- **翻译服务优先级：Index-Translate → Bing → Google**（v0.8.4 起）。Index 是 bilibili 官方开放的
  OpenAI 兼容端点（`https://index-translate.bilibili.com/v1`，**免 Key**），不用像 Bing 那样先抓
  `/translator` 页面拿 token、也不会像 Google 那样被人机验证拦。
  模型默认 `Index-Translate-35B-A3B`，另有 2B（快）/ 9B（平衡）。
  **它支持一次请求翻一整批**（返回 JSON 数组），所以列表页 15 个标题只发一次请求；
  模型偶尔会擅自改数组结构，这时自动退化成逐条并发，不会连累全部标题。
  面板「翻译 → 翻译服务」可切 `自动 / Index / Bing / Google` 四档。

### 漫画翻译（图内文字，v0.8.2）
只在我们自己的阅读浮层里生效：把当前页漫画图上传到 vivo 的图片翻译接口，
服务端**把中文画进图里**再整张回传，扩展只做一件事 —— 把 `<img>` 的 `src` 换掉。
不做本地叠字排版（那条路已经废弃，原因见 `开发文档-vivo图片翻译与译文渲染-v0.8.0.md` §2）。

- **默认关闭**。它会把图片上传到 `vivotrans.vivo.com`，属于内容外发，必须用户自己开
  （面板「翻译 → 漫画翻译」或工具栏面板的「漫画翻译」开关；`translate.image`）
- **源语言不给用户设**（v0.8.2 已删掉 `translate.imageFrom`）：一律读作品页 `galleryinfo.language` 自动决定 `from` ——
  **中文作品直接跳过不上传**（顶栏写「漫画 跳过」）、无语言 tag 的作品交给服务端识别（`auto`）、
  vivo 不认的语种也跳过。映射表只有一处：`src/shared/langmap.ts`。
  让用户再选一次只会选错，而传错语种时**服务端不报错，而是把原文原样返回**（整页等于没翻）
- 上传前先缩到长边 ≤ `translate.imageMaxEdge`（默认 1568，512–4096）并**统一重编码成 JPEG**：
  hitomi 下发的是 WEBP/AVIF，直接把原字节送上去会拿到 `code=10000`（参数错误，不带原因）
- 预取 `translate.imagePrefetch`（默认 6，0–20）：当前页前后各 N 页提前提交；
  真正打网络的并发上限在 worker 侧 `MAX_CONCURRENT = 4`，content 侧只负责**提交多少页**
- 「翻译中」角标在请求前挂、换图后摘；换 `src` **之前先在游离 `Image` 上 decode**，
  否则浏览器会先清旧位图 —— 实测 11 张连换会连闪 11 次，这就是「翻译初期卡顿」的视觉来源
- 三项设置都进云同步（`SYNC_SETTING_PATHS`），译文缓存不进（运行时产物）
- worker 侧按 URL+语言缓存（96 MB / 160 条上限），连续 3 次失败熔断 10 分钟

### 过滤
- 类型过滤（6 类复选）+ 语言过滤（40 种，带搜索）+ **页数区间过滤**（下限 / 上限，0 表示不限）
  - **页数过滤现在真的生效**：页数徽章是 `enhance.ts` 在异步 `fetch-pages` 回来后才写进
    `card.dataset.hePages` 的，而首轮 `applyFilter()` 跑在 `applyEnhance()` **之前** ——
    那时所有卡片页数都是 0，`keepCard()` 里 `if (pages > 0)` 整段跳过，于是区间过滤永远不生效。
    修法是 `filter.ts` 导出节流 250ms 的 `scheduleRefilter()`，`enhance.ts` 的 `setBadge()` 每写一张就调它，
    页数一到位立即按区间重裁（写 `dataset.heRefilter` 便于观测）。两个模块无循环依赖（filter 不 import enhance）
  - 页数未知的作品不会被过滤，等页数回来再判
- **页数徽章统一为 `(N)` 且放在标题之前**：列表页与详情页都是 `(98) 原标题`，样式一致（
  `.he-pages` 与 `.he-detail-pages` 共用一条规则：inline、opacity .72、等宽数字、margin-right 6px）；
  列表页以前是标题后面的 `98P` 蓝色胶囊，与详情页的 `(98)` 前缀不一致
- 语言名全部中文化（`English` 保留原名），chip 悬停显示站点 lang 键（`chinese` / `french`…），
  搜索同时匹配中文名与 lang 键，输入 `fren`、`法`、`chinese` 都能命中
- 数字输入框（并发数 / 分卷体积 / 历史条数 / 页数范围）为**草稿式**：输入过程不写设置，
  失焦或回车才提交并 clamp；支持全角数字、粘贴、`Esc` 取消，不再出现「想输 300 变成 512」
- 同时接受全 slug（`female:apron`）和裸名（`apron`），支持 `a & b | c` 表达式
- 标签三态：喜好（墨绿高亮）/ 厌恶（暗红高亮）/ 屏蔽（灰底划线 + **隐藏作品**）。
  上色作用域**按标签容器划**（`.relatedtags / .artist-list / .series-list / #related-content`），
  不按 `.gallery-content` —— 详情页的标签是 `TABLE.dj-desc > TD.relatedtags`，在 `.dj-content` 之下，
  早期圈了 `.gallery-content` 前缀就把详情页整片标签排除在外了，
  优先级 **屏蔽 > 厌恶 > 喜好**，同一标签被多栏命中时只呈现最高优先级那个
- 屏蔽**不受「启用筛选」开关影响**（关掉类型/语言/页数筛选时屏蔽依然生效）
- 本页全部被过滤时自动跳下一页（带防循环保护）
- 翻页、排序、筛选后自动重新应用（MutationObserver）
- **搜索页也支持无缝加载**（v0.8.6）。搜索页跟普通列表页是两套机制：站点把全部结果 id
  放在 `window.results`，靠 `location.hash`（`#2`、`#3`）切 25 个渲染，**根本不发 nozomi**。
  所以 `parseListState()` 对 `/search` 一律返回 null。接法是：`probe.js`（MAIN world）
  把 `window.results` 转发给 content，我们按 25 一批追加 `galleryblock/<id>.html`，
  和普通列表页共用 flip / 翻译 / 图片加载那套逻辑。

### 站点 → hitomi 索引桥接（v0.7.7）
DLsite / FANZA 作品页上的日文社团名、作者名旁边会多一个「→ hitomi」小按钮，点开列出它在
hitomi 上的索引页候选（社团 / 画师 / 系列 / 角色）。默认**不自动跳**——跳错到别人的作品上，
比多一次点击糟得多。

- **四级串联**（`src/shared/resolve.ts`，纯逻辑，可 node 直测）
  1. **L1 离线词库精确反查**：把 `ehtag:dict` 的「英文键 → 中文名」反过来建成
     「日文名 → slug」表（只建一次，2.7 MB 词库约 40 ms）。命中即用，`level:'dict'`。
  2. **L2 假名转写前缀**：名字里只保留假名做罗马字转写（汉字直接丢弃），
     「めめめ大牧場」→`mememe`。够当前缀就够用，不追求全串转写。
  3. **L3 tagindex 前缀补全**：`https://tagindex.hitomi.la/<area>/<c1>/<c2>/…json`，
     每段一个字符、最多 5 段。tagindex 带 `Access-Control-Allow-Origin: *`（实测）——
     这是它能在 dlsite 页面上直接跨域 fetch 的前提；改走 SW 代理反而多一跳。
  4. **L4 miss**：全不命中就明确说「未收录」，并把转写前缀给成 hitomi 搜索页链接，让人工兜底。
     不硬猜一个 slug。
- **候选排序**：按名字与转写串的**公共前缀长度**降序，再按作品数、命名空间权重。上限 5 条。
- **归一化必须精确到区间**：保留 `\u3041-\u3096`（平假名）/ `\u30a1-\u30fa`（片假名字母）/
  `\u30fc`（长音符）/ `\u30fe` / 半角片假名 / 汉字 / 字母数字。**不能用整段 `\u3040-\u30ff`**——
  那会连带收进中黑点「・」(U+30FB)，站点名里的装饰点就剥不掉，反查直接 miss（踩过）。
- **站点解析**（`src/content/bridge.ts`，独立入口 `bridge.js`，不塞进 168 KB 的 `content.js`）
  - **DLsite 认两代 DOM**：v2024 之后详情区是 Vue 的 `<dt class="c-productInfo__key">` +
    `<dd class="c-productInfo__value">`，社团是 `a.c-productInfo__makerName`；更早的模板是
    `<th>作者</th><td>…`。实测同一批作品两代混着出现，所以不能只认一种。
     作者类标签：作者 / イラスト / シナリオ / 漫画 / 原作 / 著者 / 作画。
  - **FANZA** 读 `dl.informationList` 的 `dt/dd` 对；作者→artist，
    サークル / ブランド / レーベル / メーカー→group；`/age_check/` 跳板页不解析；
    标题里「(作者)」段作兜底。
  - **`/=en-US`、`Accept-Language: en`、`?locale=en_US` 全都返回日文正文**（实测），拿不到罗马字别名，
    所以社团名只能靠 `maker_id` 当稳定键——这正是本功能存在的理由。
- **注入范围**：popup 里三档。「仅作品页」（默认）——社团名只在作品页有，准确率最高；
  「作品页 + 列表」时长列表页只挂**社团名**（`dd.maker_name`，同页按名字去重），
  不在列表页做作品名解析：列表页没有作者字段，拿标题撞索引等于用作品名猜社团。
- **缓存**：解析结果存 `chrome.storage.local['bridge:cache']`，键 `<site>:<maker_id|名字>`，
  TTL 30 天、上限 200 条。它只是个加速表，坏了不影响解析。
- **观测点**：`document.documentElement.dataset.heBridge` ∈ `off` / `fields:N` /
  `dict` / `tagindex` / `translit` / `miss` / `error`。
- **权限**：`host_permissions` 多了 `tagindex.hitomi.la` 与两个站点；
  `content_scripts` 只在 `www.dlsite.com` / `www.dmm.co.jp` 注入 `bridge.js`，`all_frames:false`。

### 翻页与无缝加载
- 非搜索页分页条插入跳页输入框
- **无缝加载**（默认开，取代旧的「滚轮快滑翻页」）：滚到距底部 900px 时自动抓下一页并**追加**到列表末尾，
  不重排整页、不跳转、URL 不变。**`enhance.seamlessPages`（1–50，默认 10）是「一共加载到第几页」** ——
  设 10 = 第 1 页 + 自动追加 9 页 = 看到 10 页（250 张卡），设 2 = 只追加 1 页。
  到上限就停手，并在列表末尾放一个「加载下一页（第 N 页）」按钮，点一次多加载一页、上限自增，
  不受设置限制；到达末页时按钮变灰显示「已经是最后一页」。
  各种停手原因写 `dataset.heSeamless`（`end` / `cap` / `dup` / `error` / `page:N`）便于排查
  - 取页机制照抄站点 `galleryblock.js`：对 `<tag>-<language>.nozomi` 发
    `Range: bytes=(page-1)*25*4 - page*25*4-1`，响应是 25 个大端 int32（每 4 字节一个 galleryid），
    再逐个取 `//<domain>/galleryblock/<id>.html` 片段。只 append，不像站点那样整块替换 `.gallery-content`
  - 实测有 nozomi 的：`index-*`、`tag/*`、`series/*`、`artist/*`、`character/*`、
    `popular/<today|week|month|year>-<lang>`、`date/<YYYY-MM-DD>-all`（后者 CDN 当前一律 404，站点自己也拿不到）。
    `type/*` 与 `date/popular/*` 是 404 —— 这些页面不启用无缝加载，退回普通分页
  - `parseListState()` 逐行对齐站点 `fetch_nozomi()`：filepath 按 `-` 切后，把前面各段并进第 2 段直到只剩两段；
    若首段含 `/`，**只有「第 2 段 === popular」这一种形态**会被摘掉记进 `popular`，剩下两段才是 area 与 tag。
    地址形态是 `/area/popular?/tag-language.nozomi`。搜索页与详情页返回 `null` 直接跳过
  - **Range 416 当作「数据到头」**：列表作品数不足一页时，越界的那次 Range 请求返回 416，
    按 `end` 处理而不是 `error`（画师页常常只有个位数作品）
  - **底部页码条跟着实际页码走**：站点只在加载时画一次页码条，追加卡片后仍高亮第 1 页。
    扩展用 `syncPager(cur, last)` 复刻 `paging.js:insert_paging()` 的算法重绘**底部**那条
    （顶部不动、容器不清空所以跳页输入框还在），当前页是唯一没有 `<a>` 的 `<li>`。
    关闭无缝加载 / 关总开关 / 离开列表页时用 `restorePager()` 还原成首次同步前的快照。
    `dataset.heSeamlessPager` 记当前高亮页码
  - **追加的卡片要自己翻 `lazyload`**：`galleryblock/<id>.html` 片段里的图只有 `data-src` / `data-srcset`，
    站点渲染后会调 `flip_lazy_images()` 搬成 `src` / `srcset`；扩展照做一遍（`flipLazyImages()`），
    否则新追加的卡片预览图全是空白。翻了几处写 `dataset.heSeamlessImg` 便于验证
  - 该片段 URL 直接 `curl` 是 404，必须带 `Referer: https://hitomi.la/` 才返回 200 —— CDN 防盗链；
    浏览器内 `fetch` 天然带 Referer，所以线上看不出来

### 标签管理（v0.5.1 重做）
- 面板「高亮」页从上到下四栏：**页面标签**（当前页还没归类的标签，带出现次数）→ **喜好标签** → **厌恶标签** → **屏蔽标签**
- 页面标签栏**只列未归类的**：进了任一栏的标签就从上面消失（拖回页面标签栏即移除，又会重新出现）
- 页面标签栏**按类别分组**：标签 / 画师 / 系列 / 角色 / 类型 / 语言 / 社团 / 圈子，每组一个小标题。
  默认**只铺「标签」这一类**（标题栏写「展开全部 N 个（含画师/系列等）」），点开才放开其余类别 ——
  一张卡片上的画师/系列名又长又重复，全铺出来会把真要挑的标签淹掉
- 三栏默认空白；每栏三个动作：**拾取**（点网页上的标签直接收进来，不跳转）/ **＋**（从页面标签栏挑）/ **清空**
- 页面标签 chip 点一下即加入喜好；`＋` 浮层里带搜索框，已在本栏的呈选中态，点一下加/删
- **桌面端可直接把网页上的标签拖进任一栏**：站点的标签就是普通 `<a href="…-all.html">`，浏览器原生就能拖，
  `dataTransfer` 里自带 `text/uri-list`；面板按站点 URL 结构解析出 slug（content 侧不接管 `dragstart`，只给 CSS 提示）
- 栏内 chip 之间可拖动换栏，拖回「页面标签」栏等于移除（仅桌面；触屏用「拾取」或「＋」）
- 点已保存的 chip 即移除；chip 显示**译名**（离线词库），`title` 悬停显示原始 slug
- **三栏 chip 的译名不看「本页有没有这个标签」**（v0.6.3）：三栏存的是历史累积的 slug，本页大多没出现，
  早前从 `pageTags` 里找必然 miss、chip 就停在英文 slug。现在面板通过 `labelTag` 回调让 content 侧
  直接查词库（`tagLabelOf`），本页没有的标签、以及 `full color` / `3d` 这类裸名标签都能出中文
- **作品标题也能进三栏**（v0.6.11）：开启「拾取」后，列表页每张卡的 `h1.lillie > a` 与
  详情页的大标题都会被点亮成可拾取，点一下写进目标栏且**不跳转**（标题锚点就是作品链接，
  不拦住会直接离开列表页）
- **标题可以直接拖进任一栏**（v0.6.11）：标签能原生拖是因为 href 里有 slug，而作品 href 是
  `/doujinshi/x-123.html`，编号不可逆 —— 所以 content 侧在 `dragstart` 时把 `title:<文本>` 写进
  `application/x-he-title` 与 `text/plain`，面板优先读它，读不到才回落到 URL 正则
- 标题条目在面板里**单独成组「作品标题」**，且 chip 没有可点的地址（标题没有对应的画廊列表页，
  右键菜单也不弹）。存的是 `title:` 前缀 + 压过空白的标题文本：前缀把两条语义隔开 ——
  带前缀只参与标题**子串匹配**，不带只参与标签的 `exprMatch`；用户手输的裸关键字仍参与标题匹配，老配置不失效
- 「拾取」按钮文案固定为「拾取」（开启后靠**按钮反白**表示状态，不改文字）；面板底部丢弃了原先的「点网页标签…」文案
- 一个标签只会属于一栏：加入新栏时会先从其他两栏摘掉（`setTagIn`）
- 存的是裸标签名（如 `yuri`），与筛选表达式通用，可混用 `a & b | c`
- 老配置的 `filter.blacklist` 在升级后首次加载时**一次性**并入 `highlight.blocked` 并清空（`highlightBlockedMigrated`）
- 页面标签栏数据来自 `collectPageTags()`，**与上色共用同一份作用域常量 `TAG_SCOPE`**
  （`.relatedtags / .artist-list / .series-list / #related-content / .gallery-info ul.tags / .gallery-info ul.comma-list`）——
  两边分家过一次，结果是「页面上色了、面板里没有」。详情页主信息表的 `ul` class 是 `tags` / `comma-list`
  而不是 `relatedtags`，且不在 `#related-content` 里，所以必须单列；用 `ul.tags` / `ul.comma-list` 限定
  天然排掉同表的 `#type`（类型）与 `#language`（语言）两行导航链接
- `series/*` 的 namespace 归一到 `parody` 再查词库；chip 文案**先查离线词库、再查自动翻译表**（`tagLabelOf`），
  顺序与页面上完全一致，两边都未命中原样显示 slug。自动翻译表是异步读出来的，所以 `runAll()` 在
  `applyTranslations()` 完成后会重算一次 `pageTags` 的 `label` 并重绘面板，否则 chip 会停在原始 slug 上

### 在线阅读
- 接管画廊页「在线阅读」，用扩展自己的图片 URL 起全屏浮层，不跳 `/reader/`
- **点封面大图也直接进浮层**（原站 `.cover > a` 是**没有 href** 的裸 `<a>`，按 href 匹配抓不到，需按选择器白名单接管）；
  点缩略图则从对应页开始，点封面 / 标题 / 按钮一律从第 1 页开始
- **双模式**：`paged` 单页 / `scroll` 纵向懒加载长图流（IntersectionObserver 按预加载距离取图）
  —— **默认 `scroll`**（点画廊即滑动阅读），老配置里存的 `paged` 会在升级后首次加载时一次性迁移为 `scroll`，
  之后用户自己改回分页不再被覆盖
- **四档适配**：`page` 整页（宽高同时受限，一屏看完整一页，**默认**）/ `width` 占满视口宽 /
  `height` 占满视口高 / `original` 原始尺寸可拖拽平移
  —— 「整页」用容器实测高度（`--he-page-h`）而非 `100vh`，因为浮层顶部有工具条，
  `100vh` 会让单页超出一屏；窗口缩放时重算。老配置里的 `width` 会一次性迁移为 `page`
- 翻页：左右半屏点击 / `←` `→` / `PageUp` `PageDown` / 空格 / 滚轮（长页滚到底才翻，避免看不到下半截）
  / `Home` `End` 跳首尾；首尾有 toast 提示，不静默
- **缩放** `+` `-`（0.5–4 倍，会话内记忆）、`F` 全屏、`Esc` 关闭
- **预加载**当前页前后 N 页（可配 1–50，默认 10），翻页基本无白屏
- **详情页就开始预热**：收到 gallery 数据后（`document_end` 第一轮）在 `requestIdleCallback` 里
  用 `new Image()` 预取前 `min(12, preload+3)` 页，塞进浏览器缓存 —— 用户点封面时首屏直接命中缓存，
  不用等网络。按「标题+页数+首末 URL」指纹去重，同一作品只预热一次，上限 12 张 FIFO 淘汰
- **千页不卡**（针对 1000+ 页作品）：
  - `syncScrollIndex()` 用二分查找定位当前页（`offsetTop` 随 `data-index` 单调递增），
    不再每帧线性扫上千个节点读 `offsetTop`（那是每帧上千次强制重排，原卡顿主因）
  - `fit=page` 下给 `.he-reader-page` 加 `content-visibility:auto` +
    `contain-intrinsic-size:auto var(--he-page-h)`，屏幕外页面跳过渲染；
    `width` 档高度随图片比例变化、估算会抖，故不启用
  - 已加载的 `<img>` 上限 `MAX_LIVE_IMGS = 120`，超出后淘汰「离当前页最远且距离 > max(4, preload×3)」的那张，
    退回「第 N 页」占位，避免千页把整本书的解码位图都留在内存里
  - 图片加载窗口从固定 ±1 页改为 ±preload 页，滚动时预取更宽
- **详情页的缩略图分页条不算阅读入口（v0.7.4）**：大图集的详情页把缩略图网格分页显示，
  分页条就长在 `.gallery-preview` **里面**（`div.gallery-preview > div.simplePagerContainer > ul.simplePagerNav > li > a[href="#2"]`），
  会被入口选择器的 `.gallery-preview a` 命中 —— 点「2」本该把缩略图翻到第二组，被接管后变成
  「开浮层并跳到第 2 页」。`isPagerAnchor()` 用两条判据把它排除：在分页控件里，
  或 href 是纯锚点且内部没有 `<img>`（真缩略图链接是 `/reader/<id>.html#N` 且带图）
- 单页加载失败显示「第 N 页加载失败 · 点击重试」占位，不白屏
- 顺带修掉站点阅读页 `#comicImages` 的宽度裁切，图片按比例居中

### 批量下载
- **接管画廊页原版「下载」按钮**，按钮文字写进原版 `<h1>`（不抹平子节点）
- **点下载后按钮让位给进度条**（复刻原站「按钮消失、进度条出现」的动效）：
  运行中与结束后的 3 秒结果闪现期内 `#dl-button` 挂 `he-dl-hidden` 隐藏，`#progressbar` 原位显示；
  结束后按钮回来、进度条收起
- 进度条文字**只显示已下载/总数**（如 `15/40`），居中、不显示百分比；打包阶段显示 `N/M 打包中…`；
  结束后显示「下载完成 ✓ / 失败 N 页 / 已取消」
- **取消下载两个入口**：
  - 桌面：鼠标移到进度条上，**整条**变成暗红「取消下载」按钮（`#8f3a3a`，hover 加深为 `#7a2f2f`），
    覆盖而不是挤在右侧一角，所以文字不需要让边
  - 手机 / 触屏（`pointerType==='touch'` 或 `hover: none`）：直接点进度条本体即取消，
    进度条在运行中给 `cursor:pointer`
  - 配色刻意压暗（与面板 danger 色 `#a03030` 同基调），不用 GitHub 那种亮红 `#f85149` —— 与站点一致
- 进度条复原原站 `gallery.css` 视觉：**白底 21px**、填充 `#50d08a` + 边框 `#40c070`；
  起手与打包阶段为 jQuery-UI **indeterminate** 态（`.ui-progressbar-indeterminate` + `.ui-progressbar-overlay`
  斜条纹流动，`prefers-reduced-motion` 时停掉），拿到第一个百分比后转 determinate；
  错误信息挂在 `#progressbar.title` 上，悬停可读全文
- **点一次只跑一轮**：`startDownload` 用同步闸门 `acquireLaunch()` 在 await 之前占位，
  任务队列出队时按文件名去重，运行中再点按钮是「取消」而不是「再开一轮」
- **取消即时生效**：`cancelDownload()` 同步置 `running=false; active=0;` 并清队列，`waitComplete`
  在看门狗里感知 `cancelled` 立即抛 `CancelError` 并 `chrome.downloads.cancel()` 兜底，
  所以取消不会等 12 秒看门狗、不会写 `lastError`、不会把在途页记成失败页
- 静默 ZIP 模式（默认）：后台取完全部图片打包成单个 `作品名.zip`，不落散图
- 也可切换为逐张落盘 `下载/hitomi/<作品名>/001.webp`
- 格式 webp / avif（同一作品 avif 通常小 15–38%）
- 并发 1–512 可配，**慢启动爬坡**：从 `min(4, 并发)` 起步，成功就 +1 贴住服务端限流线；
  遇 503 自动减半 + 指数退避（最长 8 次尝试不丢单）
- **分卷**：`download.volumeMB` 设 100–2048 时按体积切成 `作品名.part1.zip`、`.part2.zip`…
  （0 = 不分卷；单卷不拆分单个文件）
- 进度写入 `chrome.storage`，刷新页面不丢
- **断点续传**（默认开）：重跑同一作品时跳过上次已成功的页，只补失败的（zip 模式因不落散图会全量重跑）。
  落盘探测用 `folderPattern()` 同时兼容 `hitomi/作品/` 与 Windows 的 `hitomi\作品\`，
  且只认 `state==='complete' && exists!==false`，不会把 `.crdownload` 或已删文件当成已完成
- **任务历史**：`dl:history` 记最近 N 条（0–100，默认 20），面板可清空
- **失败页重试**：任务记录里有失败页时，面板出现「重试失败页（N）」，只重跑那几页
  （重试需要本次会话的图片 URL 缓存在内存里，SW 被回收后会提示重新发起下载）
- **浏览器拒绝静默保存时快速失败**：若 Edge 开了「下载前询问每个文件的保存位置」，
  `saveAs:false` 压不过它，会得到 `FILE_FAILED`。此时立刻停止整个任务并提示去关掉该设置，
  而不是每页重试 8 次（那样看起来就是「一直弹另存为」）
- **落盘停滞看门狗**：文件字节已下满但 `state` 仍是 `in_progress`（保存对话框没关、或安全扫描卡住）超过
  12 秒即判失败并给出可操作提示，不会让进度条永远停在 0

### 配置备份
- 「配置」页可导出/导入 JSON（含全部设置），也支持一键恢复默认
- 导入兼容旧版 0.1.x 的配置结构，会自动迁移
- **云同步（v0.6.0，已实现 WebDAV 与百度网盘）**：面板「配置」页点「打开设置页」进独立授权页
  （`options.html`）。工具栏图标不能挂 popup —— 那会让 `chrome.action.onClicked` 永远不触发，总开关就废了。
  - **同步什么**：设置里 26 个可跨设备的叶子（过滤 / 增强 / 翻译 / 广告订阅开关 / 阅读器 / 侧栏开合）
    + 三个标签栏（喜好 / 厌恶 / 屏蔽）+ 自动翻译的标签译文。
  - **不同步什么**：总开关 `enabled`、整个 `download.*`（并发数这类是机器相关的）、
    `adblock.subsUpdatedAt`、词库缓存 `ehtag:dict`、翻译缓存 `translateCache`、
    `dl:history` / `dl:job:*` / `downloadProgress`、以及三个一次性迁移标记
    （`readerScrollMigrated` / `readerFitMigrated` / `highlightBlockedMigrated`）。
  - **删除要留墓碑**：删掉一条标签会在云端写 `l:'none'`，否则别的设备同步回来又给你复活。
    自动翻译被词库收录后同样写 `v:''` 墓碑并删除本机译文。
  - **冲突**：逐条时间戳 LWW（后写胜），同毫秒用设备 id 字典序决胜，保证各设备算出同一结果。
    首次连接必须三选一（合并 / 以本机为准 / 以云端为准），选「以云端为准」前会把本机数据存进
    `sync:meta.backup` 可回滚；首次合并**不传播删除**，否则一边空库能把另一边清空。
  - **WebDAV**：坚果云填 `https://dav.jianguoyun.com/dav/`，密码用**应用密码**。
    写盘流程是 `.lock` 抢锁 → `PUT sync.json.temp` → `PROPFIND` 校验字节数 → 滚动 3 份 `.bak` →
    `MOVE` 原子替换 → 再 `PROPFIND` 回读校验（**不信 2xx**）。服务端要求 301/302 跳转时直接报错，
    因为 `http→https` 跳转会把 `PUT` 降级成 `GET`，写不进去还不报错。
  - **必须先授权该站点，否则一定失败**（v0.6.3）：manifest 用的是 `optional_host_permissions`
    （`https://*/*` + `http://*/*`），用户填的 WebDAV 主机不在固定清单里。点「保存配置 / 测试连接 /
    连接并首次同步」时会在用户手势内调 `chrome.permissions.request`；没授权时跨域 `fetch` 只会返回
    `TypeError: Failed to fetch`，而浏览器不会主动弹窗。设置页 WebDAV 那一段会显示「访问权限」
    当前状态，未授权时旁边有「重新授权」按钮。`origins` 只吃 match pattern，必须是 `origin + '/*'`
    （`src/shared/origin.ts` 的 `originPatternOf`）。
  - **词库也参与同步**（v0.6.6）：词库是 2.76 MB 的只读快照，塞进 `sync.json` 会让
    「改个开关」变成 3 MB 上传，所以单独放 `<dir>/dict.json`。判定规则是比 `updatedAt`，
    **同时间但 head 不同也算不同**（两台设备分别拉过同一个 commit 时时间戳不同、内容却一样，
    只比时间会来回推）。云端没有 / 坏了 → 由本地推上去当权威；本地没有 → 直接采纳云端。
    词库同步失败只记 `lastError`，**不影响设置与标签的同步结论**。
  - **百度网盘（实验性）**：`refresh_token` 是**一次性**的，刷新后必须原子写回本机，写失败即掉线；
    上传域名必须按接口动态取；路径固定 `/apps/<应用名>/`。上传权限要在开放平台单独申请并完成实名
    与应用上线审核，没开通时接口返回 `31024` —— 这就是它标「实验性」的原因。
  - **OneDrive（v0.7.7）**：Microsoft Graph，scope 只用 `Files.ReadWrite.AppFolder` + `offline_access`，
    根是 `special/approot`（应用私有目录，用户在网盘里看不到，但正好够同步用）。
    授权走 code + PKCE（S256），条件写用 `If-Match` + ETag，`412` 判成 `CONFLICT`。
    **`client_id` 要用户自建 Azure 应用**填在授权页；redirect URI 用
    `chrome.identity.getRedirectURL()` 算出来的那个。
  - **Google Drive（v0.7.7）**：scope 只用 `drive.appdata` —— 它是**非敏感 scope**，
    不需要过 Google 的安全评估（用 `drive.file` 就要）。根是 `spaces=appDataFolder`，
    用 `files.list` 按名字找 id，没有就 create。Drive 没有通用的条件写，
    用「上次读到的 `modifiedTime` + `size` 拼成的 etag」比对，对不上判 `CONFLICT`。
    `client_id` 同样由用户自建 Google Cloud 项目填写，授权走 code + PKCE。
  - **两家的 token 都带前缀存**（`onedriveAccessToken` / `gdriveAccessToken`）。
    百度那套用的是裸 `accessToken` / `refreshToken` —— **不能共用**：百度的 `refresh_token`
    是一次性的，被另一家刷新流程误用过就永久失效，只能让用户重新授权。
  - 设计细节（四家后端的鉴权差异、并发控制、开工前要现场验证的事）见
    [`需求-云同步-v0.6.0.md`](需求-云同步-v0.6.0.md)。

## 开发

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run build       # 产物输出到 dist/
npm run watch       # 监听模式（仍需在扩展页手动刷新）
```

改动后到 `edge://extensions` 点该扩展卡片上的刷新按钮。

### 注释规范

全仓注释统一成「**主题句 + 为什么**」：一段注释最多 3 行，单行不超过 148 个显示宽度（中日韩字符按 2 计）。
只写「这行代码在做什么」的注释直接删；写「为什么这样写 / 换另一种会怎样」的留下，但压成最短的一句。

- 有依据的（实测数据、报错原文、站点行为）保留关键数字与原文，不要概括成「实测过」。
- 列表型说明（`- ` / `1. ` 开头的并列项）不要压平，压平会丢并列要点。
- 模板字符串里的 `/* */` 是 CSS，不是注释，别动。

## 架构

| 文件 | 执行世界 | 职责 |
|---|---|---|
| `src/page/probe.ts` | MAIN | 读 `galleryinfo`，调用站点 `url_from_url_from_hash()` 生成图片 URL，postMessage 回传 |
| `src/content/index.tsx` | ISOLATED | 顶栏按钮、注入 Shadow DOM 侧栏、调度过滤/增强/翻译、**接管 #dl-button**（写原版 `<h1>`、复原 jQuery-UI 进度条）、注入隐藏 worker iframe、**总开关**（关闭时 `teardownExtension()` 撤掉全部注入）、**详情页预热** |
| `src/content/preload.ts` | ISOLATED | 详情页预热：`requestIdleCallback` 里 `new Image()` 预取前 N 页，按作品指纹去重、12 张 FIFO 上限 |
| `src/content/filter.ts` | ISOLATED | 类型 / 语言 / 页数过滤、**三态标签（喜好/厌恶/屏蔽）上色与屏蔽隐藏**、`a & b \| c` 表达式、页内标签拾取器（`installTagPicker` / `markPicking`）、`collectPageTags()` 页面标签栏数据源、页数到位后节流重过滤（`scheduleRefilter`）；页数徽章与详情页共用一套样式 |
| `src/content/enhance.ts` | ISOLATED | 标签内联展开、列表页数徽章 `(N)` 插在标题链接**之前**（IntersectionObserver 懒加载）、预览新标签、跳页输入框 |
| `src/content/translate.ts` | ISOLATED | UI 字典（不走网络）+ 标签/画师/标题译文注入；标签优先查离线词库 |
| `src/content/reader.ts` | ISOLATED | 在线阅读浮层（捕获阶段接管 `read-online` + `.cover a` + 缩略图）：paged/scroll 双模式、四档适配、预加载、缩放快捷键；千页优化（二分定位 + `content-visibility` + 已加载图片上限 120） |
| `src/content/wheel.ts` → `src/content/seamless.ts` | ISOLATED | **无缝加载**：照抄站点 `galleryblock.js` 的 nozomi 字节 Range 取页 + `galleryblock/<id>.html` 片段，滚到底自动追加下一页（只 append 不重排，页数由 `enhance.seamlessPages` 决定，到顶出「加载下一页」按钮）；`syncPager()` 复刻 `paging.js:insert_paging()` 让底部页码条跟随实际页码；`parseListState()` 与站点 `fetch_nozomi()` 的 URL 解析逐行对齐 |
| `src/content/ads.ts` | ISOLATED | 广告 DOM 清理：`__clb` iframe / `ins.eas6a…` / 投放标记属性 / 1px 跟踪像素 / 随机 class 弹窗容器 |
| `src/panel/App.tsx` | ISOLATED | Preact 面板（桌面侧栏与移动抽屉复用，6 个 tab）；草稿式数字输入 |
| `src/panel/panel.css` | ISOLATED | 面板样式（注入 Shadow DOM，不受站点 CSS 影响） |
| `src/worker/index.ts` | 扩展页(iframe) | **下载执行器**：取图、零依赖 ZIP 打包、落盘（按扩展名补 MIME）、AIMD 并发控制、进度广播、任务记录 / 断点续传 / 失败页重试 / 停滞看门狗 |
| `src/shared/zip.ts` | — | 手写 store 模式 ZIP（图片已压缩，deflate 纯浪费 CPU） |
| `src/shared/translate.ts` | 扩展页(iframe) | Bing 主 / Google 备的机器翻译，result 缓存 + 连续失败熔断 |
| `src/shared/ehtag.ts` | — | EhTagTranslation 发布库解析（全 slug + 裸名双 key）与查表，纯逻辑 |
| `src/shared/ads.ts` | — | DNR 广告规则生成器：整域第三方 block + 路径兜底 + **公用订阅域名解析/切块**（`parseSubscription` / `normalizeDomain` / `buildSubscriptionRules`），纯逻辑，SW 与测试共用 |
| `src/shared/types.ts` | — | 设置契约、`DEFAULT_SETTINGS`、`DEFAULT_AD_SUBSCRIPTIONS`、消息类型、`EHTAG_KEY` / `ADBLOCK_SUBS_KEY` / `AUTO_TAG_KEY` / `DL_JOB_PREFIX` / `DL_HISTORY_KEY` |
| `src/shared/settings.ts` | — | `normalizeSettings` 深合并 + clamp + 0.1.x 配置迁移 + 订阅 URL 校验 |
| `src/shared/sync.ts` | — | **云同步纯逻辑**（零 chrome API，可直接 node 测）：`SyncDoc` 契约、`flattenSettings` / `diffTags` / `reconcileMeta`、LWW 合并 `mergeDocs`、墓碑、`pruneAutoTagsByDict`（词库收录后剪掉机翻）、`correctClock`；`SYNC_SETTING_PATHS` 是跨设备叶子的白名单 |
| `src/shared/providers/webdav.ts` | — | WebDAV 后端：`.lock` 抢锁、`PUT .temp` → `PROPFIND` 校验 → `MOVE` 原子替换 → 回读校验、3 份 `.bak` 轮转、`redirect:'manual'`（跳转会把 PUT 降级成 GET）、Basic Auth 中文凭据走 UTF-8；v0.6.3 起 `NETWORK` 错误文案改成可操作提示（重新授权 / 应用密码 / 地址可达） |
| `src/shared/origin.ts` | — | v0.6.3 新增，零 chrome API：`originFromBaseUrl`（从用户填的 baseUrl 取 origin，裸域名补 https）与 `originPatternOf`（拼 `origin + '/*'` 给 `chrome.permissions.request`）；设置页与 `tools/selftest-label.mjs` 共用 |
| `src/shared/providers/baidu.ts` | — | 百度网盘后端（实验性）：`refresh_token` 一次性且必须原子写回、上传域名动态获取、`/apps/<应用名>/` 路径约束、`errno` 映射（31024 = 没申请上传权限） |
| `src/shared/providers/types.ts` | — | `RemoteProvider` 接口 + `SyncError`（用 `name` 判定，跨 bundle 的 `instanceof` 会失效） |
| `src/background/index.ts` | SW | 轻量编排：DNR 规则兜底、**广告规则同步（含订阅拉取 + 24h TTL 缓存）**、**工具栏图标总开关**、windowId、页数批量查询、**离线词库下载与缓存**、**云同步 9 个消息入口** |
| `src/background/sync.ts` | SW | 云同步编排：凭据只在本机、首次连接三选一 + 备份、`runSync` 抢锁/拉/合并/推（`CONFLICT` 重放 3 轮）、回写本地后挡住自己的 `storage.onChanged` 回声（`quietUntil` 时间窗，布尔锁会被异步事件漏掉）、`alarms` 定时 |
| `src/options/index.tsx` | 扩展页 | 云同步授权页（独立标签页）：后端切换、凭据输入（密码不回显，用 `__KEEP__` 占位）、测试连接、首次合并三选一、断开；百度走 `identity.launchWebAuthFlow`（Edge 不支持 `getAuthToken`） |
| `public/options.html` | 扩展页 | 授权页外壳，`options_ui` 指向它 |
| `public/rules.json` | DNR | 给 CDN 请求补 `Referer: https://hitomi.la/` |

侧栏是**页内 Shadow DOM**（`aside#hitomi-enhancer-sidebar`），不使用 `chrome.sidePanel`——
manifest 不申请该权限。工具栏图标**没有** `default_popup`，所以 `chrome.action.onClicked`
能收到点击，用来切换总开关（有关 `popup` 时该事件永不触发）。

下载执行器通过 content script 注入的**隐藏 iframe**（`web_accessible_resources`）运行，
拥有完整扩展 API 且不受 SW 回收影响；DNR 的 Referer 补头对它的 fetch 生效。

广告拦截走**动态 DNR 规则**（id 100–103 基线 + 200–239 订阅）而不是静态 `rule_resources`：静态规则无法按设置开关，
且实测在 CDP `loadUnpacked` 路径下根本不注册（见坑 7）。SW 在启动、`onInstalled`、
以及 `chrome.storage` 的 `settings` / `adblock:subs` 变更时调 `updateDynamicRules` 幂等重算，
所以面板上的开关是**即时生效**的（无需刷新页面）。id=1 的 Referer 兜底规则与它互不干扰。
删规则时按**满额 id 段**删（`adRuleIds()` 固定返回 100–103 与 200–239），因为订阅条数会随清单变化，
按当前条数删会留下残条；`removeRuleIds` 对不存在的 id 是无操作。

**扩展自带一份词库**（`dist/dict.json`，39,113 条 / 82,791 key / 2.76 MB，由
`npm run dict:build` 从上游发布库预生成）：首装开箱可用、断网可用，不必等一次 4 MB 下载。
实测首屏标签由词库直出（`dataset.heDict = hit:215`），完全没有联网。

翻译回退顺序（用户明确要求）：

```
本地词库命中 → 用它
   ↓ 未收录
发一次 dict-ensure 让 SW 去 GitHub 问有没有新版（60 分钟限流一次，不等结果）
   ↓ 新版里也没有
在线机翻 → 结果存进 tagAuto（可同步、词库更新后会被自动剪掉）
```

在线词库仍由 SW 拉取：URL 是 `github.com/EhTagTranslation/Database/releases/latest/download/db.text.json`，
会 302 到 `release-assets.githubusercontent.com`，所以 manifest 的 `host_permissions`
同时申请了 `github.com`、`release-assets.githubusercontent.com`、`objects.githubusercontent.com`。

## 验证

> **接手开发先看 [`交接文档.md`](交接文档.md)** —— 里面有当前版本基线、代码地图、起测试浏览器的完整参数、
> 三个必踩的环境坑、下一步待办。

```bash
# 前置：启动带调试端口的 Edge 并加载 dist（见上）
npm run verify                     # 74 项 CDP 断言
npm test                           # 231 项 node 测试（下载 / 同步纯逻辑 / 后端 / 同步 E2E / 译名+origin+tagUrl+分组+词库格式）
node tools/selftest-download.mjs   # 下载器纯逻辑（续传过滤 / 分卷 / 历史 / 重试 / 重入 / MIME / 看门狗）
node tools/selftest-sync.mjs       # 云同步纯逻辑（白名单 / 合并 / 墓碑 / 时钟校正 / 机翻剪枝）
node tools/selftest-provider.mjs   # WebDAV + 百度两个后端（锁 / 原子写 / errno 映射）
node tools/e2e-sync.mjs            # 云同步编排端到端（首次连接 / 冲突 / 回声 / 闹钟）
node tools/selftest-label.mjs      # 标签译名查表（面板 kind=tag / 裸名 / 大小写）+ WebDAV origin 解析 + 词库打包格式往返
npm run dict:build                 # 从上游 db.text.json 重新生成 public/dict.json（捆绑词库）
```

`tools/selftest-download.mjs` 目前 **88 项**：`planResume` / `splitEntries` / `buildJobs` / `fallbackGalleryId` /
整轮消息驱动流程 / 启动重入竞态 / `dedupeJobs` + `takeNextJob` / `mimeFor` + `isFatalDownload` +
真实 Blob MIME / `FILE_FAILED` 快速失败（6 页只提交 1 次）/ 提交超时 / `folderPattern` + `makeLandedProbe` /
停滞看门狗 / 取消下载（取消后 `active:false` `cancelled:true` 无 `lastError`、`dl:job` 记 `cancelled`、
取消后可立刻重开）。

`tools/verify.mjs` 目前 **72 项**断言：布局（侧栏不遮挡、sticky、搜索区不被挤、译文与行首左对齐、
**响应式收拢态（921px）导航隐藏 / 汉堡出现 / 搜索区换行**、
**宽屏（1600px）导航展开 / 搜索区留在第一行 / 容器放开 1060px 上限**、
**960–1100px 死区无横向滚动条（8 个宽度全扫）**、
**收拢态顶栏按钮挂在 `.drop-button` 之后**、**恢复桌面视口后按钮回到 nav ul**、
**页数徽章在标题链接之前且格式 `(N)` 与详情页一致**）、详情页（标题译文、页数、**详情页已开始预热前几页**、
下载按钮接管、**按钮 h1 结构未被抹平**、**进度条 jQuery-UI 同构**、
**进度条配色/高度对齐原站 gallery.css**、**indeterminate 斜条纹**、**空闲态无 indeterminate 残留**、
阅读浮层打开/翻页/关闭）、阅读器增强（模式与四档适配属性、**「整页」单页高度不超可视区**、缩放、
**封面大图已接管**、**点封面直接进浮层且默认长条滚动**）、配置页入口、v0.4.1 新增分区、离线词库直出、
**封面布局交回站点（不许再出现 `.dj-img1{display:flex}`）**、**广告规则已下发（含公用订阅）**、
**公用订阅解析出 >1000 个域名**、**总开关关掉撤注入 / 打开恢复**、
**下载按钮让位给进度条**、**进度条上有取消入口**、**空闲态按钮复原**、
**页面标签栏在最上且三栏默认空白**、**点页面标签加入喜好（chip 显示译名、`title` 保留原始 slug）**、
**`＋` 浮层跨栏移动而非复制**、**点已保存标签即移除**、
**优先级：同标签同时在厌恶与屏蔽时按屏蔽处理（划线灰底 + 作品隐藏）**、
**无缝加载追加的卡片带预览图**、**老配置 `filter.blacklist` 一次性迁到 `highlight.blocked`**、
**页面标签栏按类别分组（标签/画师/系列…）**、**页面标签栏只列未归类的标签**、
**网页标签原生拖进三栏（`text/uri-list` 解析）**、
**页面标签栏默认只铺「标签」类、展开后才出画师/系列**、
**详情页标签也能高亮（主信息表 Tags/系列行 + `td.relatedtags`，作用域按容器划）**、
**标签折叠只对真被藏起来的标签出「展开」、开关打开时自动摊开**、
**无缝加载按 `enhance.seamlessPages`（总页数）封顶**、**末页「加载下一页」按钮（含页码与总量、点一次上限 +1）**、
**底部页码条同步到实际页码且关闭后可还原**、分卷算法、
**云同步：授权页三个文件都已打包**、**manifest 有 identity/alarms 与 options_ui 且 `action` 不带 popup**、
**`sync:meta` 独立成键不污染 `Settings`**、**同步白名单不含设备级字段**、
**`SyncError` 用 `name` 判定（跨 bundle 的 `instanceof` 会失效）**、**无备份时 `sync-backup` 返回空而不是报错**、
**v0.6.3：列表面板 chip 显示译名（三栏走的不是 pageTags，而是 content 注入的 `labelTag`）**、
**v0.6.3：封面几何加固三条 CSS 在干净环境里是零影响的（实测逐字段一致）**、
**v0.6.3：manifest 的 `optional_host_permissions` 同时含 http 与 https（自建 WebDAV 常是 http）**、
**v0.6.5：面板「打开设置页」走 SW 转发（content 的 chrome.runtime 是裁剪过的，没有 openOptionsPage）**、
**v0.6.5：manifest 带固定 `key`，扩展 ID 恒为 `bmgllbgdcpldpfiodneegaldgbfbaacb`**、
**v0.6.5：同页出现别人的侧栏时不重复注入（`dataset.heDup`）**、
**v0.6.11：作品标题可拾取（点标题写进收藏栏且不跳转）**、
**v0.6.11：作品标题可拖进收藏栏（dragstart 带 `title:` 条目，面板归到「作品标题」组）**、
**v0.6.12：总开关关闭时把页内注入物逐项撤干净（12 项断言逐一点名，不再只看按钮与开关标记）**、
**v0.6.12：无缝加载在「浏览器恢复到页底」时也会续拉（滚动位置恢复不派发 scroll 事件）**。

云同步的三套 node 测试合计 **109 项**（57 + 27 + 25）；标签译名与 origin 解析再 **34 项**（`tools/selftest-label.mjs`），
所以 `npm test` 现在是 **231 项**（88 + 57 + 27 + 25 + 34）。

广告拦截开着与关着都必须 **72/72**（`node tools/cdp.mjs nav chrome-extension://<id>/worker.html` 后
改 `settings.adblock.enabled` 即可切换，规则会即时增删）。

想看响应式布局的逐宽度几何，跑 `node tools/layout-probe.mjs`（默认量 1920→500 共 13 个宽度，
打印 `html.he-compact-nav` / `html.he-fluid` 状态、顶栏与容器几何、横向溢出标记）。

「公用订阅」两条断言在首次启动、订阅还没拉回来时会记 **SKIP** —— 在面板点「更新订阅」或等 SW 首次拉取
（24h TTL）后转 PASS。实测三份默认清单合计解析出 **12000 个域名**（正好撞上 `MAX_SUB_DOMAINS` 上限），
共 40 条订阅规则 + 4 条基线规则。

> `tools/verify.mjs` 在 `Emulation.setDeviceMetricsOverride` 之后必须 `Page.bringToFront`。
> 页面处于 `hidden` 时 Chromium 会把 `setTimeout` 节流到每分钟一次，脚本里所有页面内轮询都会挂到 CDP 超时
> （表现为「跑到第 5 项就没输出了」）。脚本已内置这一步，并在可见性不是 `visible` 时打警告。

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
18. **`new Blob([bytes])` 不带 MIME，Chromium 会把扩展名改成 `.txt`**。实测无 type 的 blob 下载落成
    `002.txt`（`mime: text/plain`），带 `{type:'image/webp'}` 才是 `002.webp`。散图下载必须按扩展名映射 MIME
    （`mimeFor()`），否则用户看到一屏「另存为 · 文本文件」。
19. **`chrome.downloads` 在 Windows 返回的 `filename` 是反斜杠路径**。用正斜杠拼 `filenameRegex`
    一条都匹配不到 → 续传永远判定「没下过」→ 每次全量重下。用 `folderPattern()` 生成 `[\\/]` 分隔的正则。
20. **Edge 只要弹过一次保存框，就把 `prompt_for_download:true` 写回 profile**。
    「干净 profile 一开始是 false」不可靠；手改 `Preferences.download` 更危险（实测会让所有下载立刻
    `FILE_FAILED` 或永久 `in_progress`）。测下载请换全新 profile，不要改偏好文件。
21. **`--remote-debugging-address=127.0.0.1` 必加**。否则 Edge 可能只监听 `[::1]:9333`，
    而 `tools/cdp.mjs` / `tools/verify.mjs` 写死 `127.0.0.1`，报「没有可用的页面 target」。
22. **`chrome.storage` 在页面 content script 里不可访问**。改设置必须 `cdp.mjs nav chrome-extension://<id>/worker.html`
    再 `CDP_MATCH=worker.html` 执行，那里有完整扩展 API。
23. **`--disable-extensions-except` + `--load-extension` 一起用**才能一次启动即加载且屏蔽其它扩展；
    否则测试 profile 会混入别的扩展和 `edge://downloads-hub`，`chrome.downloads` 行为不可信。
24. **页面在后台（`document.visibilityState === 'hidden'`）时 `setTimeout` 被节流到每分钟一次**。
    实测 `await new Promise(r=>setTimeout(r,200))` 在 hidden 下 CDP 直接超时，`Page.bringToFront` 后 212ms 返回。
    任何「页面内轮询」的 E2E 脚本都必须先 `Page.bringToFront`，否则表现为跑到中途整段挂住。
25. **`cancelDownload()` 只置标志位不够**。`progress().active` 直读 `running`，不置 `running=false`
    取消后按钮仍显示「取消下载」；在途的 `waitComplete()` 只挂 `onChanged` + 看门狗，感知不到 `cancelled`，
    要等 12 秒才退出。且 `USER_CANCELED` 会被 `isFatalDownload` 命中，把取消误报成「浏览器拒绝保存」并
    把在途页记成失败页 —— 用独立的 `CancelError`（按 `name` 判定，跨 bundle `instanceof` 会失效）绕开。
26. **广告投放域名每天换壳，域名黑名单必然漏**。实测同一 zoneid 一周内轮换
    `chaseherbalpasty.com` / `salutetutortwiddling.com` / `janitorprecisiontrio.com` /
    `darnobedienceupscale.com` / `gigglegrowlworrisome.com`。单域名 `urlFilter` 只拦到 1 条、其余 21 个主机照跑。
    正确做法是**整域第三方**：`initiatorDomains:['hitomi.la']` + `excludedRequestDomains` 白名单站内两个域
    + `domainType:'thirdParty'`，一次拦掉全部（实测第三方主机从 22 降到 4，剩余全是被拦的 `loadingFailed`）。
27. **广告 script 被拦后标签仍留在 DOM 里**。DNR 只阻止加载，`<script class="__clb-…">` 和它插入的
    `<iframe id="__clb-…_container">` 还在页面上占位，所以要配一层 DOM 清理（`src/content/ads.ts`）。
28. **给入口挂「已接管」标记前必须确认 gallery 已就绪**。`runAll()` 会先跑而探针的 `galleryinfo` 可能晚到，
    此时 `onDocClick` 里 `__heGallery` 为空会直接返回、**不执行 `preventDefault`**，用户点了就是一次意外跳转到站点 reader。
    标记与接管判断都要以「有 gallery 数据」为前提（否则回归里阅读器断言会偶发失败）。
29. **广告拦截的 DNR 规则不要写进静态 `rule_resources`**。静态规则不能按设置开关，且 CDP `loadUnpacked`
    下不注册（见坑 7）；用动态规则（id 100–103）+ `chrome.storage.onChanged` 重算，才能做到面板开关即时生效。
30. **别给站点的绝对定位封面容器改布局**。`.dj-img1` 是 `position:absolute` 的层叠封面（`.dj-img2` 做书页错位），
    加 `display:flex` 会把它的绝对定位子元素重新布局，封面被顶起、跨卡片溢出。
    实测对比：无扩展时首图 `y=175`、卡片高 238；带扩展时首图 `y=50`、卡片高 283。
    封面渲染一律交回站点，扩展不写任何 `.dj-img*` 规则。
31. **`chrome.action.onClicked` 只在没有 `default_popup` 时触发**。manifest 里一旦给了 `default_popup`，
    这个事件永远收不到，工具栏开关就会静默失效。
32. **公用订阅清单里大部分规则 DNR 用不了**。EasyList 以元素隐藏（`##`）为主，`block` 规则只能吃
    「域名 / 路径」，所以只能抽 `||host^`、裸域名、hosts 格式；解析时务必丢掉站内域
    （`normalizeDomain` 里排掉 `FIRST_PARTY`），否则订阅一旦列了 CDN 域名就会自伤。
33. **删 DNR 规则要按「满额 id 段」删**。订阅条数随清单变化，按当前条数删会留下上一次的高位 id 残条；
    `removeRuleIds` 对不存在的 id 是无操作，所以直接删整个段最省事。
34. **1000+ 页的滚动阅读器不能每帧线性扫子节点**。`syncScrollIndex()` 原来逐帧读上千个 `offsetTop`
    是强制重排地狱（这是千页卡顿的主因）；改成二分查找（`offsetTop` 随 `data-index` 单调递增），
    再叠 `content-visibility:auto` 与「已加载图片上限 120」才稳。`content-visibility` 只在 `fit=page` 开，
    `width` 档每页高度不等，估算值会让滚动条跳动。
35. **页数过滤失效的锅在「异步页数 + 调用顺序」**。`applyFilter()` 跑在 `applyEnhance()` 之前，
    而页数是 `fetch-pages` 回来后才写 `card.dataset.hePages` 的 —— 过滤那一刻全是 0，
    `keepCard()` 里 `if (pages > 0)` 直接跳过区间判断。必须由写页数的一方（`setBadge()`）
    反向通知过滤重跑（`scheduleRefilter()`，250ms 节流），而不是把 `applyEnhance` 挪到前面
    （页数要等网络，挪顺序也拿不到）。
36. **无缝加载不能在 `runAll()` 里重置页计数**。`runAll()` 被 MutationObserver 反复调用，
    而追加卡片本身又触发 MutationObserver —— 无条件 `loadedPages = 0` 会导致刚追加一页就被清零、
    永远重抓第 2 页。必须按 `location.href` 变化才重置。
37. **`dataset` 观测点会被重复写覆盖**。`setSeamless()` 每轮都跑，无条件写 `heSeamless='on'` 会把
    `loadNext()` 刚写的 `page:N` / `end` / `cap` 冲掉；只在当前值是空或 `off` 时才写。
38. **`Edge` 只要弹过一次保存框就会把 `prompt_for_download:true` 写回 profile**。
    即使一开始是干净 profile（`Preferences` 里没有 `download` 键），跑过一次下载后该键就变成
    `{"prompt_for_download":true}`，之后**手改 Preferences 也无效**（Edge 重启后覆盖回去）。
    要复现「静默保存」行为只能用全新 profile，或 `Browser.setDownloadBehavior` 走 CDP。
39. **`Browser.setDownloadBehavior` 要连 browser 级 WebSocket**（`/json/version` 的
    `webSocketDebuggerUrl`），连 page 级 target 不生效；且它**不会**改变 `chrome.downloads.download`
    在扩展里的 `saveAs:false` 语义 —— 那条路径仍受 profile 的 `prompt_for_download` 支配。
40. **总开关「点了没反应」的锅在 MutationObserver**。`teardownExtension()` 摘掉顶栏按钮与侧栏后，
    250ms 的 MutationObserver 回调里无条件 `injectButton()` 又把按钮插了回去 —— 用户看到的就是
    「关不掉」。凡是「卸载/停用」类操作，必须让 MutationObserver 回调先看开关状态（`if (!settings.enabled) return;`），
    否则任何被移除的注入节点都会在下一轮被复活。
41. **页内控件配色要跟着站点走，别用 GitHub 那套亮色**。站点自己的按钮是 `.cover-column h1` 的
    `#53617b` / hover `#29313e`（低饱和深蓝灰 + 深色描边），扩展若用 `#f85149` / `#3fb950` 这类亮红亮绿
    就会非常刺眼。页内危险色统一取 `#8f3a3a`（hover `#7a2f2f`），收藏色取 `#4a7c59`，与面板 `#a03030` 同基调。
42. **同一元素的样式只能有一处负责**。`#progressbar` 曾经同时被 `filter.ts` 的 `PAGE_CSS`
    （旧版 `.he-track/.he-fill/.he-text` 渐变轨道）和 `index.tsx` 的 `injectPageStyle()`（jQuery-UI 同构）
    写样式，后者的 `ensureProgressDom()` 还得主动删前者的节点。旧规则已从 `PAGE_CSS` 清掉并留注释，
    改页内进度条只动 `injectPageStyle()`。
43. **站点 `gallery.css` 的 `#progressbar > div` 会把任何直接子 div 染绿**。它本来是给 jQuery-UI 的
    value div 上色（`#50d08a` / `#40c070`），但我们自己那层 `.ui-progressbar` 容器也是 `#progressbar`
    的直接子 div，于是整条底子都变绿、看起来「全绿」而不是随进度增长。容器必须显式写
    `background:#fff;border:0` 压回去，绿色只留在 `.ui-progressbar-value`。
44. **顶栏/容器宽度是站点写死的**：`.navbar` 与 `.container` 都是 `max-width:1060px`，
    且 `@media (min-width:768px){.container{width:1060px}}` 把宽度锁死，`nav` 与 `.header-table`
    又都是 `float`。所以 769–1060px 之间是死区：导航与搜索区互相挤压、页面出横向滚动条。
    要自适应必须**同时**做两件事 —— 挂 `html.he-compact-nav` 复刻站点 ≤768px 的收拢行为
    （`nav{display:none}` + `.drop-button{display:block}` + 搜索区换行），以及解掉容器那条
    `width:1060px`（只放开 `max-width` 不够，`width` 还在锁着）。
45. **收拢态顶栏改用 flex，别再叠 float**。站点 `.drop-button` 与 `.header-table` 都是 `float:right`，
    要让搜索区换行只能 `clear`，而 `clear` 会把 sticky 顶栏一起推走。改成
    `.navbar{display:flex;flex-wrap:wrap}` + `.header-table{order:9;width:100%}` 干净得多；
    此时 `.search-input` 的 `display:table-cell` 会塌缩成内容宽度，必须改 `flex:1 1 auto`。
    背景图 `navbg.jpg` 也要补 `background-size:auto 100%;background-repeat:repeat-x`，
    否则顶栏变高后背景会纵向平铺三遍。
46. **顶栏按钮的挂载位置必须跟收拢断点一致**。按钮原本用 `innerWidth <= 768` 判断，
    而收拢断点是 960 —— 900px 时按钮会被塞进 `display:none` 的 `nav` 里，用户根本点不到。
    改布局断点时，`injectButton()` 的判断要同步改。
47. **站点卡片片段里的图只有 `data-src`**。`galleryblock/<id>.html` 返回的 `<img class="lazyload">`
    与 `<source class="picturelazyload">` 都没有 `src` / `srcset`，靠站点 `common.js` 的
    `flip_lazy_images()` 事后搬过去。无缝加载自己 append 片段时必须照做（`flipLazyImages()`），
    否则追加进来的卡片预览图全空白 —— 而且**首屏那 25 张是站点自己翻的，看不出问题**，只有滚到底才暴露。
48. **该片段直接 `curl` 是 404**：不带 `Referer: https://hitomi.la/` 时 CDN 返回 153 字节的 nginx 404 页。
    浏览器内 `fetch` 天然带 Referer，所以线上排查时容易误判成「接口变了」。
49. **`worker.html` 是页内 iframe，页面一导航它就没了**。`tools/verify.mjs` 里若在 `nav()` 之后
    还拿旧的扩展会话 `evaluate`，`Runtime.evaluate` 会**永久挂住**（不是报错），表现为「脚本跑到某一条就不动了、
    `timeout` 直接 124」。跨导航访问扩展上下文必须重新 `targets()` 找 target 再 `attach()`。
50. **一个标签只能属于一栏**。面板里把标签从「喜好」拖到「屏蔽」时若只是往目标栏 push，
    会出现同一标签既高亮又屏蔽、`he-fav` 与 `he-blk` 同时挂在锚点上。`setTagIn()` 必须先清三栏同名项再写目标栏。
51. **屏蔽要独立于「启用筛选」开关**。原来的 `filter.blacklist` 挂在 `s.enabled` 分支里，
    用户关掉筛选后屏蔽就失效了。现在 `keep = !isBlocked(...) && (!s.enabled || keepCard(...))`，
    屏蔽始终生效 —— 这是「屏蔽」与「筛选」语义上的区别，别再合并回去。
52. **别自己接管 `dragstart` 去给标签挂拖动**。站点的标签本来就是普通 `<a href="…-all.html">`，
    浏览器原生就能拖，`dataTransfer` 里自带 `text/uri-list`（标签 URL）与 `text/plain`。
    面板 drop 时用站点 URL 结构解析出 slug 即可，content 侧零改动；自己 `setData` 反而会覆盖掉
    原生数据、还得和站点自己的拖拽逻辑抢事件。拖拽期间 `dragover` 只能读 `types` 不能读值，
    所以判断「是不是外源拖拽」只能看 `types.includes('text/uri-list')`。
53. **「页面标签」栏要过滤掉已归类的**。否则同一个标签在页面上和栏里各有一份，
    用户点栏里那枚以为在加、其实是重复；过滤后 chip 总数还会随归类实时减少，这也是「已归类」的直观反馈。
54. **拾取按钮的状态别用改文案表达**。改成「点网页标签…」会让按钮宽度跳动、整行按钮位移；
    用 `.mini.on` 反白即可，状态由颜色承载，文案稳定。
55. **无缝加载的页数上限不能写死，到顶必须留手动出口**。写死 `MAX_AUTO_PAGES=20` 时用户既改不了、
    到了也只会静默停住。现在上限来自 `enhance.seamlessPages`，到顶后列表末尾出 `.he-more` 按钮手动 +1 页；
    `setSeamless()` 只在**设置值变化**时才把 `cap` 拉回配置值（`wanted !== appliedCap`），
    否则 `runAll()` 被 MutationObserver 反复触发会把用户手动点出来的上限吞回去。
    另外**设置项是总页数、内部 `cap` 是「还能追加几页」，两者差 1**：设 10 曾经真的加载出 11 页
    （首页 + 追加 10），把用户绕进去了；现在一律按总页数换算 `cap = 总页数 - 1`，
    对外观测点 `heSeamlessCap` 也报总页数，界面文案写「加载到第几页为止（含当前这一页）」。
56. **底部页码条要复刻站点算法**。`paging.js:insert_paging()` 的顺序是
    「1 / … / n-2 / n-1 / **n（纯文本，当前页标记）** / n+1 / n+2 / … / last」，`...` 的位置也固定；
    只重写 `<ul>` 的 `innerHTML`（容器不清空，跳页输入框 `input.he-jump` 才不会被冲掉），
    并且**只在快照为空时**存一次原始 HTML —— 首屏 `runAll()` 可能早于站点渲染，存到空快照会让还原时把页码条清空。
57. **`document.visibilityState === 'hidden'` 时定时器几乎不触发**。表现是「滚到底毫无反应」，
    排查时容易误判成无缝加载坏了。`Page.bringToFront` 不够，窗口最小化时仍 `hidden`；
    必须 `Browser.getWindowForTarget` + `Browser.setWindowBounds({windowState:'normal'})` 把窗口恢复出来。
58. **到达上限要立即把状态写成 `cap`**。`loadNext()` 追加完最后一页时页面已经到底，
    此时再 `scrollTo` 同一位置不会产生 `scroll` 事件，若仍写 `page:N`，状态要等下一次真实滚动才会翻成 `cap`，
    界面与调试态一直悬着（verify 也因此连续 SKIP）。
59. **高亮上色与面板标签栏必须共用一份作用域常量**。详情页标签分两处：`#related-content` 下的
    `td.relatedtags`（相关作品）与 `DIV.gallery-info` 主信息表的 `ul.tags`（Tags 行）/ `ul.comma-list`（系列行）。
    后者既没有 `relatedtags` 这个 class、也不在 `#related-content` 里 —— 早前按 `.gallery-content` 划前缀时
    整片被排除，用户看到的就是「详情页标签不高亮」；只写 `.relatedtags` 又会漏掉主信息表。
    现在统一用 `TAG_SCOPE_CONTAINERS` 拼出 `TAG_SCOPE`，`applyHighlight()` 与 `collectPageTags()` 都吃它。
    用 `ul.tags` / `ul.comma-list` 限定还能天然排掉同表的 `#type` / `#language` 两行导航链接。
60. **「详情页标签不高亮」有两次是假警报**。一次是面板默认停在「筛选」页签（`tab='filter'`），
    要点「高亮」才看得到页面标签栏；一次是 `highlight` 三栏本来就是空的（`.he-fav` 自然是 0）。
    排查这类问题先确认「三栏有内容」和「当前页签对」，别直接改选择器。
61. **`dataset.heDict` 不能数本轮命中数**。已经译过的标签在循环开头 `if (a.dataset.heTr) continue` 会被跳过，
    第二轮起 `dictHits` 恒为 0，把上一轮的 `hit:556` 覆盖成 `hit:0`。必须循环结束后**从 DOM 现状重数**
    （`a.dataset.heTr === 'dict'` / `'auto'`），观测点才是稳定的。
62. **改完 content 脚本要 `chrome.runtime.reload()` 再 `Page.reload`**。只 `Page.reload` 时旧的内容脚本
    还在内存里跑，你会对着旧代码排查半天（表现为「改了完全没生效、观测点还是老样子」）。
63. **面板 chip 的文案要跟页面一致**。`tagLabelOf()` 的顺序必须是「离线词库 → 自动翻译表 → 原始 slug」，
    与 `translateTags()` 的查表顺序一致；且自动翻译表是 `loadAuto()` 异步读出来的，
    `runAll()` 要在 `applyTranslations()` 完成后重算一次 `pageTags.label` 并重绘，否则 chip 停在原始 slug 上。
64. **三栏 chip 的译名不能从 `pageTags` 里找**（v0.6.3 修的坑）。`pageTags` 只是「本页出现过的标签」，
    而三栏存的是用户历史累积的标签 —— 本页没有的那些 `find` 必然 miss，chip 就原样显示英文 slug
    （用户报的「标签页没有全部翻译」就是这个，不是词库缺词）。现在 `AppProps` 多了 `labelTag`，
    由 content 侧闭包注入 `tagLabelOf`，任意 slug 都能查词库（含裸名第二跳）。
65. **面板传 `kind='tag'` 会先查 `tag:<slug>`** —— 面板拿不到 href，只能猜一个 kind。
    词库 map 里同时有 `female:wormhole`（全 slug）和 `wormhole`（裸名）两种 key，
    所以 `tag:female:wormhole` miss 之后能靠裸 key `female:wormhole` 命中；这条路径有 12 项自测兜着
    （`tools/selftest-label.mjs`），改查表顺序时先跑它。
66. **扩展的跨域 fetch 必须自己有 host 权限**。manifest 里只有 `optional_host_permissions`（https + http），
    没授权时 `fetch('https://任意站点/')` 一律 `TypeError: Failed to fetch`，浏览器不会自动弹窗。
    WebDAV 服务端基本不给 CORS 头，所以「测试连接失败」十有八九是权限没申请 —— 设置页的
    「保存配置 / 测试连接 / 连接并首次同步」都必须在**用户手势内**调 `chrome.permissions.request`，
    并把授权状态显示出来（v0.6.3 的 `src/shared/origin.ts` + options 里的「访问权限」一行）。
    `origins` 只吃 match pattern：必须写成 `origin + '/*'`，多一个路径段整条失效。
68. **「点了阅读入口跳原生页」有两个独立原因**（v0.6.4）：一是捕获监听挂得太晚 —— 主脚本
    `document_end` 注入后还要 `await loadSettings()`（实测 ~200ms），而站点 85ms 就把按钮塞进 DOM；
    二是旧 `onDocClick` 拿不到 gallery 就直接 `return`（不 preventDefault），站点原生跳转照走。
    修法必须两条都治：`guard.js` 走 `document_start` 先无条件拦下、主脚本「先拦再问」。
    **拦截不能有条件** —— 拿到数据再决定开浮层还是退回原生，中途绝不能放行。
69. **`.gallery-content a.lillie` 命不中列表标题**。封面的 `<a>` 自己带 `lillie`，标题的 `<a>`
    class 是空串（`lillie` 在父级 `<h1>` 上）。要覆盖两处就得写两段精确选择器；
    `a[href$=".html"]` 会把 `/tag/…-all.html` 这类标签链接一起改掉，不能用。
70. **详情页的 `.gallery-content` 是「相关作品」**，不是列表。任何「对整页卡片做事」的新逻辑
    （页数预取这类）都要先判 `#gallery-brand` 是否存在，否则会把详情页真正该做的事（阅读器预热）挤掉。
71. **slug 拼 `/tag/` 前必须查命名空间**。实测：`/tag/ahegao-all.html` 0 张（实为 `female:ahegao`）、
    `/tag/sigma-all.html` 0 张（实为 `artist`）、`/tag/other%3Afull%20color-all.html` 0 张（实为裸名）。
    站点只认 `female:` 和 `male:` 两个前缀（alltags 页 423 个 /tag/ 链接里只有 male:31 + female:34），
    `mixed`/`other` 一律走裸名；`parody` 走 `/series/`。归一数据用现成的离线词库反查，零新增请求。
73. **content script 拿到的 `chrome.runtime` 是裁剪过的**（v0.6.5）。实测 ISOLATED world 里
    `Object.keys(chrome.runtime)` 只有 `getURL / sendMessage / onMessage / id / connect`，
    **没有 `openOptionsPage`、也没有 `reload`** —— 面板按钮直接调它会 `TypeError: not a function`，
    而且这个错误被 Preact 的事件处理器吞掉，用户只看到「点了没反应」。凡是这类扩展级 API，
    一律 `sendMessage` 转给 SW 执行（SW 里是完整 API）。
74. **解压加载的扩展，ID 默认是「安装目录绝对路径」的哈希**（v0.6.5）。所以
    `release/hitomi-enhancer-0.6.4` 与 `-0.6.5` 是两个不同 ID 的扩展，两份 content script 同时跑、
    页面上两个侧栏。在 `manifest.json` 写死 `key`（= `.keys/*.pem` 的公钥 base64）即可把 ID 固定，
    换目录/换版本都是同一个扩展。运行期再加一道保险：`ensureSidebar` 发现同 id 宿主不是自己插的就让位，
    并写 `dataset.heDup`。
75. **图床失败要自动重试，不能只给「点击重试」**（v0.6.5）。hitomi 用 CDN 池，单次请求偶发落到
    坏节点就破图，刷新又能出。重试 URL 追加 `he_retry=N` 是为了绕开那一份失败的缓存条目；
    间隔递增（1.2s / 2.4s）避免把坏节点打得更坏；手动点重试要清零计数，否则用户点了也没用。
77. **词库要捆绑，但不要「捆绑了就不更新」**（v0.6.6）。`public/dict.json` 里的 `updatedAt`
    是**构建时间**，首装写入 storage 后如果直接 `return`，用户会永远停在那一版。正确做法是
    写完继续走 TTL 判断：`updatedAt` 超过 24h 就去拉新版，没超过就先用着。
78. **别把 2.76 MB 的词库塞进 `sync.json`**。那个文件每次定时同步都会整体推，混进去之后
    「改个开关」也会变成 3 MB 上传。词库放同目录的独立 `dict.json`，只在版本真的变了时才写。
    判定版本不能只比 `updatedAt` —— 两台设备分别拉过同一个 commit 时时间戳不同、内容一样，
    只比时间会来回推；所以解析时要保留上游 `head.sha` 前 12 位。
79. **缺词补拉必须限流且不阻塞**。新作品随时出现，「词库没收录」是常态；不限流就是每次翻页
    都去拉 4 MB。而机翻是「可用的译文」、词库是「更好的译文」，不能为了更好的让人等 ——
    所以 `dict-ensure` 是 fire-and-forget，这一轮该机翻就机翻，词库回来了再靠
    `storage.onChanged` 重译一遍。
81. **性别命名空间必须归到「标签」组**（v0.6.7）。`female:` / `male:` / `mixed:` / `other:`
    在站点上都挂在 `/tag/` 下，用户最常加的标签就是这些。分组时若不归到 `tag`，
    它们会被判成未知类别、从「默认只铺标签组」的视图里整体消失 —— 实测直接打挂三条
    标签管理断言（加进去看不到、页面标签栏不消失、拖拽断言取不到 chip）。
82. **站点列表页不渲染角色，但数据就在手边**。`galleryblock/<id>.html` 只有
    Series/Type/Language/Tags 四行，而 `galleries/<id>.js` 里有 `characters`。
    扩展补这一行不需要多一次请求 —— 页数功能本来就在拉同一个文件，顺手带回来即可。
    插完必须重跑上色与翻译：新 `<a>` 不会自己带 `he-fav` / `data-he-tr`。
84. **`chrome.contextMenus` 的菜单项图标取自 `manifest.icons`**（v0.6.8）。
    没有 icons 时那一项显示的是浏览器通用拼图块，用户认不出是哪个扩展 —— 补图标是功能的一部分，
    不是「美化」。图标由 `tools/make-icons.mjs` 零依赖生成（node:zlib + 自写 CRC32），
    16×16 也要生成：右键菜单用的就是最小那档。
85. **面板里的 chip 右键 ≠ 浏览器右键菜单**。前者只在我们自己的 Shadow DOM 元素上触发，
    用户在网页空白处右键根本看不到；后者是扩展级的，靠 `contextMenus.create` +
    `documentUrlPatterns` 注册，出现在页面任意位置。两件事都要做，用户说「没注册到右键菜单」
    指的多半是后者。
86. **右键不该受开关限制**。左键有歧义（移除 / 打开）才需要开关；右键只有一种语义（打开），
    绑在开关上会让用户右键看到浏览器原生菜单，以为功能没生效。
87. **列表卡封面只要定位链被改就炸**。站点靠「`.dj-img-cont` 是 300×220 绝对定位盒 + `.dj-img1/2/back`
    绝对定位锚在上面」叠出书页效果；任何一环被外部样式改成 `static`/`auto`，封面就按图片原始尺寸铺开
    并压住标题与信息表（用户截图的错位就是这个形态）。`PAGE_CSS` 里那三条加固就是钉死这条链，
    **但绝不能加 `overflow:hidden`** —— 站点有 `.dj-img-cont:has(.dj-img2:hover) > .dj-img1{right:-100px}`
    的悬停滑出，裁掉就不是原站行为了。诊断用 `documentElement.dataset.heLayoutWarn`。
88. **上游词库有两个源，html 版的 `name` 是 HTML 片段**（v0.6.9）。`EHTAG_SOURCES` 是主备关系：
    主 `db.text.json` 的 `name` 是纯文本，备 `db.html.json` 的 `name` 是
    `<p><img src="…/database-icon/pantyhose.webp" alt="裤袜图标">连裤袜</p>`。
    主源拉取失败就落到备源，旧代码直接当 textContent 插进 DOM —— 用户看到标签两侧各多一个 `<p>`。
    两道防线都要有：解析时 `stripHtml`（新数据），`ehtagLookup` 出口再剥一次
    （老缓存 / 云同步下来的脏值）—— 否则已经装好的用户必须手动更新词库才能好。
89. **标题高亮不能用标签那套等值语义**（v0.6.9）。标签 slug 是枚举值，`exprMatch` 的等值/后缀很合适；
    作品标题是一整串自由文本（`Dekapai Megane Chin Ochi Hon (Heaven Burns Red) [Digital]`），
    用户填 `heaven burns red` 必须能做**子串包含**才命中。两条路径共存：
    标签走 `applyHighlight`（`TAG_SCOPE`），标题走 `applyTitleHighlight`/`titleBlocked`（`TITLE_SCOPE`）。
    标题上色**不能用 border-left**，会把文字右挤与缩略图错位 —— 用 `box-shadow: inset 3px 0 0` 画色条。
90. **"`<a>` 才是标题锚点，不是 `h1`"**（v0.6.9）。`TITLE_SCOPE` 取
    `.gallery-content > div > h1.lillie > a` 与 `#gallery-brand > a` —— 译文 span
    （`.he-tr-title`）挂在 `h1` 里、不在 `a` 里，所以按 `a` 取文字只会拿到原文，
    正好是用户填关键字时想要的语义。
91. **"重试到成功为止"必须把状态写出来**（v0.6.9）。取消次数上限后，占位如果还写「加载失败」，
    用户看到的就是卡死。间隔 300/600/1200/2400/5000 起步快、封顶 5s，占位写「已重试 N 次」；
    真兜底只有 `resetRetries()`（换页 / 关浮层）。`<img>` 拿不到 response status，
    删掉的作品只能靠封顶间隔慢慢磨，代价可接受。
92. **热重载扩展会让已经开着的页面变成「孤儿 content script」**（v0.6.9 排查实录）。
    `chrome.runtime.reload()` 之后旧页面里的 content script 仍在跑，但 `chrome.runtime` 变 `undefined`
    （实测 `chrome.runtime.sendMessage` → `Cannot read properties of undefined`），
    依赖 `chrome.runtime.sendMessage`/storage 的代码全部静默失效 —— 表现为 verify 的阅读器断言卡住不返回。
    **跑 verify 前必须换新 profile 或至少重开页面**；判断依据是 ISOLATED world 里 `typeof chrome.runtime`。
93. **`--pack-extension` 一次只出一个 crx，且会往 dist 里塞 `_metadata/`**（v0.6.9）。
    打完包要删掉 `dist/_metadata`，否则它会跟着进 zip / release 目录（浏览器生成的索引规则缓存，
    不该入库也不该分发）。CRX3 头里的公钥与 `manifest.key` 是同一份 DER（偏移 6 处即可对上），
    所以「加 key 后 id 稳定」可以直接用 `header.indexOf(der)` 验证，不必解 protobuf。
94. **总页数不能只扫底部那条页码条**（v0.6.10）。站点分两批画页码：实测 `document_start` 打点
    t≈272ms 时只有 `1,2,3`，t≈1482ms 才补成 `1,2,3,...,7908`。而 `syncPager()` 会**重写底部那条**，
    于是「在 272–1482ms 之间读过一次」就把 3 当成总页数写进 DOM，下一次再读到的就是我们自己写的
    `1,2,3` —— **自锁成「总共 3 页」**，`loadNext()` 立刻判 `page + loadedPages >= total`，
    第 3 页就报「已经是最后一页」（用户看到的「加载三页就到底」）。三条防法一起上才稳：
    ① `totalPages()` 扫**所有** `.page-container ul`（顶部 `.page-top` 我们从不改，是真值来源）；
    ② 结果单调只增不减（`knownTotal`），换页时才重置；
    ③ 快照只在页码条「看起来画完了」才存（有 `...` 或已有 page>=3 链接），
       且要排除「等于我们自己刚写入的那份」（`ourPagerHtml`）。
 95. **失效的 CDP 会话不会报错，只会静默不返回**（v0.6.11 排查实录）。扩展上下文取自页面里那个
     隐藏 iframe（`#hitomi-enhancer-worker` → `chrome-extension://<id>/worker.html`），而
     **页面导航会把它销毁重建**。在旧的 WebSocket 会话上 `Runtime.evaluate` 既不打 error 也不回
     result，连 15s 超时都不触发 —— `verify.mjs` 表现为「跑到标签管理段就再无一行输出」，600s
     被外层杀掉。修法是不缓存连接、每次按 target id 判断要不要重新 attach（`hlEval`），
     收尾也只关最后一次的连接。同一现象在 `setSeamlessCfg` 里早就绕过一次，别再往复用缓存的方向写。
96. **PowerShell 5.1 读无 BOM 的 `.ps1` 会按 ANSI(GBK) 解码**（v0.6.12 排查实录）。
    脚本里只要有中文路径（本项目仓库就叫 `hitomi扩展`），`--load-extension=…\hitomi扩展\dist`
    就会被解成乱码，浏览器找不到目录 → 窗口标题显示「无法加载该扩展。」，而
    `--remote-debugging-port` 也一并失效（`DevToolsActivePort` 不生成、9444 端口不监听），
    表现为「明明启动了进程，CDP 却一直 ECONNREFUSED」。两个修法任选：把 `.ps1` 存成 **UTF-8 with BOM**，
    或先用 `Copy-Item` 把 `dist` 复制到纯 ASCII 路径（如 `C:\he-dist`）再用它启动。
    判断依据：`Get-Process msedge | Where MainWindowHandle -ne 0` 里出现标题「无法加载该扩展。」。
97. **新开的 `chrome-extension://` 标签会抢走窗口激活态**（v0.6.12）。它一开，被测的 hitomi 页
    `document.visibilityState` 就变 `hidden`，页内 `setTimeout` 被节流到每分钟一次 ——
    响应式与阅读浮层那几条断言随之假红，而 `Page.bringToFront` 和 user32 `SetForegroundWindow`
    都救不回来。正确做法是用 `Emulation.setFocusEmulationEnabled({enabled:true})`（verify 已加在
    attach 之后），或干脆不新开标签：读扩展 storage 改成连 Service Worker target。
98. **`cmd //c <批次文件>` 不认相对路径**（v0.7.0）。从 Git Bash 传进去的 cwd 是 UTF-8 编码的
    中文路径（仓库名就叫「hitomi扩展」），cmd 按 ANSI 代码页解释后找不到脚本，报
    「'xxx.cmd' 不是内部或外部命令」。批次文件放纯 ASCII 路径（`C:\he-dist\start.cmd`）再调用即可。
    这也是本仓库起调试实例的推荐做法：dist 复制到 `C:\he-dist`，脚本也放那里，一次绕开两个坑。
99. **切总开关会删掉页内 `worker.html` iframe**（v0.7.0 写断言时踩到）。任何挂在那个 iframe 上的
    CDP 会话都会静默失效，之后的 `Runtime.evaluate` 永不 resolve —— 表现为 verify 挂到超时，
    而日志停在最后一条 PASS 上。要用 `worker.html` 会话就别在同一段切总开关；
    或像 verify 现在这样，把总开关用例挪到所有页内断言之后、单开一个 popup target 来跑。
100. **断言里不要写英文原文**（v0.7.0）。面板文案会被翻译流程改写成中文，
    `sitNavLinks.indexOf('Languages') >= 0` 这种断言等于把「翻译开着」判成失败。
    要验的是结构（条数、非空、`display`、几何），不是具体文案。
101. **`--pack-extension` 在 crx 被占用时静默不产出**（v0.7.0）。调试实例还开着就打包，只打印一行
    「无法替换 crx 文件。请检查该文件是否正在使用中」，然后**什么文件都不生成** ——
    很容易被误读成「打包成功了、文件在别处」。正确顺序：先用 CDP 发 `Browser.close` 关掉调试实例，
    再打包。
102. **本机没有 `zip` CLI，PowerShell 5.1 也被禁用**（v0.7.0）。`Compress-Archive` 那条老路子走不通，
    改用仓库自带的 `tools/make-zip.cjs`（Node zlib 手写 local header + central directory）。
    它输出**平铺结构**（`manifest.json` 在根、无外层目录）—— 带外层目录的 zip Chrome 装不上。
    顺带：`.mjs` 里不能用 `require`，所以这个工具写成 `.cjs`。
103. **顶栏色块不能被 flex 撑高**（v0.7.1）。原站的 `.navbar` 是写死 `height:40px` 的深蓝色块，
    搜索区 `.header-table` 虽然 DOM 上是它的子节点，却靠 `float:right` + 自身 40px 高度
    **溢出到色块外面**（实测 `.navbar` rect 高 40、`scrollHeight` 80，`.header-table` 的 `top=40`）。
    也就是说「原版顶栏本来就不包搜索框」。v0.7.0 把 `.navbar` 改成 `display:flex` 去排第二行，
    色块随之被撑到 82px，手机上一整块深蓝压住搜索框 —— 这是用户报的那个 bug。
    正确写法：`.navbar` 保持 `block` + 40px 不动，只给 `.header-table` 加
    `float:none;clear:both;display:block;width:auto`，让它落到两个 float 之下、整宽铺开，
    同时**仍然留在 .navbar 内部溢出**，于是色块只画第一行。
104. **页面 hidden 时 `resize` 根本不派发**（v0.7.1）。verify 中途只要有一次新开标签
    （扩展页 / popup 用例 / 站点自己弹的窗口）抢走激活态，被测页就变成 `hidden`，
    此后 `Emulation.setDeviceMetricsOverride` 改了宽度也**不会触发 resize** ——
    `applyResponsiveLayout()` 不跑，`he-compact-nav` / `he-fluid` 停在上一档，
    断言读到的几何全是旧宽度的，表现为「921px 收拢态断言莫名失败、单跑却通过」。
    修法：`setWidth()` 每次先发 `Page.bringToFront` + `Emulation.setFocusEmulationEnabled`。
    另外 `Browser.getWindowForTarget` 对 `edge://sync-confirmation-dialog/` 这类特殊窗口
    一律返回 `Browser window not found`，别拿它判断「浏览器窗口多大」。

105. **批量压注释不能按宽度硬截断**（v0.7.2）。全仓注释从 2841 行压到 1899 行是一次性脚本干的，
    头几版规则「取首句 + 按最大宽度截断」直接切坏了句子 —— 产出过 `但 logo(≈114) + nav(≈470` 这种
    断在括号中间的、以及 `面板按 URL 解析 slug 即可，；面板…` 这种双标点残句。可用的规则是：
    ①**绝不从句子中间切**，拼不下就退回只留主题句（或拆成「主题行 / 为什么行」两行）；
    ②`- `/`1. ` 开头的列表型注释整块跳过；③多段拼接时前一段若不以句末标点收尾，补一个「；」再接；
    ④模板字符串内部按 backtick 奇偶跳过；⑤括号未闭合就退回最后一个左括号之前。
    改完必须证明「只动了注释」：对 `git diff` 里每个文件用 esbuild `transformSync(minify:true)` 分别编译
    HEAD 版与工作区版，两边产出字符串相等即逐字节等价。注意要用 `minify:true` 而不是 `format:'esm'`+去空行，
    后者会把字符串里的行内空白算成差异（会误报 5 个文件）。另外别在 `node -e` / heredoc 里写带反斜杠的正则，
    反斜杠会被 shell 吃掉导致 `SyntaxError: Expected ';', '}' or <eof>` —— 把脚本写成 `.cjs` 文件再跑。

106. **列表页 nozomi 地址只有一种 `popular` 插入形态**（v0.7.3）。站点的 `galleryblock.js:fetch_nozomi()`
     只做一件事：把 filepath 按 `/` 切开，**若第 2 段等于 `popular` 就摘掉并记住**，剩下的两段才是 area 与 tag；
     拼地址时是 `/area/popular?/tag-language.nozomi`。v0.7.2 之前把它当成 `/area/orderby/orderbykey/tag-lang`，
     于是 `/popular/today-all` 拼出 `/popular/popular/today/today-all.nozomi` → CDN 404 →
     浏览器按 CORS 报错 → 页内只有一句 `无缝加载失败 TypeError: Failed to fetch`。
     **这个报错跟「地址拼错」没有任何表面联系**，别顺着 CORS 去查权限。
     真值：`/popular/today-all`、`/index-chinese`、`/tag/female:yuri-chinese`（真冒号，不是 %3A）都 206。
     `/date/<日期>-all` 现在 CDN 一律 404，**站点自己发同一个请求也 404**，不是扩展的锅。

107. **verify 里「第一个 background.js」可能不是本扩展**（v0.7.3）。调试实例上还装着别的扩展
     （VPN 检测、下载器、Comic++…），它们的 Service Worker 也叫 `background.js`。
     `extPageConn()` 当年按 `url.includes('background.js')` 找，会连到别人的扩展上：
     `chrome.runtime.id` 拿到别人的 ID → `Target.createTarget` 开出**别人的** `popup.html` →
     断言只报一句「popup 没挂上 DOM」，看着像自己的 popup 渲染坏了。
     正确做法：用本扩展独有的 `worker.html`（页内 iframe）反解 ID，之后一律按
     `chrome-extension://<id>/background.js` 精确匹配；attach 后还要用 `location.href` 复核一次。

108. **Range 416 是「数据到头」，不是错误**（v0.7.3）。画师页 `/artist/kaneko-all.html` 只收录 6 个作品，
     第 2 页的 `Range: bytes=100-199` 直接返回 416（起点越过文件末尾）。
     旧代码把任何非 200/206 都当失败，于是 `dataset.heSeamless='error'`、界面显示「无缝加载失败」，
     而真实状态是「这个列表就这么多，已经到底了」。修法：416 直接返回空数组，走已有的 `end` 分支。

109. **选择器命中 ≠ 语义相同：分页条就长在缩略图容器里**（v0.7.4）。大图集详情页的缩略图网格是分页的，
     DOM 是 `div.gallery-preview.lillie > div.simplePagerContainer > ul.simplePagerNav > li > a[href="#2"][rel="2"]` ——
     分页条**在 `.gallery-preview` 内部**，于是被入口选择器的 `.gallery-preview a` 命中。
     点击被捕获后走 `entryStartIndex()`：`closest('ul')` 抓到分页条那个 `<ul>`，下标是 1，
     于是「开阅读浮层并跳到第 2 页」—— 用户看到的是「点页码 2 直接跳进滚动阅读的第二页」。
     **这类回归特别隐蔽**：入口先 `preventDefault + stopPropagation`，站点自己的处理根本不执行，
     所以既没有报错也没有跳走，只有「点了没按预期」这一句用户描述。
     修法：`isPagerAnchor()` 判两条 —— 在分页控件里，或 href 是纯锚点且内部无 `<img>`
     （真缩略图链接是 `/reader/<id>.html#N` 且带图）。连带把 `data-he-reader-hooked` 也不标在分页条上，
     否则它还会拿到 `progress` 光标。

110. **隐藏说明文字必须把「静态说明」和「动态文案」分开**（v0.7.4）。三处 UI 里 `.hint` 同时承担两种角色：
     功能解释（「0 表示不限…」）和状态反馈（`subsMsg` / `dictMsg` / `lastError` / 「暂无记录」）。
     一刀切 `display:none` 会把「同步失败」「下载失败」一起藏掉，用户只会觉得扩展坏了。
     做法：给静态说明加第二类名 `.hint-desc`，CSS 只藏这一类（`.no-hints .hint-desc{display:none}`）；
     动态文案保持原样。入口开关是 `ui.showHints`（默认开），三处 UI 共用同一份 settings，
     所以关一次就全关。

111. **CSS 里不能写 `//` 注释：它会把后面的 `:root` 变量块一起吞掉**（v0.7.5）。v0.7.2 瘦身注释时
     把 `popup.css` / `panel.css` 里几段 `/* */` 改成了 `//`。CSS 没有行注释，解析器把这行当选择器，
     于是紧随其后的 `:root { --he-*: … }` 整块被当成坏规则丢弃 —— 后面所有 `var(--he-ok)` 变成
     **invalid at computed-value time**，等价于 `unset`。表现是两层叠加的怪象：
     ① 开关轨道背景变 `transparent`（打开态被 `.sw.on{background:var(--he-ok)}` 覆盖成透明），
     白底上只剩一个白色圆点，用户报「工具栏面板的开关按钮看不清」；
     ② 其余依赖变量的 padding/border 全部失效，popup 文档 `scrollWidth` 从 320 涨到 1898，出横向滚动条。
     **esbuild 对这种写法一声不响**，构建、typecheck、单测全绿，只有真的渲染出来才看得到。
     判据：`getComputedStyle(document.documentElement).getPropertyValue('--he-ok')` 必须非空；
     verify 里那条「工具栏面板的开关与设置面板同色，且没有横向溢出」就是守这个。

112. **`chrome.runtime.openOptionsPage()` 会「静默成功」**（v0.7.5）。它不抛错、返回的 Promise 正常
     resolve，但**在没有窗口上下文时（SW 被消息唤醒、用户当时没聚焦任何窗口）什么都没打开** ——
     于是「打开设置页」按钮点了像没反应，而且日志里一条错误都没有。可靠做法是把发起页的
     `sender.tab.windowId` 传到 SW，用 `chrome.tabs.create({ url, active: true, windowId })` 开，
     再把 tabId 记进 `chrome.storage.session`，下次点先 `tabs.update(active)` 复用同一个标签。
     `openOptionsPage()` 只留作最后兜底。

113. **反转义与剥标签的顺序反了，`<p>` 就留在了页面上**（v0.7.6）。上游 `db.html.json` 的
     `name` 同时存在两种形态：字面 `<p>女性</p>` 和转义 `&lt;p&gt;女性&lt;/p&gt;`。
     v0.6.9 的 `stripHtml` 写成「先 `/<[^>]*>/g` 剥标签、后反转义」——转义形态在剥标签那一步
     还没有字面 `<`，标签原样留下，反转义之后才变成 `<p>女性</p>` 直接进 DOM。
     用户报的「标签两侧出现 `<p>`」就是这个，不是词库脏。
     修法：反转义 → 剥标签，绕两圈；`&amp;` 放到最后一步（否则 `&amp;lt;` 会被二次解成 `<`）。
     判据：`stripHtml('&lt;p&gt;女性&lt;/p&gt;') === '女性'`。

114. **机翻缓存是云同步搬来搬去的老数据，出口必须再剥一次**（v0.7.6）。词库干净不代表页面干净：
     `translateCache` / `autoTags` 里的译文存进 `chrome.storage` 又经云同步下发，老版本写进去的
     脏值会一直活着，且不会因为升级而消失（没有迁移逻辑）。三处出口统一走 `sanitizeText()`：
     `tagLabelOf` 的 auto 兜底、详情页标签的 `autoTags` 命中、`cache[...]` 机翻命中。
     不迁数据、只守出口 —— 脏值被剥掉，下次重新翻译时自然被覆盖。

115. **手机断点下卡片几何按「一行标题」硬算**（v0.7.6）。站点 ≤768px 把封面 `.dj-img-cont`
     绝对定位到卡片顶部 60px，再用 `.dj-content{padding-top:240px}` 给它让位；60px 正好 =
     `h1` 一行（32px）+ 作者行（25px）。扩展让标题换行、再加一行译文后 `h1` 涨到 79~143px，
     封面照旧停在 60px → 压标题、压作者行（390px 前六张卡分别压 49/53/58/113/49/58px）。
     修法：≤768px 卡片 `display:flex;flex-direction:column`，`order` 1/2/3/4 排成
     「标题 → 作者行 → 封面 → 信息表」，`.dj-content{padding-top:0}`。
     **不能只把封面改成 relative**：DOM 里封面是 `a.lillie` 的第一个子节点，直接流式它跑到标题上面。
     判据：每张卡 `max(h1.bottom, artist.bottom) <= cover.top` 且 `cover.bottom <= table.top`。

116. **同一个 `--user-data-dir` 第二次启动，`--load-extension` 可能整体不加载**（v0.7.6）。
     现象：页面里没有 `he-*` 类、`dataset.heGuard` 为空、`chrome-extension://<id>/options.html`
     打开后 `chrome.runtime` 是 `undefined`，但端口和页面都正常，控制台一条错都没有。
     换一个全新的 `%TEMP%\he-cleanN` 立刻恢复。所以量几何前必须先自证扩展在跑
     （`document.documentElement.className` 里有 `he-`），否则量到的是原站几何，
     看着「一切正常」其实扩展根本没加载 —— 这一轮就先栽在这上面。
117. **`WeakSet` 记「已挂载」在 Vue 重渲染的页面上等于永久失效**（v0.7.7）。
     DLsite 详情区是 Vue 渲染的，属性面板一变整块重建，插进去的按钮跟着消失，而 WeakSet 里
     那个旧元素还占着位置 → 判定「已挂」直接跳过，于是首屏 2 个按钮变成 0 个且再也不回来。
     改成就地查 DOM（`anchor.nextElementSibling?.classList.contains(BTN_CLASS)`）+ 幂等挂载。
118. **MutationObserver「挂上就断开」在动态渲染页上等于只挂一次**（v0.7.7）。要一直观察，
     并用 `requestAnimationFrame` 合并同帧内的多次变动，否则 DOM 一忙就掉帧。
119. **每帧补挂会把解析结论覆盖掉**（v0.7.7）。点击后写进 `dataset.heBridge` 的
     `dict` / `tagindex` / `miss` 是排障唯一线索，`paint()` 每帧都写 `fields:N` 就把它抹了。
     写入加守卫：只在还没有结论、或上次写的也只是 `fields:` 时才改写。
120. **收下单元格里所有 `<a>` 会把 UI 按钮当数据**（v0.7.7）。DLsite 作者那格里有
     「フォローする」（关注），当人名去查必然 miss 还白占一个按钮位。按链接形态白名单筛：
     社团 `a[href*="/maker_id/"]` / `a[href*="circle/profile"]`，
     作者 `a[href*="keyword_creater"]` / `a[href*="creators"]`；有链接但都不匹配时宁可不收。
121. **云同步凭据键名不隔离，会跨后端互相刷掉一次性的 `refresh_token`**（v0.7.7）。
     百度网盘的 `refresh_token` 用一次就换新，OneDrive 若也用无前缀的 `refreshToken` 键，
     两个后端就会互相覆盖 → 其中一个永久失效。必须按后端加前缀
     （`baidu*` / `onedrive*` / `gdrive*` / `webdav*`），只共用 `oauthVerifier/oauthState/oauthBackend`。
122. **分页库的外壳不是页码条，把它算进「分页条」会让整片缩略图失去接管**（v0.7.8）。
     站点详情页的 `.simplePagerContainer` 是 pagination.min.js 给**整个缩略图网格**套的外壳，
     `ul.simplePagerNav`（真页码条）与 `ul.thumbnail-list`（缩略图）都是它的子节点；
     `.simplePagerPage1/2/3…` 表示「第几组缩略图」，也不是页码条。
     `isPagerAnchor` 只认 `.simplePagerNav, .pagination, .pager` 这三个真页码条容器。
     写宽了的表现：详情页**所有**缩略图都不写 `data-he-reader-hooked`、点击也不被拦，
     **手机上点缩略图就直接进站点原生 `/reader/` 页**（桌面上不容易暴露，鼠标点击常被别处接管）。

123. **WEBP/AVIF 直传 vivo 只会得到 `code=10000`，且不带任何 message**（v0.8.1）。
     后端只吃 JPEG，而 hitomi 下发的就是 WEBP/AVIF。**即使不缩放也必须重编码**
     （`prepare()` 里只有「scale>=1 且原本就是 jpeg」才允许直传）。
     报错信息是空的，所以最初一直表现为「扩展里翻不出来但服务端没报错」，排查成本极高。
124. **换 `src` 前不先 decode，每张都会闪一帧空白**（v0.8.1）。
     直接给 `img.src` 赋一个新 blob URL，浏览器先清旧位图再异步解码新位图，实测 8–25 ms 空白
     （11 张连换 = 连闪 11 次，用户说的「翻译初期卡顿」）。先把 objectURL 灌进**游离** `Image`
     并等 decode 完（`decoding='sync'`，async 等于没解），再赋给真正的 `img`。
     另：换过的图 `naturalWidth` 变成译文图宽度，写 `sizes[]` / `--he-nat-w` 前要判 `dataset.trans !== '1'`，
     否则后续页的占位高度会跟着错、滚动时整列重排。
125. **`translate-image` 从 worker 自己发消息不会回环**（v0.8.1）。
     该路由的监听器就在 worker.html 这个 iframe 里，从同一上下文 `chrome.runtime.sendMessage`
     只会拿到 `undefined`（SW 也不回环自身的 onMessage）。断言里必须从 SW 发（`extEval`）。
     同理 `chrome.runtime.getManifest()` 在页面主世界 / content 隔离世界都是 `undefined`。
126. **面板开关的「开」在内部 `<input type=checkbox>`.checked 上，不在 `.sw` 的类名里**（v0.8.1）。
     `Toggle` 渲染的是 `<label class="sw"><input type="checkbox"><i/></label>`，
     `.sw` 永远只有 `sw` 一个类。断言「点了开关真的写进 settings」必须读 `box.checked`
     并回 worker.html 读一次 storage，只看类名会得到永久 false。
127. **真机上手机会把详情页标题压成竖条，本机怎么扫都复现不出来**（v0.8.2）。
     现象：`#gallery-brand` 里「(N) 页数徽章 / 原标题 / 中文译文」三段并排成三列窄条。
     站点 CSS（`gallery.css` 的 `.gallery h1`）和 UA 样式里都**没有** flex/grid/writing-mode，
     CDP `CSS.getMatchedStylesForNode` 在 300–800px 扫描下来 `display` 一直是 `block`；
     但手工把 `h1.style.display='flex'` 一设，就能**逐像素复现**用户截图。
     结论是不去追那条规则（可能是别的扩展或站点 A/B），直接写防御样式：
     `#gallery-brand{display:block !important}` + 子项 `a`/`.he-detail-pages` 走 `inline`、
     `.he-tr-title` 走 `block`，保证「徽章 → 原题 → 译文」纵向三段。
     教训：拿不到真机时就按「最坏情况也会被压扁」写 `!important`，比赌站点不会加规则便宜。
128. **页数区间过滤曾经整条挂在「显示页数」开关上**（v0.8.3）。
     `filter.ts` 的 `keepCard()` 判区间只读 `card.dataset.hePages`，而这个字段由
     `enhance.ts` 的 `observePages()` 抓 `fetch-pages` 回填 —— 它原来只跟 `enhance.showPages` 走，
     关掉徽章就 `disconnect` 返回，一张卡都不抓。于是「关显示页数 + 开页数区间」时
     `dataset.hePages` 全空、区间判定被整段跳过，用户看到的是「我开了页数筛选但没生效」，
     界面上还没有任何提示。
     修法是把两件事解耦：`observePages(root, on, needPages)` 的第三参数由
     `settings.filter.minPages > 0 || settings.filter.maxPages > 0` 传进来，只要其中之一成立就抓页数；
     徽章本身仍严格跟 `on` 走（关掉时还要把已插的 `.he-pages` 撤掉，否则看起来像开关坏了）。
     教训：**展示开关不能顺手当数据开关**。凡是「某字段既用来显示、又是别的模块的数据源」，
     抓取条件就得写成「任一需求方要」而不是「当前这个开关开」。
129. **扩展发起的 fetch 会带 `Origin: chrome-extension://…`，被 Index-Translate 直接 412**（v0.8.4）。
     bilibili 的免费端点对扩展来源返回 **412 Precondition Failed + 一页 HTML**（不是 JSON），
     连 OPTIONS 预检也是 412。实测对照：curl 无 Origin → 200、`Origin: https://hitomi.la` → 200、
     `Origin: chrome-extension://<id>` → 412。所以必须用 **DNR `modifyHeaders` 把 Origin 改写成站点来源**
     （`src/background/index.ts` 的 `INDEX_ORIGIN_RULE`，id=2，不跟随总开关）。
     注意 `requestDomains` 要写目标域名（`index-translate.bilibili.com`），写错成页面域名规则不会命中。
     另一个坑：这个 412 的响应体是 HTML，直接 `res.json()` 只会报 `Unexpected token '<'`，
     看不到 412 本身 —— 排障时先 `res.text()` 打一眼状态码与响应头。
130. **`slice(0, N)` 写在过滤之前，会让「后面追加的东西」永远轮不到**（v0.8.5）。
     `translateTitles` 原来是 `querySelectorAll('.gallery-content h1.lillie').slice(0, 15)` 再过滤已处理的。
     无缝加载追加的卡片排在文档**末尾**（第 26 张起），永远落在那个 15 张的窗口外 ——
     现象就是「第一页翻译了，往下滚出来的都不翻译」。
     修法：先 `filter` 掉已处理的，再 `slice(0, N)`。凡是想「限流但别漏」的地方都该按这个顺序写。
131. **追加的卡片带着 `loading="lazy"`，天然落在视口外就永远不加载**（v0.8.5）。
     无缝加载插进来的卡片是用户滚到页底那一刻才出现的，位置在视口下方；
     保留原生懒加载时浏览器要等它们接近视口才发请求，用户看到的是一排深色占位块
     （`.dj-img1` 的 `background-color: #272733`）—— 表现就是「无缝加载出来的预览图没加载出来」。
     修法：flip `data-src` 的同时把 `img.loading` 设成 `'eager'`。追加量有上限（一次 25 张、最多 cap 页），
     不会把流量打爆。
132. **galleryblock 片段里的图指向 `//tn.hitomi.la/`，那个域已经不可用**（v0.8.6）。
     站点自己在 `common.js:rewrite_tn_paths()` 里把它们改到 `tn.gold-usergeneratedcontent.net`，
     我们直接插片段就漏了这一步 —— 表现是「追加出来的卡片预览图一片空白，但 DOM 里 `src` 都有值」。
     另一个连带的坑：`cdnDomain()` 原来**先看图片**再找脚本，于是拿到的就是 `tn.*` 而不是
     `ltn.*`，拼出来的 galleryblock 地址也跟着歪。正确顺序是**脚本主机优先**（`ltn.*` 才是
     galleryblock / nozomi 的真实来源），图片主机只作兜底。
133. **一条用例改了全局设置不复原，会让后面那条假失败**（v0.8.6）。
     「中文作品跳过」那条把 `translate.imageMaxEdge` 压到 512（为了跑得快），
     紧接着的「日文作品换图」就沿用 512 —— 小长边下 vivo 会拒掉部分页面，
     现象是「一张都没换」，看起来像功能坏了。两条用例各用各的尺寸、谁先跑都一样才对。
134. **重过滤改了 DOM，却没把结果回写给面板，用户看到的就是「筛选没生效」**（v0.8.7）。
     页数是异步回填的：`enhance.setBadge()` 写完 `dataset.hePages` 会调 `filter.scheduleRefilter()`
     再跑一次 `applyFilter()`，卡片确实按区间藏了 —— 但那次调用的 `ApplyResult` **没有回写**
     `index.tsx` 的 `stats`，于是面板一直显示首轮的「显示 25 / 25」。
     用户看到「统计说全显示」，自然会判断「页数筛选不生效」，而实际是数字没刷新。
     修法：`filter.ts` 加 `setRefilterListener()`，`scheduleRefilter()` 把结果回调出去，
     `index.tsx` 更新 `stats` + `paint()` + `maybeAutoNext()`。
     教训：**绕过主流程直接改 DOM 的旁路，必须把结果交回主流程**，否则状态分叉，
     而分叉的表现往往被误判成「功能没生效」——比功能真坏了更难查。

## 调试工具

```bash
node tools/cdp.mjs targets               # 列出页面
node tools/cdp.mjs nav <url>             # 导航
node tools/cdp.mjs eval "expr"           # 页面上下文执行
node tools/cdp.mjs sw                    # 列出扩展 Service Worker
node tools/cdp.mjs eval-sw "expr"        # 在扩展 SW 内执行（需 CDP_EXT=<扩展ID>）
node tools/cdp.mjs load-ext <绝对路径>    # 加载未打包扩展（绕开 --load-extension 限制）
node tools/e2e.mjs 390 844 <url>         # 单会话视口 + 导航 + 断言（E2E_EXPR）
node tools/layout-probe.mjs [url]        # 13 个宽度下的顶栏 / 容器几何与溢出检查
node tools/make-zip.cjs <源目录> <输出>   # 零依赖 ZIP（平铺结构，manifest.json 在根）
```

启动调试实例：

```bash
msedge --remote-debugging-port=9333 \
  --remote-debugging-address=127.0.0.1 \
  --user-data-dir='C:\path\profile' \
  --disable-extensions-except='D:\path\to\dist' \
  --load-extension='D:\path\to\dist' \
  --no-first-run --disable-gpu about:blank
# 或者启动后用 tools/cdp.mjs load-ext 载入 dist/
```

> **Edge 156 起 `--load-extension` 已失效**（带它启动后扩展列表为空，与 Chrome 137+ 同）。
> 实测可行的组合是再补两个开关：
> `--enable-unsafe-extension-debugging --disable-features=DisableLoadExtensionCommandLineSwitch`。
> 加上之后 `node tools/cdp.mjs sw` 才能看到本扩展的 `background.js`。
> 若还是空的，用 `node tools/cdp.mjs load-ext "D:\...\dist"`（返回 `{"ok":true,"id":"apfdbip..."}`）补载，
> 然后 `chrome.runtime.reload()` 再刷新页面。

**读扩展自己的 storage（`settings` / `sync:meta` / `ehtag:dict`）只能用扩展上下文**：
`page` 里 `chrome.storage` 是 `undefined`；而解压加载的扩展在 CDP 里**没有 service_worker target**，
`cdp.mjs eval-sw` 也找不到上下文。可行做法是连页面里那个隐藏 iframe
（`chrome-extension://<id>/worker.html`）的 target，直接 `Runtime.evaluate`。
