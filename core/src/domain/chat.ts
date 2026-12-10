import type { StorageCapability } from '../platform/storage';

/**
 * UUID v7：时间戳前缀 + 随机位，可直接按时间排序。
 * 本地生成即可，避免为一个 ID 函数引入第三方依赖。
 */
function uuidv7(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  const ms = Date.now();
  // unix ts ms（48 bit）
  bytes[0] = (ms / 0x10000000000) & 0xff;
  bytes[1] = (ms / 0x100000000) & 0xff;
  bytes[2] = (ms / 0x1000000) & 0xff;
  bytes[3] = (ms / 0x10000) & 0xff;
  bytes[4] = (ms / 0x100) & 0xff;
  bytes[5] = ms & 0xff;
  // version 7
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  // variant 10xx
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'cat';
  text: string;
  createdAt: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

const STORE_KEY = 'sessions';

export function createSession(): ChatSession {
  const now = Date.now();
  return { id: uuidv7(), title: '', messages: [], createdAt: now, updatedAt: now };
}

/** 取标题：用第一条用户消息截断，未发送时用占位（由 UI 层翻译） */
export function sessionTitle(session: ChatSession, fallback: string): string {
  if (session.title) return session.title;
  const first = session.messages.find((msg) => msg.role === 'user');
  if (!first) return fallback;
  const text = first.text.replace(/\s+/g, ' ').trim();
  return text.length > 24 ? `${text.slice(0, 24)}…` : text;
}

export async function loadSessions(storage: StorageCapability | null): Promise<ChatSession[]> {
  if (!storage) return [];
  const saved = await storage.get<ChatSession[]>('sessions');
  if (!Array.isArray(saved)) return [];
  return saved
    .filter((s) => s && typeof s.id === 'string' && Array.isArray(s.messages))
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveSessions(
  storage: StorageCapability | null,
  sessions: ChatSession[],
): Promise<void> {
  if (!storage) return;
  await storage.set(STORE_KEY, sessions);
}

export function appendMessage(session: ChatSession, role: ChatMessage['role'], text: string): ChatSession {
  const message: ChatMessage = { id: uuidv7(), role, text, createdAt: Date.now() };
  return {
    ...session,
    messages: [...session.messages, message],
    updatedAt: Date.now(),
  };
}
