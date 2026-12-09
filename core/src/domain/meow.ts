/**
 * 喵叫生成器 —— 本项目的全部“智能”所在。
 * 不管输入什么，都只会返回喵喵叫。
 */

export type MeowLocale = 'zh-CN' | 'zh-TW' | 'en-US' | 'ja-JP' | 'ko-KR';

/** 每个语种的基本“喵”单位 */
const UNIT: Record<MeowLocale, string> = {
  'zh-CN': '喵',
  'zh-TW': '喵',
  'en-US': 'Meow',
  'ja-JP': 'ニャ',
  'ko-KR': '야옹',
};

/** 每个语种的句尾语气（随机数 7 决定落点） */
const TAIL: Record<MeowLocale, string[]> = {
  'zh-CN': ['~', '！', '～', '…', '哦', '呀', '呜'],
  'zh-TW': ['~', '！', '～', '…', '喔', '呀', '嗚'],
  'en-US': ['~', '!', '...', '?', '!!', '.', '~'],
  'ja-JP': ['~', '！', '…', '♪', '。', 'ニャ', '～'],
  'ko-KR': ['~', '!', '...', '?', '!!', '.', '~'],
};

/**
 * 根据输入生成一个喵叫回复。
 * @param input 用户原始输入（内容不参与语义，只影响喵的数量）
 * @param locale 语种
 * @param seed 递增种子，让连续回复有节奏变化
 */
export function generateMeow(input: string, locale: MeowLocale, seed = 0): string {
  const length = Array.from(input.trim()).length;
  // 用 7 取模决定喵的次数（1~7 声）
  const count = Math.max(1, Math.min(7, (length % 7) + (seed % 3)));
  const unit = UNIT[locale];
  const separator = locale === 'en-US' || locale === 'ko-KR' ? ' ' : '';
  const tails = TAIL[locale];
  const tail = tails[(length + seed) % tails.length];
  return Array.from({ length: count }, () => unit).join(separator) + tail;
}
