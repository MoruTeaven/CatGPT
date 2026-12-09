import { useEffect, useState } from 'react';
import { generateMeow, type MeowLocale } from '../domain/meow';
import { detectLocale, localeName, LOCALES, t } from '../i18n';
import type { PlatformAdapter } from '../platform/adapter';
import { Box, Button, Icon, Input, Stack, Text } from './primitives';

interface ChatMessage {
  id: number;
  role: 'user' | 'cat';
  text: string;
}

/**
 * 喵 GPT 主界面。
 * 只用语义组件（BUILD-SPEC §3.5），由端侧 ui-dom 注入 DOM 实现。
 * 全部逻辑在本地完成，不发任何网络请求。
 */
export function App({ adapter }: { adapter: PlatformAdapter }) {
  const [locale, setLocale] = useState<MeowLocale>(() => detectLocale(adapter.language));
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [seed, setSeed] = useState(0);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const m = t(locale);
  const storage = adapter.capabilities.get('storage');

  // 记住用户上次选择的语言（能力降级：无存储时忽略）
  useEffect(() => {
    if (!storage) return;
    void storage.get<MeowLocale>('locale').then((saved) => {
      if (saved && LOCALES.includes(saved)) setLocale(saved);
    });
  }, [storage]);

  function switchLocale() {
    const next = LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length];
    setLocale(next);
    if (storage) void storage.set('locale', next);
  }

  function send() {
    const text = draft.trim();
    if (!text) return;
    const nextSeed = seed + 1;
    const reply = generateMeow(text, locale, nextSeed);
    setMessages((prev) => [
      ...prev,
      { id: nextSeed * 2 - 1, role: 'user', text },
      { id: nextSeed * 2, role: 'cat', text: reply },
    ]);
    setSeed(nextSeed);
    setDraft('');
  }

  async function copyMessage(id: number, text: string) {
    try {
      await adapter.copyText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
    } catch {
      // 复制失败时保持安静——本喵不会说话，只会喵。
    }
  }

  return (
    <Stack
      direction="column"
      gap={14}
      padding={16}
      style={{
        maxWidth: 720,
        minHeight: '100vh',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      <Stack direction="row" justify="space-between" align="center">
        <Stack direction="row" gap={10} align="center">
          <Icon name="cat" size={30} color="#7c5cff" />
          <Stack direction="column" gap={2}>
            <Text size="title" style={{ fontWeight: 700 }}>{m.appName}</Text>
            <Text size="caption" color="#8a8a9a">{m.tagline}</Text>
          </Stack>
        </Stack>
        <Button onPress={switchLocale} ariaLabel={m.language} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="globe" size={16} />
          <Text size="caption">{localeName(locale)}</Text>
        </Button>
      </Stack>

      <Box
        style={{
          flex: 1,
          minHeight: 240,
          maxHeight: '60vh',
          overflowY: 'auto',
          border: '1px solid #e6e6ef',
          borderRadius: 14,
          padding: 14,
          background: '#ffffff',
        }}
      >
        <Stack direction="column" gap={12}>
          <Stack direction="row">
            <Box style={{ maxWidth: '82%', background: '#f0edff', borderRadius: '14px 14px 14px 4px', padding: '10px 14px' }}>
              <Text size="caption" color="#7c5cff" style={{ fontWeight: 600 }}>{m.cat}</Text>
              <Text>{m.welcome}</Text>
            </Box>
          </Stack>

          {messages.map((msg) => (
            <Stack key={msg.id} direction="row" justify={msg.role === 'user' ? 'flex-end' : 'flex-start'}>
              <Stack direction="column" gap={4} style={{ maxWidth: '82%' }}>
                <Box
                  style={{
                    background: msg.role === 'user' ? '#7c5cff' : '#f0edff',
                    borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    padding: '10px 14px',
                  }}
                >
                  <Text size="caption" color={msg.role === 'user' ? '#e9e4ff' : '#7c5cff'} style={{ fontWeight: 600 }}>
                    {msg.role === 'user' ? m.you : m.cat}
                  </Text>
                  <Text style={{ color: msg.role === 'user' ? '#ffffff' : '#2b2b3a', wordBreak: 'break-word' }}>{msg.text}</Text>
                </Box>
                {msg.role === 'cat' ? (
                  <Button
                    onPress={() => void copyMessage(msg.id, msg.text)}
                    ariaLabel={m.copy}
                    style={{ alignSelf: 'flex-start', border: 'none', background: 'transparent', padding: 2, color: '#9a9aab' }}
                  >
                    <Icon name={copiedId === msg.id ? 'check' : 'copy'} size={14} />
                  </Button>
                ) : null}
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Box>

      <Stack direction="row" gap={8} align="center" style={{ flexWrap: 'wrap' }}>
        <Box style={{ flex: 1, minWidth: 200 }}>
          <Input
            value={draft}
            onChange={setDraft}
            placeholder={m.placeholder}
            ariaLabel={m.placeholder}
            onKeyDown={(key) => { if (key === 'Enter' && draft.trim()) send(); }}
          />
        </Box>
        <Button onPress={send} disabled={!draft.trim()} ariaLabel={m.send} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#7c5cff', color: '#fff', borderColor: '#7c5cff' }}>
          <Icon name="send" size={16} color="#ffffff" />
          <Text size="caption" style={{ color: '#ffffff' }}>{m.send}</Text>
        </Button>
        <Button onPress={() => setMessages([])} ariaLabel={m.clear} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="trash" size={16} />
          <Text size="caption">{m.clear}</Text>
        </Button>
      </Stack>

      <Text size="caption" color="#a0a0ae" style={{ textAlign: 'center' }}>
        {m.footer} · {__APP_VERSION__} · {__PLATFORM__}
      </Text>
    </Stack>
  );
}
