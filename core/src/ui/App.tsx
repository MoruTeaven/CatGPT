import { useEffect, useRef, useState } from 'react';
import {
  appendMessage,
  createSession,
  loadSessions,
  saveSessions,
  sessionTitle,
  type ChatSession,
} from '../domain/chat';
import { generateMeow, type MeowLocale } from '../domain/meow';
import { detectLocale, localeName, LOCALES, t } from '../i18n';
import type { PlatformAdapter } from '../platform/adapter';
import { Box, Button, Icon, Input, Stack, Text } from './primitives';

/** 打字机效果：把回复逐字显示，模拟真实 AI 输出 */
function useTypewriter(text: string | null, speed = 45) {
  const [shown, setShown] = useState('');
  useEffect(() => {
    if (text === null) { setShown(''); return; }
    let i = 0;
    setShown('');
    const timer = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return shown;
}

/**
 * CatGPT 主界面：ChatGPT 式双栏布局。
 * 只用语义组件（BUILD-SPEC §3.5），视觉由端侧 ui-dom 注入。
 */
export function App({ adapter }: { adapter: PlatformAdapter }) {
  const [locale, setLocale] = useState<MeowLocale>(() => detectLocale(adapter.language));
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [replying, setReplying] = useState(false);
  const [pendingReply, setPendingReply] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const seedRef = useRef(0);
  const bottomRef = useRef<unknown>(null);

  const m = t(locale);
  const storage = adapter.capabilities.get('storage');
  const active = sessions.find((s) => s.id === activeId) ?? null;
  const shownReply = useTypewriter(pendingReply);

  // 首次加载会话与语言
  useEffect(() => {
    void loadSessions(storage).then((loaded) => {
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
        if (saved && LOCALES.includes(saved)) setLocale(saved);
      });
    }
  }, [storage]);

  // 会话变化即持久化；回复打字期间不落库，结束后再存
  useEffect(() => {
    if (!replying) void saveSessions(storage, sessions);
  }, [sessions, storage, replying]);

  // 自动滚动到底部
  useEffect(() => {
    const el = bottomRef.current as { scrollIntoView?: (opts: { behavior: string; block: string }) => void } | null;
    el?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
  }, [sessions, pendingReply, replying]);

  function switchLocale() {
    const next = LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length];
    setLocale(next);
    if (storage) void storage.set('locale', next);
  }

  function newChat() {
    const fresh = createSession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    setDraft('');
  }

  function updateActive(updater: (s: ChatSession) => ChatSession) {
    if (!activeId) return;
    setSessions((prev) => prev.map((s) => (s.id === activeId ? updater(s) : s)));
  }

  function send() {
    const text = draft.trim();
    if (!text || !active || replying) return;
    seedRef.current += 1;
    updateActive((s) => appendMessage(s, 'user', text));
    setDraft('');
    setReplying(true);

    const reply = generateMeow(text, locale, seedRef.current);
    // 模拟“正在思考”：随机 500~1200ms
    const think = 500 + ((text.length * 137) % 700);
    setTimeout(() => {
      setPendingReply(reply);
      const typed = Math.max(600, reply.length * 45);
      setTimeout(() => {
        updateActive((s) => appendMessage(s, 'cat', reply));
        setPendingReply(null);
        setReplying(false);
      }, typed + 120);
    }, think);
  }

  async function copyMessage(id: string, text: string) {
    try {
      await adapter.copyText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
    } catch {
      // 静默失败
    }
  }

  const suggestions = [
    locale === 'zh-CN' || locale === 'zh-TW' ? '给我讲个笑话' : 'Tell me a joke',
    locale === 'ja-JP' ? '今日の天気は？' : locale === 'ko-KR' ? '오늘 날씨 어때?' : '写一首诗',
    locale === 'en-US' ? 'Explain quantum physics' : '帮我做个决定',
  ];

  return (
    <Box className="app-shell">
      {/* 侧栏 */}
      <Box className={`sidebar ${sidebarOpen ? '' : 'sidebar--collapsed'}`}>
        <Stack direction="column" gap={0} style={{ height: '100%' }}>
          <Stack direction="column" gap={10} className="sidebar-top">
            <Stack direction="row" justify="space-between" align="center" style={{ width: '100%' }}>
              <Text size="caption" className="sidebar-brand">{m.appName}</Text>
              <Button className="icon-btn" onPress={() => setSidebarOpen(false)} ariaLabel={m.menu} title={m.menu}>
                <Icon name="sidebar" size={18} />
              </Button>
            </Stack>
            <Button className="new-chat-btn" onPress={newChat}>
              <Icon name="plus" size={16} />
              <Text size="caption">{m.newChat}</Text>
            </Button>
          </Stack>

          <Box className="session-list">
            {sessions.map((s) => (
              <Box
                key={s.id}
                className={`session-item ${s.id === activeId ? 'session-item--active' : ''}`}
                onClick={() => setActiveId(s.id)}
              >
                <Icon name="message" size={15} />
                <Text size="caption" className="session-title">{sessionTitle(s, m.newChat)}</Text>
                <Button
                  className="icon-btn session-delete"
                  ariaLabel={m.clear}
                  title={m.clear}
                  onPress={() => {
                    setSessions((prev) => {
                      const next = prev.filter((x) => x.id !== s.id);
                      if (s.id === activeId) {
                        if (next.length) setActiveId(next[0].id);
                        else { const fresh = createSession(); setActiveId(fresh.id); return [fresh]; }
                      }
                      return next;
                    });
                  }}
                >
                  <Icon name="trash" size={14} />
                </Button>
              </Box>
            ))}
          </Box>

          <Box className="sidebar-bottom">
            <Button className="icon-btn" onPress={switchLocale} ariaLabel={m.language} title={m.language}>
              <Icon name="globe" size={16} />
              <Text size="caption">{localeName(locale)}</Text>
            </Button>
            <Text size="caption" className="sidebar-version">{m.footer}</Text>
          </Box>
        </Stack>
      </Box>

      {/* 主区 */}
      <Stack direction="column" className="main">
        <Stack direction="row" align="center" justify="space-between" className="main-header">
          <Stack direction="row" align="center" gap={10}>
            {!sidebarOpen ? (
              <Button className="icon-btn" onPress={() => setSidebarOpen(true)} ariaLabel={m.menu} title={m.menu}>
                <Icon name="sidebar" size={18} />
              </Button>
            ) : null}
            <Icon name="cat" size={22} />
            <Text size="body" className="main-title">{m.appName}</Text>
            <Text size="caption" className="main-subtitle">{m.tagline}</Text>
          </Stack>
          <Button className="icon-btn" onPress={() => updateActive((s) => ({ ...s, messages: [] }))} ariaLabel={m.clear} title={m.clear}>
            <Icon name="trash" size={17} />
          </Button>
        </Stack>

        <Box className="thread">
          {!active || active.messages.length === 0 ? (
            <Stack direction="column" align="center" justify="center" className="empty">
              <Box className="empty-logo"><Icon name="cat" size={44} /></Box>
              <Text size="title" className="empty-title">{m.appName}</Text>
              <Text size="caption" className="empty-sub">{m.about}</Text>
              <Stack direction="row" gap={10} className="suggestions">
                {suggestions.map((s) => (
                  <Box key={s} className="suggestion" onClick={() => setDraft(s)}>
                    <Icon name="sparkles" size={15} />
                    <Text size="caption">{s}</Text>
                  </Box>
                ))}
              </Stack>
            </Stack>
          ) : (
            <Stack direction="column" gap={18} className="messages">
              {active.messages.map((msg) => (
                <Stack key={msg.id} direction="row" gap={12} className={msg.role === 'user' ? 'row row--user' : 'row'}>
                  <Box className={`avatar ${msg.role === 'cat' ? 'avatar--cat' : 'avatar--user'}`}>
                    <Icon name={msg.role === 'cat' ? 'cat' : 'edit'} size={17} />
                  </Box>
                  <Stack direction="column" gap={6} className="bubble-wrap">
                    <Text size="caption" className="bubble-author">{msg.role === 'cat' ? m.cat : m.you}</Text>
                    <Box className={`bubble ${msg.role === 'cat' ? 'bubble--cat' : 'bubble--user'}`}>
                      <Text>{msg.text}</Text>
                    </Box>
                    {msg.role === 'cat' ? (
                      <Button className="copy-btn" onPress={() => void copyMessage(msg.id, msg.text)} ariaLabel={m.copy} title={m.copy}>
                        <Icon name={copiedId === msg.id ? 'check' : 'copy'} size={14} />
                      </Button>
                    ) : null}
                  </Stack>
                </Stack>
              ))}

              {replying ? (
                <Stack direction="row" gap={12} className="row">
                  <Box className="avatar avatar--cat"><Icon name="cat" size={17} /></Box>
                  <Stack direction="column" gap={6} className="bubble-wrap">
                    <Text size="caption" className="bubble-author">{m.cat}</Text>
                    {pendingReply === null ? (
                      <Box className="bubble bubble--cat thinking">
                        <Text size="caption">{m.thinking}</Text>
                      </Box>
                    ) : (
                      <Box className="bubble bubble--cat">
                        <Text>{shownReply}<Box className="cursor" /></Text>
                      </Box>
                    )}
                  </Stack>
                </Stack>
              ) : null}
              <Box elementRef={(el) => { bottomRef.current = el; }} style={{ height: 1 }} />
            </Stack>
          )}
        </Box>

        <Box className="composer-wrap">
          <Box className="composer">
            <Input
              value={draft}
              onChange={setDraft}
              placeholder={m.placeholder}
              ariaLabel={m.placeholder}
              multiline
              onKeyDown={(key) => { if (key === 'Enter' && !key.includes('Shift')) send(); }}
            />
            <Button className="send-btn" onPress={send} disabled={!draft.trim() || replying} ariaLabel={m.send}>
              <Icon name={replying ? 'stop' : 'send'} size={18} />
            </Button>
          </Box>
          <Text size="caption" className="disclaimer">{m.footer}</Text>
        </Box>
      </Stack>
    </Box>
  );
}
