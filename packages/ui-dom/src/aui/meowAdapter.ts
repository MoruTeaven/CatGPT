import type { ChatModelAdapter, ChatModelRunOptions } from '@assistant-ui/react';
import { generateMeow, type MeowLocale } from '@moruteaven/catgpt-core';

/** 从运行时上下文中拿到最后一条用户消息的文本 */
function lastUserText(options: ChatModelRunOptions): string {
  for (let i = options.messages.length - 1; i >= 0; i -= 1) {
    const message = options.messages[i];
    if (message.role !== 'user') continue;
    const text = message.content
      .filter((part) => part.type === 'text')
      .map((part) => (part.type === 'text' ? part.text : ''))
      .join('');
    if (text) return text;
  }
  return '';
}

/**
 * assistant-ui 的本地模型适配器：不带任何网络请求，
 * 把用户输入变成喵喵叫，并以流式方式逐字吐出。
 */
export function createMeowAdapter(locale: MeowLocale, seedRef: { current: number }): ChatModelAdapter {
  return {
    async *run(options) {
      const input = lastUserText(options);
      seedRef.current += 1;
      const reply = generateMeow(input, locale, seedRef.current);

      // 模拟“思考”延迟，随后逐字流式输出——这正是 assistant-ui 擅长的场景
      await new Promise<void>((resolve) => setTimeout(resolve, 500));

      let output = '';
      for (const char of Array.from(reply)) {
        if (options.abortSignal.aborted) return;
        output += char;
        yield { content: [{ type: 'text', text: output }] };
        await new Promise<void>((resolve) => setTimeout(resolve, 90));
      }
    },
  };
}
