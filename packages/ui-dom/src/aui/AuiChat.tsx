import { useMemo, useRef, useState } from 'react';
import {
  ActionBarPrimitive,
  AssistantRuntimeProvider,
  ComposerPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  useLocalRuntime,
  useAuiState,
} from '@assistant-ui/react';
import {
  detectLocale,
  generateMeow,
  localeName,
  LOCALES,
  t,
  type MeowLocale,
} from '@moruteaven/catgpt-core';
import { createMeowAdapter } from './meowAdapter';
import { CatIcon, CopyIcon, GlobeIcon, MenuIcon, SendIcon } from './icons';

/**
 * assistant-ui 驱动的 CatGPT 界面。
 * 只在 DOM 端（web/uTools/ZTools）使用——assistant-ui 是 L3 Web-only 库，
 * 按 BUILD-SPEC §3.5 不进 core；喵叫生成/i18n 仍复用 core 的领域逻辑。
 */
export function AuiChat({ language }: { language: string }) {
  const [locale, setLocale] = useState<MeowLocale>(() => detectLocale(language));
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const seedRef = useRef(0);

  // 语言变化时重建 adapter（seedRef 保持稳定，保证连续喵叫的节奏）
  const adapter = useMemo(() => createMeowAdapter(locale, seedRef), [locale]);
  const runtime = useLocalRuntime(adapter);
  const m = t(locale);

  function switchLocale() {
    setLocale(LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length]);
  }

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="aui-shell">
        <aside className={`aui-sidebar ${sidebarOpen ? '' : 'aui-sidebar--collapsed'}`}>
          <div className="aui-sidebar-top">
            <span className="aui-brand">{m.appName}</span>
            <button className="aui-icon-btn" onClick={() => setSidebarOpen(false)} aria-label={m.menu} title={m.menu}>
              <MenuIcon />
            </button>
          </div>
          <div className="aui-sidebar-hint">
            <CatIcon size={22} />
            <p>{m.tagline}</p>
          </div>
          <div className="aui-sidebar-bottom">
            <button className="aui-locale-btn" onClick={switchLocale} aria-label={m.language} title={m.language}>
              <GlobeIcon />
              <span>{localeName(locale)}</span>
            </button>
            <span className="aui-version">{m.footer}</span>
          </div>
        </aside>

        <main className="aui-main">
          <header className="aui-header">
            {!sidebarOpen ? (
              <button className="aui-icon-btn" onClick={() => setSidebarOpen(true)} aria-label={m.menu} title={m.menu}>
                <MenuIcon />
              </button>
            ) : null}
            <CatIcon size={20} />
            <span className="aui-title">{m.appName}</span>
            <span className="aui-subtitle">{m.tagline}</span>
          </header>

          <ThreadPrimitive.Root className="aui-thread-root">
            <ThreadPrimitive.Viewport className="aui-viewport">
              <ThreadPrimitive.Messages>
                {() => <ChatMessage m={m} />}
              </ThreadPrimitive.Messages>

              <ThreadPrimitive.Empty>
                <div className="aui-empty">
                  <div className="aui-empty-logo"><CatIcon size={44} /></div>
                  <h1 className="aui-empty-title">{m.appName}</h1>
                  <p className="aui-empty-sub">{m.about}</p>
                  <div className="aui-suggestions">
                    <ThreadPrimitive.Suggestion prompt={m.suggestion1} send className="aui-suggestion">
                      {m.suggestion1}
                    </ThreadPrimitive.Suggestion>
                    <ThreadPrimitive.Suggestion prompt={m.suggestion2} send className="aui-suggestion">
                      {m.suggestion2}
                    </ThreadPrimitive.Suggestion>
                    <ThreadPrimitive.Suggestion prompt={m.suggestion3} send className="aui-suggestion">
                      {m.suggestion3}
                    </ThreadPrimitive.Suggestion>
                  </div>
                </div>
              </ThreadPrimitive.Empty>
            </ThreadPrimitive.Viewport>

            <div className="aui-composer-wrap">
              <ComposerPrimitive.Root className="aui-composer">
                <ComposerPrimitive.Input className="aui-input" placeholder={m.placeholder} aria-label={m.placeholder} />
                <ComposerPrimitive.Send className="aui-send" aria-label={m.send}>
                  <SendIcon />
                </ComposerPrimitive.Send>
              </ComposerPrimitive.Root>
              <span className="aui-disclaimer">{m.footer}</span>
            </div>
          </ThreadPrimitive.Root>
        </main>
      </div>
    </AssistantRuntimeProvider>
  );
}

/** 单条消息：从 aui state 读取角色与文本，用 lucide 图标，无 emoji */
function ChatMessage({ m }: { m: ReturnType<typeof t> }) {
  const role = useAuiState((s) => s.message.role);
  const isUser = role === 'user';
  return (
    <MessagePrimitive.Root className={`aui-row ${isUser ? 'aui-row--user' : ''}`}>
      <div className={`aui-avatar ${isUser ? 'aui-avatar--user' : 'aui-avatar--cat'}`}>
        <CatIcon size={17} />
      </div>
      <div className="aui-bubble-wrap">
        <span className="aui-author">{isUser ? m.you : m.cat}</span>
        <div className={`aui-bubble ${isUser ? 'aui-bubble--user' : 'aui-bubble--cat'}`}>
          <MessagePrimitive.Parts />
        </div>
        <MessagePrimitive.If assistant>
          <ActionBarPrimitive.Root className="aui-action-bar">
            <ActionBarPrimitive.Copy className="aui-copy" aria-label={m.copy} title={m.copy}>
              <CopyIcon />
            </ActionBarPrimitive.Copy>
          </ActionBarPrimitive.Root>
        </MessagePrimitive.If>
      </div>
    </MessagePrimitive.Root>
  );
}
