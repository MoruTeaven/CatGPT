import type { MeowLocale } from '../domain/meow';

export type { MeowLocale } from '../domain/meow';
export const LOCALES: readonly MeowLocale[] = ['zh-CN', 'zh-TW', 'en-US', 'ja-JP', 'ko-KR'];

export interface Messages {
  appName: string;
  tagline: string;
  welcome: string;
  placeholder: string;
  send: string;
  clear: string;
  language: string;
  footer: string;
  you: string;
  cat: string;
  about: string;
  copy: string;
  newChat: string;
  thinking: string;
  menu: string;
  history: string;
  deleteSession: string;
  suggestion1: string;
  suggestion2: string;
  suggestion3: string;
}

const DICT: Record<MeowLocale, Messages> = {
  'zh-CN': {
    appName: 'CatGPT',
    tagline: '不管你说什么，本喵只会喵喵叫。',
    welcome: '喵~ 有什么想对本喵说的？本喵保证认真听，然后喵给你听。',
    placeholder: '说点什么吧，本喵会认真喵……',
    send: '发送',
    clear: '清空对话',
    language: '语言',
    footer: 'CatGPT · 纯前端 · 不发任何网络请求',
    you: '你',
    cat: '喵',
    about: '一个只会喵喵叫的聊天页面。',
    copy: '复制',
    newChat: '新建对话',
    thinking: '本喵正在思考……',
    menu: '侧栏',
    history: '历史对话',
    deleteSession: '删除对话',
    suggestion1: '给我讲个笑话',
    suggestion2: '写一首诗',
    suggestion3: '帮我做个决定',
  },
  'zh-TW': {
    appName: 'CatGPT',
    tagline: '不管你說什麼，本喵只會喵喵叫。',
    welcome: '喵~ 有什麼想對本喵說的？本喵保證認真聽，然後喵給你聽。',
    placeholder: '說點什麼吧，本喵會認真喵……',
    send: '傳送',
    clear: '清空對話',
    language: '語言',
    footer: 'CatGPT · 純前端 · 不發任何網路請求',
    you: '你',
    cat: '喵',
    about: '一個只會喵喵叫的聊天頁面。',
    copy: '複製',
    newChat: '新建對話',
    thinking: '本喵正在思考……',
    menu: '側欄',
    history: '歷史對話',
    deleteSession: '刪除對話',
    suggestion1: '給我講個笑話',
    suggestion2: '寫一首詩',
    suggestion3: '幫我做個決定',
  },
  'en-US': {
    appName: 'CatGPT',
    tagline: 'No matter what you say, I only meow.',
    welcome: 'Meow~ Tell me anything. I promise to listen, then meow back.',
    placeholder: 'Say something, I will meow seriously...',
    send: 'Send',
    clear: 'Clear chat',
    language: 'Language',
    footer: 'CatGPT · pure frontend · zero network requests',
    you: 'You',
    cat: 'Meow',
    about: 'A chat page that only meows.',
    copy: 'Copy',
    newChat: 'New chat',
    thinking: 'Meow is thinking…',
    menu: 'Sidebar',
    history: 'History',
    deleteSession: 'Delete chat',
    suggestion1: 'Tell me a joke',
    suggestion2: 'Write a poem',
    suggestion3: 'Help me decide',
  },
  'ja-JP': {
    appName: 'CatGPT',
    tagline: '何を言っても、ニャーとしか言いません。',
    welcome: 'ニャ~ 何か言いたいことは？ちゃんと聞いて、ニャーと返します。',
    placeholder: '何か話しかけてください、ニャーとします……',
    send: '送信',
    clear: 'クリア',
    language: '言語',
    footer: 'CatGPT · pure frontend · ネットワーク通信なし',
    you: 'あなた',
    cat: 'ニャ',
    about: 'ニャーとしか言わないチャットページ。',
    copy: 'コピー',
    newChat: '新しいチャット',
    thinking: 'ニャーと考え中……',
    menu: 'サイドバー',
    history: '履歴',
    deleteSession: 'チャットを削除',
    suggestion1: '冗談を言って',
    suggestion2: '詩を書いて',
    suggestion3: '決めるのを手伝って',
  },
  'ko-KR': {
    appName: 'CatGPT',
    tagline: '뭐를 말해도, 야옹만 합니다.',
    welcome: '야옹~ 할 말이 있나요? 잘 듣고 야옹으로 답할게요.',
    placeholder: '뭐든 말해보세요, 야옹할게요……',
    send: '보내기',
    clear: '지우기',
    language: '언어',
    footer: 'CatGPT · pure frontend · 네트워크 요청 없음',
    you: '나',
    cat: '야옹',
    about: '야옹만 하는 채팅 페이지.',
    copy: '복사',
    newChat: '새 채팅',
    thinking: '야옹 생각 중……',
    menu: '사이드바',
    history: '대화 기록',
    deleteSession: '대화 삭제',
    suggestion1: '농담 해줘',
    suggestion2: '시 써줘',
    suggestion3: '결정 도와줘',
  },
};

/** 把 BCP 47 语言标签归一到支持的语言 */
export function detectLocale(language: string): MeowLocale {
  const lower = language.toLowerCase();
  if (lower.startsWith('zh-tw') || lower.startsWith('zh-hk') || lower.startsWith('zh-mo')) return 'zh-TW';
  if (lower.startsWith('zh')) return 'zh-CN';
  if (lower.startsWith('ja')) return 'ja-JP';
  if (lower.startsWith('ko')) return 'ko-KR';
  return 'en-US';
}

export function t(locale: MeowLocale): Messages {
  return DICT[locale];
}

export function localeName(locale: MeowLocale): string {
  const names: Record<MeowLocale, string> = {
    'zh-CN': '简体中文',
    'zh-TW': '繁體中文',
    'en-US': 'English',
    'ja-JP': '日本語',
    'ko-KR': '한국어',
  };
  return names[locale];
}
