import { createStorage, type StorageCapability } from '@moruteaven/catgpt-core';
import type { ThreadMessageLike } from '@assistant-ui/react';
import type { ChatMessage, ChatSession } from '@moruteaven/catgpt-core';

/**
 * DOM 端历史会话存储：uTools / ZTools 的 webview 与网页同为 localStorage。
 * 存储不可用（如受限环境）时返回 null，本次运行不落盘。
 */
let shared: StorageCapability | null = null;

export function auiStorage(): StorageCapability | null {
  if (shared) return shared;
  if (typeof window === 'undefined' || !window.localStorage) return null;
  const ls = window.localStorage;
  const driver = {
    async readRaw(key: string) { return ls.getItem(key); },
    async writeRaw(key: string, value: string) { ls.setItem(key, value); },
    async removeRaw(key: string) { ls.removeItem(key); },
    async clearRaw() { ls.clear(); },
    async keysRaw() { return Object.keys(ls); },
  };
  shared = createStorage(driver).namespace('aui');
  return shared;
}

/** ChatSession → assistant-ui initialMessages */
export function toInitialMessages(session: ChatSession): ThreadMessageLike[] {
  return session.messages.map((m) => ({
    id: m.id,
    role: m.role === 'cat' ? ('assistant' as const) : ('user' as const),
    content: [{ type: 'text', text: m.text }],
  }));
}

/** 取消息纯文本（只出现 text part） */
function textOf(content: ThreadMessageLike['content']): string {
  if (typeof content === 'string') return content;
  return content
    .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
    .map((p) => p.text)
    .join('');
}

/**
 * assistant-ui 线程消息 → ChatMessage。
 * createdAt 按 id 从已知映射回填（切换会话时保持原值），新消息用当前时间。
 */
export function fromThreadMessages(
  messages: readonly ThreadMessageLike[],
  knownCreatedAt: Record<string, number>,
): ChatMessage[] {
  return messages.map((m) => {
    const id = m.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return {
      id,
      role: m.role === 'assistant' ? 'cat' : 'user',
      text: textOf(m.content),
      createdAt: knownCreatedAt[id] ?? Date.now(),
    };
  });
}
