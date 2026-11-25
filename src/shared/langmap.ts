/**
 * 画廊语言 tag → vivo 图片翻译的 from 参数。
 *
 * 为什么要这张表：vivo 的图片端点**不会**替我们判断语种 —— 传错语种既不报错、也不换语种，
 * 而是把原文当译文原样返回（表现为「整页一点变化都没有」，见开发文档 §6.5）。
 * 而 hitomi 的画廊本身就带语言 tag（galleryinfo.language，英文小写名，如 korean / chinese），
 * 所以最可靠的做法是**拿站点的语言 tag 直接决定参数**，而不是赌服务端识别。
 *
 * 三种特殊情况（用户 2026-11-25 的要求）：
 *  - 中文作品：不上传，直接跳过（翻了也没有意义，还白花流量）；
 *  - 没有语言 / not-applicable / unspecified：交给服务端 auto 识别；
 *  - vivo 不接受的语言：不上传，跳过。
 *
 * 「接受」的判据是实测 code=0（不是「译文≠原文」—— 后者只说明这张图上没有该语言的文字）。
 * 实测被 code=10000 拒掉的是 am / xx / jv / sr（塞尔维亚语必须写 sr-Latn）。
 */

/** hitomi 语言名 → vivo from 代码（逐个实测 code=0） */
export const HITOMI_LANG_VIVO: Record<string, string> = {
  japanese: 'ja',
  korean: 'ko',
  english: 'en',
  french: 'fr',
  german: 'de',
  spanish: 'es',
  italian: 'it',
  portuguese: 'pt',
  russian: 'ru',
  thai: 'th',
  vietnamese: 'vi',
  indonesian: 'id',
  dutch: 'nl',
  polish: 'pl',
  hungarian: 'hu',
  czech: 'cs',
  slovak: 'sk',
  turkish: 'tr',
  swedish: 'sv',
  danish: 'da',
  finnish: 'fi',
  norwegian: 'no',
  tagalog: 'tl',
  catalan: 'ca',
  esperanto: 'eo',
  latin: 'la',
  icelandic: 'is',
  albanian: 'sq',
  estonian: 'et',
  romanian: 'ro',
  bulgarian: 'bg',
  greek: 'el',
  hebrew: 'he',
  arabic: 'ar',
  persian: 'fa',
  hindi: 'hi',
  ukrainian: 'uk',
  mongolian: 'mn',
  khmer: 'km',
  burmese: 'my',
  cebuano: 'ceb',
  javanese: 'jw',
  // 塞尔维亚语：vivo 只认带 script 后缀的写法，光写 'sr' 会被 code=10000 拒掉
  serbian: 'sr-Latn',
};

/** 明确「不需要翻译」的语言：中文作品 / 无文字作品不上传 */
const SKIP_LANG: Record<string, string> = {
  chinese: '这本书标注为中文，跳过图片翻译',
  'textless narrative': '这本书标注为无文字，跳过图片翻译',
};

/** tag 缺失 / 站点标「无语言」：交给服务端识别 */
const AUTO_LANGS = new Set(['', 'not-applicable', 'unspecified', 'unknown', 'n/a']);

export interface ImageLangPlan {
  /** 真正发给 vivo 的 from；空串表示「这次不翻译」 */
  from: string;
  /** 不翻译的原因（人话，直接给用户看）；能翻译时为 null */
  skip: string | null;
  /** 顶栏 / 面板用的短语，例如「日文」「自动识别」 */
  label: string;
}

/**
 * 决定这次图片翻译用什么 from。
 *
 * @param galleryLang hitomi 的语言 tag（galleryinfo.language），拿不到就传空
 * @param mode 设置项 translate.imageFrom —— 'gallery' = 按画廊 tag（默认），其余是用户手选的具体代码
 */
export function planImageLang(galleryLang: string | null | undefined, mode: string): ImageLangPlan {
  const tag = String(galleryLang ?? '').trim().toLowerCase();

  // 用户手选了具体语种：优先级最高（他可能就想强制按某语种解读）
  if (mode && mode !== 'gallery') return { from: mode, skip: null, label: langLabel(mode) };

  if (SKIP_LANG[tag]) return { from: '', skip: SKIP_LANG[tag], label: '跳过' };
  if (AUTO_LANGS.has(tag)) return { from: 'auto', skip: null, label: '自动识别' };

  const code = HITOMI_LANG_VIVO[tag];
  if (code) return { from: code, skip: null, label: langLabel(tag) };

  // 站点标了语言，但 vivo 不接受这个代码：不上传（否则白花流量换回一张和原图一样的图）
  return { from: '', skip: 'vivo 不支持「' + langLabel(tag) + '」，跳过图片翻译', label: '跳过' };
}

/** 中文名，只用于提示文案；表里没有就原样回显 */
const LANG_LABEL: Record<string, string> = {
  japanese: '日文',
  korean: '韩文',
  english: '英文',
  chinese: '中文',
  french: '法文',
  german: '德文',
  spanish: '西班牙文',
  italian: '意大利文',
  portuguese: '葡萄牙文',
  russian: '俄文',
  thai: '泰文',
  vietnamese: '越南文',
  indonesian: '印尼文',
  dutch: '荷兰文',
  polish: '波兰文',
  hungarian: '匈牙利文',
  czech: '捷克文',
  slovak: '斯洛伐克文',
  turkish: '土耳其文',
  swedish: '瑞典文',
  danish: '丹麦文',
  finnish: '芬兰文',
  norwegian: '挪威文',
  tagalog: '他加禄文',
  catalan: '加泰罗尼亚文',
  esperanto: '世界文',
  latin: '拉丁文',
  icelandic: '冰岛文',
  albanian: '阿尔巴尼亚文',
  estonian: '爱沙尼亚文',
  romanian: '罗马尼亚文',
  bulgarian: '保加利亚文',
  greek: '希腊文',
  hebrew: '希伯来文',
  arabic: '阿拉伯文',
  persian: '波斯文',
  hindi: '印地文',
  ukrainian: '乌克兰文',
  mongolian: '蒙古文',
  khmer: '高棉文',
  burmese: '缅甸文',
  cebuano: '宿务文',
  javanese: '爪哇文',
  serbian: '塞尔维亚文',
  'textless narrative': '无文字',
  'not-applicable': '无语言',
  unspecified: '未指定',
  auto: '自动识别',
};

export function langLabel(tag: string): string {
  return LANG_LABEL[String(tag ?? '').toLowerCase()] || tag || '未知';
}
