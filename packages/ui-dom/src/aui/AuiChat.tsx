import { useEffect, useMemo, useRef, useState } from 'react';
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
  createSession,
  detectLocale,
  generateMeow,
  loadSessions,
  localeName,
  LOCALES,
  saveSessions,
  sessionTitle,
  t,
  type ChatSession,
  type MeowLocale,
} from '@moruteaven/catgpt-core';
import { createMeowAdapter } from './meowAdapter';
import { auiStorage, fromThreadMessages, toInitialMessages } from './history';
import {
  CatIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  GlobeIcon,
  MenuIcon,
  PlusIcon,
  SendIcon,
  TrashIcon,
} from './icons';

/**
 * assistant-ui 驱动的 CatGPT 界面。
 * 只在 DOM 端（web/uTools/ZTools）使用——assistant-ui 是 L3 Web-only 库，
 * 按 BUILD-SPEC §3.5 不进 core；喵叫生成/i18n/会话存储仍复用 core 的领域逻辑。
 *
 * 历史对话（会话）保存在 DOM 端 localStorage（auiStorage），
 * 切换会话时以 initialMessages 重挂载线程子树，消息 id 稳定持久化。
 */
export function AuiChat({ language }: { language: string }) {
  const [locale, setLocale] = useState<MeowLocale>(() => detectLocale(language));
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    // 移动端默认收起侧栏，桌面端默认展开
    if (typeof window === 'undefined') return true;
    return window.innerWidth > 720;
  });
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);
  const seedRef = useRef(0);
  const storage = auiStorage();

  const m = t(locale);
  const active = sessions.find((s) => s.id === activeId) ?? null;

  // 挂载时加载会话与语言偏好；无会话时自动新建一条
  useEffect(() => {
    let alive = true;
    void loadSessions(storage).then((loaded) => {
      if (!alive) return;
      if (loaded.length) {
        setSessions(loaded);
        setActiveId(loaded[0].id);
      } else {
        const fresh = createSession();
        setSessions([fresh]);
        setActiveId(fresh.id);
      }
    });
    if (storage) {
      void storage.get<MeowLocale>('locale').then((saved) => {
        if (alive && saved && LOCALES.includes(saved)) setLocale(saved);
      });
    }
    return () => { alive = false; };
  }, [storage]);

  // 会话变化即持久化（语言等其它状态不触发）
  useEffect(() => {
    if (storage) void saveSessions(storage, sessions);
  }, [sessions, storage]);

  function switchLocale(next: MeowLocale) {
    setLocale(next);
    setLocaleMenuOpen(false);
    if (storage) void storage.set('locale', next);
  }

  function newChat() {
    const fresh = createSession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
  }

  function deleteSession(id: string) {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (id !== activeId) return next;
      if (next.length) {
        setActiveId(next[0].id);
        return next;
      }
      const fresh = createSession();
      setActiveId(fresh.id);
      return [fresh];
    });
  }

  // 语言变化时重建 adapter（seedRef 稳定，保证连续喵叫的节奏）
  const adapter = useMemo(() => createMeowAdapter(locale, seedRef), [locale]);

  return (
    <div className="aui-shell">
      {/* 移动端遮罩：仅窄屏显示，点击收起侧栏 */}
      <div
        className={`aui-backdrop ${sidebarOpen ? 'aui-backdrop--visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      {/* 侧栏 */}
      <aside className={`aui-sidebar ${sidebarOpen ? '' : 'aui-sidebar--collapsed'}`}>
        <div className="aui-sidebar-top">
          <span className="aui-brand">{m.appName}</span>
          <button className="aui-icon-btn" onClick={() => setSidebarOpen(false)} aria-label={m.menu} title={m.menu}>
            <MenuIcon />
          </button>
        </div>

        <button className="aui-new-chat" onClick={newChat}>
          <PlusIcon />
          <span>{m.newChat}</span>
        </button>

        <div className="aui-history">
          <span className="aui-history-label">{m.history}</span>
          {sessions.map((s) => (
            <div
              key={s.id}
              className={`aui-session ${s.id === activeId ? 'aui-session--active' : ''}`}
              onClick={() => setActiveId(s.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActiveId(s.id); }}
            >
              <span className="aui-session-title">{sessionTitle(s, m.newChat)}</span>
              <button
                className="aui-session-delete"
                onClick={(e) => { e.stopPropagation(); deleteSession(s.id); }}
                aria-label={m.deleteSession}
                title={m.deleteSession}
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>

        <div className="aui-sidebar-bottom">
          <div className="aui-locale-menu">
            <button
              className="aui-locale-btn"
              onClick={() => setLocaleMenuOpen((v) => !v)}
              aria-label={m.language}
              title={m.language}
              aria-haspopup="listbox"
              aria-expanded={localeMenuOpen}
            >
              <GlobeIcon />
              <span>{localeName(locale)}</span>
              <ChevronDownIcon />
            </button>
            {localeMenuOpen ? (
              <div className="aui-locale-list" role="listbox">
                {LOCALES.map((l) => (
                  <button
                    key={l}
                    className={`aui-locale-item ${l === locale ? 'aui-locale-item--active' : ''}`}
                    onClick={() => switchLocale(l)}
                    role="option"
                    aria-selected={l === locale}
                  >
                    {localeName(l)}
                    {l === locale ? <CheckIcon /> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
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

        {active ? (
          <ThreadShell
            key={active.id}
            locale={locale}
            adapter={adapter}
            session={active}
            m={m}
            onMessagesChange={(messages) => {
              setSessions((prev) => prev.map((s) => (s.id === activeId ? { ...s, messages } : s)));
            }}
          />
        ) : null}
      </main>
    </div>
  );
}

/** 线程子树：会话切换时整体重挂载，initialMessages 随之生效 */
function ThreadShell({
  locale, adapter, session, m, onMessagesChange,
}: {
  locale: MeowLocale;
  adapter: ReturnType<typeof createMeowAdapter>;
  session: ChatSession;
  m: ReturnType<typeof t>;
  onMessagesChange: (messages: ChatSession['messages']) => void;
}) {
  const runtime = useLocalRuntime(adapter, { initialMessages: toInitialMessages(session) });
  return (
    <ThreadBody session={session} m={m} runtime={runtime} onMessagesChange={onMessagesChange} />
  );
}

function ThreadBody({
  session, m, runtime, onMessagesChange,
}: {
  session: ChatSession;
  m: ReturnType<typeof t>;
  runtime: ReturnType<typeof useLocalRuntime>;
  onMessagesChange: (messages: ChatSession['messages']) => void;
}) {
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <ThreadRuntime session={session} m={m} onMessagesChange={onMessagesChange} />
    </AssistantRuntimeProvider>
  );
}

/** Provider 内部：读取运行时消息并回写会话状态 */
function ThreadRuntime({
  session, m, onMessagesChange,
}: {
  session: ChatSession;
  m: ReturnType<typeof t>;
  onMessagesChange: (messages: ChatSession['messages']) => void;
}) {
  // 运行时消息 → 会话状态：流式期间防抖回写，结束后落库
  const messages = useAuiState((s) => s.thread.messages);
  const knownAtRef = useRef<Record<string, number>>(
    Object.fromEntries(session.messages.map((msg) => [msg.id, msg.createdAt])),
  );
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = fromThreadMessages(messages, knownAtRef.current);
      const prev = session.messages;
      const unchanged = next.length === prev.length
        && next.every((msg, i) => msg.id === prev[i]?.id && msg.text === prev[i]?.text);
      if (!unchanged) onMessagesChange(next);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [messages, onMessagesChange, session.messages]);
  return (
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
