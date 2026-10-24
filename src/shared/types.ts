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

/** hitomi 的 6 种作品类型，对应列表项 class */
export const GALLERY_TYPES = [
  { key: 'dj', label: '同人志', en: 'Doujinshi' },
  { key: 'manga', label: '漫画', en: 'Manga' },
  { key: 'acg', label: '画师CG', en: 'Artist CG' },
  { key: 'cg', label: '游戏CG', en: 'Game CG' },
  { key: 'imageset', label: '图集', en: 'Image Set' },
  { key: 'anime', label: '动画', en: 'Anime' },
] as const;

/** 与 /index-{lang}.html 的 lang 段一致 */
export const LANGUAGES = [
  { key: 'chinese', label: '中文' },
  { key: 'japanese', label: '日本語' },
  { key: 'english', label: 'English' },
  { key: 'korean', label: '한국어' },
  { key: 'not-applicable', label: '无语言' },
  { key: 'albanian', label: 'Albanian' },
  { key: 'arabic', label: 'Arabic' },
  { key: 'bulgarian', label: 'Bulgarian' },
  { key: 'catalan', label: 'Catalan' },
  { key: 'cebuano', label: 'Cebuano' },
  { key: 'czech', label: 'Czech' },
  { key: 'danish', label: 'Danish' },
  { key: 'dutch', label: 'Dutch' },
  { key: 'esperanto', label: 'Esperanto' },
  { key: 'estonian', label: 'Estonian' },
  { key: 'finnish', label: 'Finnish' },
  { key: 'french', label: 'French' },
  { key: 'german', label: 'German' },
  { key: 'greek', label: 'Greek' },
  { key: 'hebrew', label: 'Hebrew' },
  { key: 'hungarian', label: 'Hungarian' },
  { key: 'indonesian', label: 'Indonesian' },
  { key: 'italian', label: 'Italian' },
  { key: 'latin', label: 'Latin' },
  { key: 'mongolian', label: 'Mongolian' },
  { key: 'norwegian', label: 'Norwegian' },
  { key: 'persian', label: 'Persian' },
  { key: 'polish', label: 'Polish' },
  { key: 'portuguese', label: 'Portuguese' },
  { key: 'romanian', label: 'Romanian' },
  { key: 'russian', label: 'Russian' },
  { key: 'slovak', label: 'Slovak' },
  { key: 'spanish', label: 'Spanish' },
  { key: 'swedish', label: 'Swedish' },
  { key: 'tagalog', label: 'Tagalog' },
  { key: 'thai', label: 'Thai' },
  { key: 'turkish', label: 'Turkish' },
  { key: 'ukrainian', label: 'Ukrainian' },
  { key: 'unspecified', label: '未指定' },
  { key: 'vietnamese', label: 'Vietnamese' },
] as const;

export interface Settings {
  filter: {
    enabled: boolean;
    /** 空数组 = 不限制 */
    types: string[];
    languages: string[];
    /** 0 = 不限 */
    minPages: number;
    maxPages: number;
    blacklist: string[];
    /** 本页全被过滤时自动跳下一页 */
    autoNext: boolean;
  };
  highlight: {
    favorite: string[];
    disliked: string[];
  };
  enhance: {
    expandTags: boolean;
    showPages: boolean;
    previewNewTab: boolean;
    pageJump: boolean;
    /** 滚轮快滑到列表底部自动翻页 */
    wheelNav: boolean;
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
  /** 阅读浮层（enhance.readerOverlay 控制是否接管，这里管接管后的行为） */
  reader: {
    mode: 'paged' | 'scroll';
    fit: 'width' | 'height' | 'original';
    /** 预加载页数 1-10 */
    preload: number;
    /** 键盘 / 双指快捷键 */
    shortcuts: boolean;
  };
  ui: {
    /** 桌面常驻侧栏默认展开 */
    sidebarOpen: boolean;
  };
}

export const DEFAULT_SETTINGS: Settings = {
  filter: {
    enabled: false,
    types: [],
    languages: [],
    minPages: 0,
    maxPages: 0,
    blacklist: [],
    autoNext: false,
  },
  highlight: { favorite: [], disliked: [] },
  enhance: {
    expandTags: true,
    showPages: true,
    previewNewTab: false,
    pageJump: true,
    wheelNav: false,
    readerOverlay: true,
  },
  download: { format: 'webp', concurrency: 8, archive: 'zip', volumeMB: 0, resume: true, historyLimit: 20 },
  translate: { ui: true, tags: true, titles: true, target: 'zh-Hans', provider: 'auto', offlineDict: true },
  reader: { mode: 'paged', fit: 'width', preload: 3, shortcuts: true },
  ui: { sidebarOpen: true },
};

/** worker 把每个下载任务的状态写到 chrome.storage.local，键 = DL_JOB_PREFIX + galleryid */
export const DL_JOB_PREFIX = 'dl:job:';
/** 任务历史（数组，最多 settings.download.historyLimit 条） */
export const DL_HISTORY_KEY = 'dl:history';
/** EhTagTranslation 离线词库缓存 */
export const EHTAG_KEY = 'ehtag:dict';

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
