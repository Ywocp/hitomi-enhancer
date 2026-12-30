import { DEFAULT_THEME, type ThemeSettings } from './theme';

/** content 与 MAIN world 探针之间的通道名 */
export const CHANNEL = 'hitomi-enhancer';

export interface DownloadFile {
  name: string;
  url: string;
  hash?: string;
  /** 原图宽高（来自 `galleries/<id>.js` 的 files[]）。阅读器用它写 aspect-ratio 占位，
   *  否则「以宽度为准」时图片到位前后高度从 200px 跳到 1000px+，滚动中出现断层。 */
  width?: number;
  height?: number;
}

export interface GalleryData {
  galleryid: number;
  title: string;
  originalTitle?: string;
  artists: string[];
  groups?: string[];
  /** hitomi 的语言 tag（galleryinfo.language），英文小写名如 japanese / chinese / not-applicable。
   *  图片翻译靠它决定 from 参数 —— vivo 传错语种会把原文原样返回（见 shared/langmap.ts）。
   *  老版本探针不带这个字段，所以是可选的。 */
  language?: string;
  fileCount: number;
  files: DownloadFile[];
  filesAvif: DownloadFile[];
}

/** 索引桥接的候选（v0.8.0）。四级串联解析器的输出单元，见 `shared/resolve.ts`。 */
export interface BridgeCandidate {
  /** hitomi 的 romaji slug，例如 `tiler` / `tanuki soft` */
  slug: string;
  /** 该 slug 在 hitomi 上的作品数（tagindex 给的 count；dict 命中时为 0，表示未知） */
  count: number;
  /** 命名空间：artist / group / parody（站点叫 series）/ character / tag */
  ns: string;
  /** 给出这条候选的层级，面板据此解释「为什么是这个结果」 */
  from: BridgeLevel;
}

/** 四级串联解析器命中的层级 */
export type BridgeLevel = 'dict' | 'translit' | 'tagindex' | 'miss';

/** 一次桥接解析的完整结果（含解析链，面板展开时逐级显示） */
export interface BridgeResolve {
  /** 站点页面上读到的原始名字（日文） */
  name: string;
  /** 归一化后的查表键（小写 + 全角转半角 + 片假名转平假名 + 去空白标点） */
  key: string;
  /** L2 假名转写得到的 romaji 前缀；汉字会在这一步丢掉，所以只当前缀用 */
  romaji: string;
  candidates: BridgeCandidate[];
  /** 四级里最终给出结果的层级；'miss' = 全部未命中（不硬猜） */
  level: BridgeLevel;
}

/** 站点侧解析出的一个「待桥接字段」（社团名 / 作者名） */
export interface BridgeField {
  /** 站点上显示的名字 */
  name: string;
  /** 这个字段在站点上属于什么：社团 → group，作者/插画 → artist */
  ns: string;
  /** 站点侧的稳定 id（DLsite 的 maker_id / FANZA 的 creator uuid），用作缓存键 */
  siteKey?: string;
}

export interface PageStats {
  total: number;
  visible: number;
  types: Record<string, number>;
  languages: Record<string, number>;
}

// 当前页面出现的一个标签，供面板「页面标签栏」渲染。
// 由 content 侧扫描 DOM 得出（面板不直接碰 DOM），slug 是 `SLUG_RE` 抓到的裸名（`female:apron` 会剥成 `apron`），与手输 / 拾取写入的格式一致。
export interface PageTag {
  slug: string;
  /** 已翻译的展示文本；词库没命中时等于 slug */
  label: string;
  /** tag / artist / series / character / group / circle / language / type */
  kind: string;
  /** 在本页出现的次数（列表页用于排序，详情页恒为 1） */
  count: number;
  /** 当前详情作品本身的画师或社团（不含相关作品）。 */
  currentCredit?: boolean;
}

/** hitomi 的 6 种作品类型，对应列表项 class */
export const GALLERY_TYPES = [
  { key: 'dj', label: '同人志', en: 'Doujinshi' },
  { key: 'manga', label: '漫画', en: 'Manga' },
  { key: 'acg', label: '画师CG', en: 'Artist CG' },
  { key: 'cg', label: '游戏CG', en: 'Game CG' },
  { key: 'imageset', label: '图集', en: 'Image Set' },
  { key: 'anime', label: '动画', en: 'Anime' },
] as const;

/** 与 /index-{lang}.html 的 lang 段一致；label 为中文译名，key 为站点 slug（不可改） */
export const LANGUAGES = [
  { key: 'chinese', label: '中文' },
  { key: 'japanese', label: '日本語' },
  { key: 'english', label: 'English' },
  { key: 'korean', label: '한국어' },
  { key: 'not-applicable', label: '无语言' },
  { key: 'albanian', label: '阿尔巴尼亚语' },
  { key: 'arabic', label: '阿拉伯语' },
  { key: 'bulgarian', label: '保加利亚语' },
  { key: 'catalan', label: '加泰罗尼亚语' },
  { key: 'cebuano', label: '宿务语' },
  { key: 'czech', label: '捷克语' },
  { key: 'danish', label: '丹麦语' },
  { key: 'dutch', label: '荷兰语' },
  { key: 'esperanto', label: '世界语' },
  { key: 'estonian', label: '爱沙尼亚语' },
  { key: 'finnish', label: '芬兰语' },
  { key: 'french', label: '法语' },
  { key: 'german', label: '德语' },
  { key: 'greek', label: '希腊语' },
  { key: 'hebrew', label: '希伯来语' },
  { key: 'hungarian', label: '匈牙利语' },
  { key: 'indonesian', label: '印尼语' },
  { key: 'italian', label: '意大利语' },
  { key: 'latin', label: '拉丁语' },
  { key: 'mongolian', label: '蒙古语' },
  { key: 'norwegian', label: '挪威语' },
  { key: 'persian', label: '波斯语' },
  { key: 'polish', label: '波兰语' },
  { key: 'portuguese', label: '葡萄牙语' },
  { key: 'romanian', label: '罗马尼亚语' },
  { key: 'russian', label: '俄语' },
  { key: 'slovak', label: '斯洛伐克语' },
  { key: 'spanish', label: '西班牙语' },
  { key: 'swedish', label: '瑞典语' },
  { key: 'tagalog', label: '他加禄语' },
  { key: 'thai', label: '泰语' },
  { key: 'turkish', label: '土耳其语' },
  { key: 'ukrainian', label: '乌克兰语' },
  { key: 'unspecified', label: '未指定' },
  { key: 'vietnamese', label: '越南语' },
] as const;

export interface Settings {
  /** 扩展总开关。关闭后页内增强、下载按钮、翻译、广告拦截全部停用；由工具栏点击扩展图标切换（chrome.action.onClicked），也可在面板配置页切换。 */
  enabled: boolean;
  filter: {
    enabled: boolean;
    /** 空数组 = 不限制 */
    types: string[];
    languages: string[];
    /** 0 = 不限。全局默认区间，类型没单独设置时用它 */
    minPages: number;
    maxPages: number;
    /** 按作品类型覆盖上面的全局区间。键是 GALLERY_TYPES 的 key（dj/manga/acg/cg/imageset/anime），
     *  值是 {min,max}；某项缺省或为 0 表示沿用全局。用途：同人志只留 ≤10 页、CG 只留 ≤100 页。 */
    pagesByType: Record<string, { min: number; max: number }>;
    // @deprecated v0.5.0 起改用 `highlight.blocked`（标签语义统一收进高亮页）。
    // 旧值会在加载时一次性迁移过去，之后这里恒为空数组，仅为兼容老配置的读写路径保留。
    blacklist: string[];
    /** 本页全被过滤时自动跳下一页 */
    autoNext: boolean;
  };
  highlight: {
    favorite: string[];
    disliked: string[];
    /** 屏蔽：命中即隐藏整张卡片（列表页）。优先级高于 disliked / favorite */
    blocked: string[];
    /** 网页标签拾取：'off' 关闭；其余把页面上点到的标签写入对应列表。 */
    picking: 'off' | 'favorite' | 'disliked' | 'blocked';
    // 三栏 chip 的点击语义。false（默认）：整枚 chip 点一下就从这一栏移除 —— 沿用 v0.5.0 以来的习惯。
    // 为什么默认关：移除是不可撤销的破坏性动作，老用户的手感已经形成
    chipOpen: boolean;
  };
  enhance: {
    expandTags: boolean;
    showPages: boolean;
    // 列表封面与标题以画廊详情弹窗打开；保留旧字段名兼容配置与云同步。
    openGalleryInNewTab: boolean;
    pageJump: boolean;
    /** 无缝加载：滚到列表底部自动抓下一页并追加卡片，取代旧的滚轮快滑翻页 */
    seamless: boolean;
    /** 无缝加载自动追加的页数（1-50，默认 10）。语义是**总页数**：设 10 表示「第 1 页 + 自动追加 9 页」= 一共看到 10 页（250 张卡片）。 */
    seamlessPages: number;
    /** 接管「在线阅读」，用扩展的浮层阅读器 */
    readerOverlay: boolean;
  };
  download: {
    format: 'webp' | 'avif';
    /** 1-512，服务端限流时自动降速 */
    concurrency: number;
    /** none = 逐张落盘到子目录；zip = 静默取完打包成单个压缩包 */
    archive: 'none' | 'zip';
    /** 分卷体积上限（MB），0 = 不分卷 */
    volumeMB: number;
    /** 断点续传：重跑同一作品时跳过已成功页 */
    resume: boolean;
    /** 任务历史保留条数，0 = 不记录 */
    historyLimit: number;
  };
  translate: {
    /** 网页 UI 文案（内置字典，不走网络） */
    ui: boolean;
    /** 标签 / 画师 / 系列 */
    tags: boolean;
    /** 作品标题（Index-Translate / Bing / Google 免费接口） */
    titles: boolean;
    target: 'zh-Hans' | 'zh-Hant' | 'en';
    /** 'auto' = index → bing → google 依次尝试；'index' = bilibili Index-Translate 官方免费端点 */
    provider: 'auto' | 'index' | 'google' | 'bing';
    /** 标签翻译优先查 EhTagTranslation 离线词库，未命中才回落在线机翻 */
    offlineDict: boolean;
    /**
     * 漫画图内文字翻译（vivo 图片翻译）。
     *
     * 为什么不并进上面的 ui/tags/titles：那三项翻的是**页面文本**，一处开关一处开销；
     * 这一项要**把整张图上传到第三方服务**，属于「额外网络请求 + 内容外发」，
     * 必须单独 opt-in，默认关（见开发文档 §9.1）。
     */
    image: boolean;
    /** 一次最多上传到 vivo 的图片长边像素。译文图按这个尺寸回传，也就是显示分辨率的上限 */
    imageMaxEdge: number;
    /**
     * 预取窗口：当前页前后各 N 页一起提交（0 = 只翻当前页）。
     * 服务端单页 1.6–3 s，靠这个把首屏等待摊平 —— 用户明确要求「进阅读就并发 5-10 页」。
     */
    imagePrefetch: number;
  };
  /** 广告拦截：DNR 整域拦第三方 + DOM 层清残留节点。开关写进 storage 后由 SW 增删动态规则，页面侧同步清理已渲染的广告位。 */
  adblock: {
    enabled: boolean;
    /** 叠加公用广告过滤订阅（EasyList / AdGuard Base / Peter Lowe） */
    useSubscriptions: boolean;
    /** 订阅清单 URL，可增删 */
    subscriptions: string[];
    /** 上次成功更新的时间戳（ms），0 = 从未更新 */
    subsUpdatedAt: number;
  };
  /** 阅读浮层（enhance.readerOverlay 控制是否接管，这里管接管后的行为） */
  reader: {
    /** 默认长条滚动：点封面/缩略图直接上下滑动读，符合用户「点画廊即滑动阅读」的习惯 */
    mode: 'paged' | 'scroll';
    /** page=整页适配（默认）：宽高同时受限，一屏正好看完整一页，长条滚动时每页占一屏；width=按宽度铺满（长页会被拉得很高，桌面端一屏看不全） */
    fit: 'page' | 'width' | 'height' | 'original';
    /** 预加载页数 1-50，默认 10（详情页预热与滚动窗口都用它） */
    preload: number;
    /** 键盘 / 双指快捷键 */
    shortcuts: boolean;
  };
  ui: {
    /** 页面与扩展面板的外观模式和本地定时区间。 */
    theme: ThemeSettings;
    /** 桌面常驻侧栏默认展开 */
    sidebarOpen: boolean;
    /** 收拢态把顶栏的 languages / tags / artists / characters 并入面板。站点只在 768px 以下收拢，769–1060 是死区 */
    navMerge: boolean;
    /**
     * 显示功能说明（设置面板 / 工具栏面板 / 设置页里每项下面的解释文字）。
     * 为什么做成开关：说明文字占的纵向空间比开关本身还多，熟手看几十遍之后只想看控件本身。
     * 只隐藏**静态说明**（.hint-desc），错误提示、空状态、进度这类动态文案不受影响 —— 关掉说明不该让人看不到「同步失败」。
     */
    showHints: boolean;
  };
  /** 工具栏面板（点扩展图标弹出的 popup）。为什么单独一层：页内侧栏只能管「当前页面」，而总开关、广告拦截、翻译开关这些是全局的 */
  toolbar: {
    // 「不常用功能」区展示哪些开关（有序 id 列表，见 TOOLBAR_TOGGLES）。
    // 为什么用 id 列表而不是每个开关一个 boolean：以后增删开关只改 TOOLBAR_TOGGLES 一处，不需要动 Settings 契约
    quick: string[];
  };
  // dlsite / fanza → hitomi 索引桥接（v0.7.0）。
  // hitomi 没有模糊检索：`<area>/<key>-all.nozomi` 的 key 必须逐字符精确且大小写敏感，服务端 search.html 永远返回 NO RESULTS（检索是纯前端）。
  bridge: {
    enabled: boolean;
    // 注入点。'detail' = 只在作品页（社团名只在作品页有）
    // 'detailList' = 作品页 + 列表页卡片（列表页拿不到社团名，只能按作品名模糊解析，准确率明显更低，所以默认 'detail'）。
    inject: 'detail' | 'detailList';
    /** 解析出唯一候选时是否直接跳转。false（默认）一律列候选让用户点 —— 跳错到别人的作品比多点一次糟得多。 */
    autoJump: boolean;
    /** 跳转时带哪种语言后缀：chinese = 对齐 index-chinese 视图；all = 结果更全但混语种 */
    language: 'chinese' | 'all';
  };
}

/** 默认广告订阅清单：EasyList（社区事实标准）、AdGuard Base（含中文常见投放）、Peter Lowe（纯域名表，最省） */
export const DEFAULT_AD_SUBSCRIPTIONS: string[] = [
  'https://easylist.to/easylist/easylist.txt',
  'https://filters.adtidy.org/extension/chromium/filters/2.txt',
  'https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext',
];

export const DEFAULT_SETTINGS: Settings = {
  enabled: true,
  filter: {
    enabled: false,
    types: [],
    languages: [],
    minPages: 0,
    maxPages: 0,
    pagesByType: {},
    blacklist: [],
    autoNext: false,
  },
  highlight: { favorite: [], disliked: [], blocked: [], picking: 'off', chipOpen: false },
  enhance: {
    expandTags: true,
    showPages: true,
    openGalleryInNewTab: false,
    pageJump: true,
    seamless: true,
    seamlessPages: 10,
    readerOverlay: true,
  },
  download: { format: 'webp', concurrency: 8, archive: 'zip', volumeMB: 0, resume: true, historyLimit: 20 },
  translate: {
    ui: true,
    tags: true,
    titles: true,
    target: 'zh-Hans',
    provider: 'auto',
    offlineDict: true,
    // 会把图片上传到 vivo，默认全关；imageMaxEdge 与其后端的缩图上限对齐
    image: false,
    imageMaxEdge: 1568,
    imagePrefetch: 6,
  },
  adblock: {
    enabled: true,
    useSubscriptions: true,
    subscriptions: [...DEFAULT_AD_SUBSCRIPTIONS],
    subsUpdatedAt: 0,
  },
  reader: { mode: 'scroll', fit: 'page', preload: 10, shortcuts: true },
  ui: { sidebarOpen: true, navMerge: true, showHints: true, theme: { ...DEFAULT_THEME } },
  toolbar: { quick: ['adblock', 'translateUi', 'translateTags', 'seamless', 'readerOverlay'] },
  bridge: { enabled: true, inject: 'detail', autoJump: false, language: 'chinese' },
};

/** 工具栏面板里可以放进的开关清单。为什么是一张表而不是在 popup 里硬编码：popup 只负责按 `settings.toolbar.quick` 的顺序渲染，增删开关只改这里。 */
export interface ToolbarToggle {
  id: string;
  label: string;
  /** 一句话说明，popup 里作为 title 与副标题 */
  hint: string;
  get: (s: Settings) => boolean;
  set: (s: Settings, on: boolean) => Settings;
}

export const TOOLBAR_TOGGLES: ToolbarToggle[] = [
  {
    id: 'adblock',
    label: '广告拦截',
    hint: '整域拦第三方 + 清理已渲染的广告位',
    get: (s) => s.adblock.enabled,
    set: (s, on) => ({ ...s, adblock: { ...s.adblock, enabled: on } }),
  },
  {
    id: 'translateUi',
    label: '界面汉化',
    hint: '站点 UI 文案（Search / Type / Pages…）走内置字典，不联网',
    get: (s) => s.translate.ui,
    set: (s, on) => ({ ...s, translate: { ...s.translate, ui: on } }),
  },
  {
    id: 'translateTags',
    label: '标签翻译',
    hint: '标签先查离线词库，未命中才回落在线机翻',
    get: (s) => s.translate.tags,
    set: (s, on) => ({ ...s, translate: { ...s.translate, tags: on } }),
  },
  {
    id: 'translateTitles',
    label: '标题翻译',
    hint: '作品标题走在线机翻（Bing / Google 免费接口）',
    get: (s) => s.translate.titles,
    set: (s, on) => ({ ...s, translate: { ...s.translate, titles: on } }),
  },
  {
    id: 'translateImage',
    label: '漫画翻译',
    hint: '把漫画图内文字翻成中文（会上传到 vivo 翻译服务）',
    get: (s) => s.translate.image,
    set: (s, on) => ({ ...s, translate: { ...s.translate, image: on } }),
  },
  {
    id: 'seamless',
    label: '无缝加载',
    hint: '滚到底自动追加下一页卡片',
    get: (s) => s.enhance.seamless,
    set: (s, on) => ({ ...s, enhance: { ...s.enhance, seamless: on } }),
  },
  {
    id: 'readerOverlay',
    label: '接管在线阅读',
    hint: '用扩展的浮层阅读器替代站点自己的阅读页',
    get: (s) => s.enhance.readerOverlay,
    set: (s, on) => ({ ...s, enhance: { ...s.enhance, readerOverlay: on } }),
  },
  {
    id: 'navMerge',
    label: '顶栏导航并入面板',
    hint: '收拢态把 languages / tags / artists / characters 收进侧栏',
    get: (s) => s.ui.navMerge,
    set: (s, on) => ({ ...s, ui: { ...s.ui, navMerge: on } }),
  },
  {
    id: 'showHints',
    label: '显示功能说明',
    hint: '面板 / 工具栏 / 设置页里每项下面的解释文字',
    get: (s) => s.ui.showHints,
    set: (s, on) => ({ ...s, ui: { ...s.ui, showHints: on } }),
  },
  {
    id: 'filter',
    label: '列表筛选',
    hint: '按类型 / 语言 / 页数过滤列表页卡片',
    get: (s) => s.filter.enabled,
    set: (s, on) => ({ ...s, filter: { ...s.filter, enabled: on } }),
  },
];

/** worker 把每个下载任务的状态写到 chrome.storage.local，键 = DL_JOB_PREFIX + galleryid */
export const DL_JOB_PREFIX = 'dl:job:';
/** 任务历史（数组，最多 settings.download.historyLimit 条） */
export const DL_HISTORY_KEY = 'dl:history';
/** 最近一次下载任务的有界诊断事件，供用户导出排查。 */
export const DL_DEBUG_KEY = 'dl:debug:last';
/** EhTagTranslation 离线词库缓存 */
export const EHTAG_KEY = 'ehtag:dict';
/** 广告订阅清单解析结果缓存 */
export const ADBLOCK_SUBS_KEY = 'adblock:subs';
/**
 * 自动翻译的**标签**译文缓存（key = `${目标语言}|${slug}`）。
 *
 * 刻意与词库（`ehtag:dict`）和通用译文缓存（`translateCache`）分开：
 * - 词库是权威数据，更新后要能精确地把被它覆盖的机翻条目删掉；
 * - `translateCache` 里混着标题与 UI 文案，体积不可控，不能整体同步。
 * 这份表要参与云同步（见 `src/shared/sync.ts` 的 `autoTags`）。
 */
export const AUTO_TAG_KEY = 'tagAuto';

export interface DownloadJobRecord {
  galleryid: number;
  title: string;
  format: 'webp' | 'avif';
  archive: 'none' | 'zip';
  total: number;
  done: number;
  failed: number;
  status: 'running' | 'done' | 'failed' | 'cancelled';
  startedAt: number;
  finishedAt?: number;
  /** 已成功页的文件名，断点续传据此跳过 */
  okNames?: string[];
  failedNames?: string[];
}

export interface EhtagCache {
  /** 词库版本时间戳 */
  updatedAt: number;
  /** 词条数 */
  count: number;
  /** key 为小写全 slug（female:apron）或裸名（apron），value 为中文名 */
  map: Record<string, string>;
  // 上游仓库的 commit sha 前 12 位（可选）。
  // 用来判断「云端那份词库到底是不是同一版」：单看 updatedAt 只能比时间，而两台设备各自拉过同一个 commit 时时间戳不同、内容却完全一样，容易来回推。
  head?: string;
}

/** 捆绑词库 / 云端词库的传输形状（紧凑键名）。为什么不直接存 EhtagCache：这个结构要经网络与 crx 传输，字段名长一倍就是 1 MB 的差别 */
export interface DictPayload {
  /** updatedAt */
  u: number;
  /** count */
  c: number;
  /** map */
  m: Record<string, string>;
  /** head（上游 commit sha 前 12 位） */
  h?: string;
}

export interface DownloadProgress {
  type: 'hitomi-enhancer:progress';
  galleryid?: number;
  total: number;
  done: number;
  failed: number;
  active: boolean;
  /** 已进入成功或最终失败状态的唯一页数，用于单调进度条。 */
  settled?: number;
  cancelled?: boolean;
  /** 当前生效并发（自适应后） */
  effectiveConcurrency?: number;
  lastError?: string;
  bytesFetched?: number;
  attemptsTotal?: number;
  startedAt?: number;
  /** ZIP 已生成并提交给浏览器后，等待浏览器保存。 */
  phase?: 'fetching' | 'zipping' | 'awaiting-save';
  archiveSaveFailed?: boolean;
}

export interface GalleryResponse {
  gallery: GalleryData | null;
  stats: PageStats;
  isDetail: boolean;
}

/** 逗号/换行分隔，保留标签内的空格（如 "sole male"） */
export function splitList(v: string): string[] {
  return v
    .split(/[,，\n]+/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}
