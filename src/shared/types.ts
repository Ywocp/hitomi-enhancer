/** content 与 MAIN world 探针之间的通道名 */
export const CHANNEL = 'hitomi-enhancer';

export interface DownloadFile {
  name: string;
  url: string;
  hash?: string;
}

export interface GalleryData {
  galleryid: number;
  title: string;
  artists: string[];
  fileCount: number;
  files: DownloadFile[];
  filesAvif: DownloadFile[];
}

export interface PageStats {
  total: number;
  visible: number;
  types: Record<string, number>;
  languages: Record<string, number>;
}

/**
 * 当前页面出现的一个标签，供面板「页面标签栏」渲染。
 * 由 content 侧扫描 DOM 得出（面板不直接碰 DOM），slug 是 `SLUG_RE` 抓到的裸名
 * （`female:apron` 会剥成 `apron`），与手输 / 拾取写入的格式一致。
 */
export interface PageTag {
  slug: string;
  /** 已翻译的展示文本；词库没命中时等于 slug */
  label: string;
  /** tag / artist / series / character / group / circle / language / type */
  kind: string;
  /** 在本页出现的次数（列表页用于排序，详情页恒为 1） */
  count: number;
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
  /**
   * 扩展总开关。关闭后页内增强、下载按钮、翻译、广告拦截全部停用；
   * 由工具栏点击扩展图标切换（chrome.action.onClicked），也可在面板配置页切换。
   */
  enabled: boolean;
  filter: {
    enabled: boolean;
    /** 空数组 = 不限制 */
    types: string[];
    languages: string[];
    /** 0 = 不限 */
    minPages: number;
    maxPages: number;
    /**
     * @deprecated v0.5.0 起改用 `highlight.blocked`（标签语义统一收进高亮页）。
     * 旧值会在加载时一次性迁移过去，之后这里恒为空数组，仅为兼容老配置的读写路径保留。
     */
    blacklist: string[];
    /** 本页全被过滤时自动跳下一页 */
    autoNext: boolean;
  };
  highlight: {
    favorite: string[];
    disliked: string[];
    /** 屏蔽：命中即隐藏整张卡片（列表页）。优先级高于 disliked / favorite */
    blocked: string[];
    /**
     * 网页标签拾取：'off' 关闭；其余把页面上点到的标签写入对应列表。
     * 拾取期间点标签不跳转（面板可随时切走）。
     */
    picking: 'off' | 'favorite' | 'disliked' | 'blocked';
    /**
     * 三栏 chip 的点击语义。
     *
     * false（默认）：整枚 chip 点一下就从这一栏移除 —— 沿用 v0.5.0 以来的习惯。
     * true：chip 主体点一下在新标签页打开该标签的画廊列表，尾部「×」才是移除。
     *
     * 为什么默认关：移除是不可撤销的破坏性动作，老用户的手感已经形成；
     * 而「打开画廊列表」是幂等动作（不喜欢关掉标签页即可），所以新的点击语义只给显式打开的人，
     * 同时把移除收到小目标上，本身就是防误触。
     */
    chipOpen: boolean;
  };
  enhance: {
    expandTags: boolean;
    showPages: boolean;
    /**
     * 列表页「点画廊」是否在新标签页打开 —— 封面与标题都算。
     *
     * 与已删除的 previewNewTab 的关系：那个只管封面一个 <a>，标题那个 <a> 自己不带 class
     * （lillie 挂在父级 h1 上），选择器一直没命中过，等于半残。这里统一成一个开关覆盖两处，
     * 不再保留两个语义重叠的选项。
     */
    openGalleryInNewTab: boolean;
    pageJump: boolean;
    /** 无缝加载：滚到列表底部自动抓下一页并追加卡片，取代旧的滚轮快滑翻页 */
    seamless: boolean;
    /**
     * 无缝加载自动追加的页数（1-50，默认 10）。
     * 语义是**总页数**：设 10 表示「第 1 页 + 自动追加 9 页」= 一共看到 10 页（250 张卡片）。
     * 到顶后由末页的「加载下一页」按钮手动再加，不受此值限制。
     */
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
    /** 作品标题（Bing / Google 免费接口） */
    titles: boolean;
    target: 'zh-Hans' | 'zh-Hant' | 'en';
    provider: 'auto' | 'google' | 'bing';
    /** 标签翻译优先查 EhTagTranslation 离线词库，未命中才回落在线机翻 */
    offlineDict: boolean;
  };
  /**
   * 广告拦截：DNR 整域拦第三方 + DOM 层清残留节点。
   * 开关写进 storage 后由 SW 增删动态规则，页面侧同步清理已渲染的广告位。
   */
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
    /**
     * page=整页适配（默认）：宽高同时受限，一屏正好看完整一页，长条滚动时每页占一屏；
     * width=按宽度铺满（长页会被拉得很高，桌面端一屏看不全）；height=按视口高度；
     * original=原始像素（容器可滚动、可拖拽平移）。
     */
    fit: 'page' | 'width' | 'height' | 'original';
    /** 预加载页数 1-50，默认 10（详情页预热与滚动窗口都用它） */
    preload: number;
    /** 键盘 / 双指快捷键 */
    shortcuts: boolean;
  };
  ui: {
    /** 桌面常驻侧栏默认展开 */
    sidebarOpen: boolean;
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
  translate: { ui: true, tags: true, titles: true, target: 'zh-Hans', provider: 'auto', offlineDict: true },
  adblock: {
    enabled: true,
    useSubscriptions: true,
    subscriptions: [...DEFAULT_AD_SUBSCRIPTIONS],
    subsUpdatedAt: 0,
  },
  reader: { mode: 'scroll', fit: 'page', preload: 10, shortcuts: true },
  ui: { sidebarOpen: true },
};

/** worker 把每个下载任务的状态写到 chrome.storage.local，键 = DL_JOB_PREFIX + galleryid */
export const DL_JOB_PREFIX = 'dl:job:';
/** 任务历史（数组，最多 settings.download.historyLimit 条） */
export const DL_HISTORY_KEY = 'dl:history';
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
  /**
   * 上游仓库的 commit sha 前 12 位（可选）。
   *
   * 用来判断「云端那份词库到底是不是同一版」：单看 updatedAt 只能比时间，
   * 而两台设备各自拉过同一个 commit 时时间戳不同、内容却完全一样，容易来回推。
   */
  head?: string;
}

/**
 * 捆绑词库 / 云端词库的传输形状（紧凑键名）。
 *
 * 为什么不直接存 EhtagCache：这个结构要经网络与 crx 传输，字段名长一倍就是 1 MB 的差别；
 * 而且紧凑键名能让人一眼看出「这是打包产物，不是手写数据」。
 */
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
  total: number;
  done: number;
  failed: number;
  active: boolean;
  cancelled?: boolean;
  /** 当前生效并发（自适应后） */
  effectiveConcurrency?: number;
  lastError?: string;
  /** zip 模式：取图中 fetching → 打包中 zipping */
  phase?: 'fetching' | 'zipping';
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
