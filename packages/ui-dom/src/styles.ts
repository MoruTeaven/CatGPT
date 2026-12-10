/**
 * 喵 GPT 的视觉样式（仅 DOM 端）。
 * 参考成熟 AI 助手的双栏布局：深色侧栏 + 浅色对话区，克制的紫色点缀。
 * 以字符串注入，避免各端 HTML 模板重复维护样式。
 */
export const CSS = `
:root {
  --cg-bg: #ffffff;
  --cg-panel: #17171c;
  --cg-panel-hover: #26262e;
  --cg-panel-text: #b9b9c4;
  --cg-text: #23232b;
  --cg-muted: #8b8b98;
  --cg-line: #ebebf0;
  --cg-accent: #7c5cff;
  --cg-accent-soft: #f2efff;
  --cg-bubble: #f7f7fa;
  --cg-radius: 14px;
}
* { box-sizing: border-box; }
html, body, #root { height: 100%; margin: 0; }
body {
  font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
  color: var(--cg-text);
  background: var(--cg-bg);
  -webkit-font-smoothing: antialiased;
}
button { font-family: inherit; }
.app-shell { display: flex; height: 100vh; width: 100%; overflow: hidden; background: var(--cg-bg); }

/* ---------- 侧栏 ---------- */
.sidebar {
  width: 268px; flex: 0 0 268px; background: var(--cg-panel); color: var(--cg-panel-text);
  display: flex; flex-direction: column; padding: 12px; transition: width .22s ease, flex-basis .22s ease, opacity .18s ease;
}
.sidebar--collapsed { width: 0; flex-basis: 0; padding: 0; opacity: 0; overflow: hidden; }
.sidebar-top { padding: 4px 2px 14px; width: 100%; }
.sidebar-brand { font-weight: 700; font-size: 14px; color: #fff; letter-spacing: .3px; }
.new-chat-btn { width: 100%; justify-content: flex-start; }
.new-chat-btn {
  display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px;
  background: #ffffff; color: #1c1c22; border: none; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer;
  transition: transform .12s ease, background .15s ease;
}
.new-chat-btn:hover { background: #f3f2ff; transform: translateY(-1px); }
.session-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 2px; margin: 0 -4px; padding: 0 4px; }
.session-list::-webkit-scrollbar { width: 6px; }
.session-list::-webkit-scrollbar-thumb { background: #3a3a45; border-radius: 3px; }
.session-item {
  display: flex; align-items: center; gap: 9px; padding: 10px 10px; border-radius: 9px;
  font-size: 13px; cursor: pointer; color: var(--cg-panel-text); transition: background .15s ease, color .15s ease;
}
.session-item:hover { background: var(--cg-panel-hover); color: #fff; }
.session-item--active { background: #2b2b35; color: #fff; }
.session-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.session-delete { opacity: 0; color: var(--cg-panel-text); }
.session-item:hover .session-delete { opacity: 1; }
.session-delete:hover { color: #ff8080; }
.sidebar-bottom { border-top: 1px solid #2b2b33; padding-top: 10px; display: flex; flex-direction: column; gap: 8px; }
.sidebar-bottom .icon-btn { justify-content: flex-start; width: auto; height: auto; color: var(--cg-panel-text); white-space: nowrap; }
.sidebar-bottom .icon-btn:hover { background: var(--cg-panel-hover); color: #fff; }
.sidebar-version { font-size: 11px; color: #6d6d7a; line-height: 1.5; display: block; white-space: normal; word-break: break-word; }

/* ---------- 主区 ---------- */
.main { flex: 1; min-width: 0; display: flex; flex-direction: column; height: 100%; }
.main-header {
  height: 60px; flex: 0 0 60px; padding: 0 22px; border-bottom: 1px solid var(--cg-line);
}
.main-title { font-weight: 700; font-size: 15px; white-space: nowrap; }
.main-subtitle { color: var(--cg-muted); font-size: 12px; white-space: nowrap; }
.main-header > span:first-child { min-width: 0; }
.icon-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  width: 34px; height: 34px; border: none; border-radius: 9px; background: transparent;
  color: var(--cg-muted); cursor: pointer; transition: background .15s ease, color .15s ease;
}
.icon-btn:hover { background: var(--cg-bubble); color: var(--cg-text); }

.thread { flex: 1; overflow-y: auto; padding: 28px 20px 40px; }
.thread::-webkit-scrollbar { width: 8px; }
.thread::-webkit-scrollbar-thumb { background: #e0e0e7; border-radius: 4px; }
.messages { max-width: 760px; margin: 0 auto; }
.row { align-items: flex-start; }
.row--user { flex-direction: row-reverse; }
.avatar {
  width: 34px; height: 34px; flex: 0 0 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center;
}
.avatar--cat { background: var(--cg-accent-soft); color: var(--cg-accent); }
.avatar--user { background: #ececf1; color: #5a5a68; }
.bubble-wrap { max-width: min(78%, 620px); display: flex; flex-direction: column; gap: 5px; }
.row--user .bubble-wrap { align-items: flex-end; }
.bubble-author { color: var(--cg-muted); font-size: 12px; padding: 0 4px; }
.bubble {
  padding: 12px 16px; border-radius: var(--cg-radius); line-height: 1.7; font-size: 15px;
  word-break: break-word; white-space: pre-wrap;
}
.bubble--cat { background: var(--cg-bubble); border-top-left-radius: 4px; }
.bubble--user { background: var(--cg-accent); color: #fff; border-top-right-radius: 4px; }
.copy-btn {
  align-self: flex-start; border: none; background: transparent; color: var(--cg-muted);
  cursor: pointer; padding: 3px 5px; border-radius: 6px; transition: color .15s ease;
}
.copy-btn:hover { color: var(--cg-accent); }
.thinking { color: var(--cg-muted); font-size: 13px; }
.cursor { display: inline-block; width: 2px; height: 1em; background: var(--cg-accent); margin-left: 2px; vertical-align: -2px; animation: blink 1s steps(2) infinite; }
@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }

/* ---------- 空状态 ---------- */
.empty { height: 100%; max-width: 760px; margin: 0 auto; text-align: center; gap: 14px; }
.empty-logo {
  width: 76px; height: 76px; border-radius: 22px; display: flex; align-items: center; justify-content: center;
  background: linear-gradient(145deg, #efeaff, #f7f5ff); color: var(--cg-accent);
  box-shadow: 0 12px 30px rgba(124, 92, 255, .14); animation: float 5s ease-in-out infinite;
}
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
.empty-title { font-size: 28px; font-weight: 700; letter-spacing: -.5px; }
.empty-sub { color: var(--cg-muted); font-size: 14px; }
.suggestions { margin-top: 20px; flex-wrap: wrap; justify-content: center; }
.suggestion {
  display: inline-flex; align-items: center; gap: 8px; padding: 11px 16px; border: 1px solid var(--cg-line);
  border-radius: 12px; color: #5a5a68; font-size: 13px; cursor: pointer; background: #fff;
  transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}
.suggestion:hover { border-color: var(--cg-accent); transform: translateY(-2px); box-shadow: 0 6px 18px rgba(124,92,255,.1); }
.suggestion svg { color: var(--cg-accent); }

/* ---------- 输入框 ---------- */
.composer-wrap { padding: 12px 20px 18px; background: linear-gradient(to top, #fff 70%, rgba(255,255,255,0)); }
.composer {
  max-width: 760px; margin: 0 auto; display: flex; align-items: flex-end; gap: 10px;
  border: 1px solid #dcdce4; border-radius: 18px; padding: 10px 10px 10px 16px; background: #fff;
  box-shadow: 0 8px 24px rgba(20,20,40,.06); transition: border-color .15s ease, box-shadow .15s ease;
}
.composer:focus-within { border-color: var(--cg-accent); box-shadow: 0 8px 28px rgba(124,92,255,.12); }
.composer textarea, .composer input {
  flex: 1; resize: none; border: none; outline: none; font-size: 15px; line-height: 1.6;
  padding: 6px 0; color: var(--cg-text); background: transparent; max-height: 160px; min-height: 28px;
  font-family: inherit;
}
.send-btn {
  width: 38px; height: 38px; flex: 0 0 38px; border: none; border-radius: 12px; cursor: pointer;
  background: var(--cg-accent); color: #fff; display: flex; align-items: center; justify-content: center;
  transition: transform .12s ease, opacity .15s ease;
}
.send-btn:hover:not(:disabled) { transform: scale(1.05); }
.send-btn:disabled { opacity: .4; cursor: default; }
.disclaimer { display: block; text-align: center; color: #b0b0ba; font-size: 11px; margin-top: 10px; }

@media (max-width: 720px) {
  .sidebar { position: absolute; z-index: 10; height: 100%; box-shadow: 8px 0 30px rgba(0,0,0,.2); }
  .main-subtitle { display: none; }
  .suggestions { flex-direction: column; align-items: center; }
}
`;
