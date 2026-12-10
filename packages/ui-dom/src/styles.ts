/**
 * CatGPT 的视觉样式（仅 DOM 端）。
 * 设计方向：暖纸编辑风（Warm Paper Editorial）
 *  - 米白纸底 + 细密纸纹，深墨绿侧栏，赤陶朱砂点缀
 *  - 衬线标题 + 无衬线正文，留白克制、层次清晰
 *  - 不使用常见的紫色渐变 / 玻璃拟态模板感
 * 以字符串注入，避免各端 HTML 模板重复维护样式。
 */
export const CSS = `
:root {
  --paper: #f7f4ec;
  --paper-raised: #fffdf7;
  --ink: #26251f;
  --ink-soft: #6f6b5e;
  --ink-faint: #a8a294;
  --line: #e5dfd1;
  --forest: #1f3b34;
  --forest-hover: #2c5047;
  --forest-text: #d8ddd2;
  --clay: #c0533a;
  --clay-soft: #f6e7df;
  --radius: 4px;
  --serif: "Songti SC", "Noto Serif SC", "Source Han Serif SC", Georgia, "Times New Roman", serif;
  --sans: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
}
* { box-sizing: border-box; }
html, body, #root { height: 100%; margin: 0; }
body {
  font-family: var(--sans);
  color: var(--ink);
  background-color: var(--paper);
  background-image:
    radial-gradient(circle at 18% 12%, rgba(192,83,58,.045) 0, transparent 42%),
    radial-gradient(circle at 82% 88%, rgba(31,59,52,.05) 0, transparent 46%),
    url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.045'/%3E%3C/svg%3E");
  -webkit-font-smoothing: antialiased;
}
button { font-family: inherit; }
.app-shell { display: flex; height: 100vh; width: 100%; overflow: hidden; }

/* ---------- 侧栏：深墨绿 ---------- */
.sidebar {
  width: 272px; flex: 0 0 272px; background: var(--forest); color: var(--forest-text);
  display: flex; flex-direction: column; padding: 18px 14px; position: relative;
  transition: width .24s cubic-bezier(.2,.7,.3,1), flex-basis .24s cubic-bezier(.2,.7,.3,1), opacity .18s ease;
}
.sidebar::after {
  content: ''; position: absolute; top: 0; right: 0; bottom: 0; width: 1px;
  background: linear-gradient(to bottom, transparent, rgba(255,255,255,.14), transparent);
}
.sidebar--collapsed { width: 0; flex-basis: 0; padding: 0; opacity: 0; overflow: hidden; }
.sidebar-top { padding: 2px 2px 18px; width: 100%; border-bottom: 1px solid rgba(255,255,255,.1); }
.sidebar-brand {
  font-family: var(--serif); font-weight: 700; font-size: 19px; color: #f3efe3;
  letter-spacing: 1px;
}
.sidebar-top .icon-btn { color: var(--forest-text); }
.sidebar-top .icon-btn:hover { background: var(--forest-hover); color: #fff; }
.new-chat-btn {
  width: 100%; justify-content: flex-start; display: inline-flex; align-items: center; gap: 9px;
  padding: 11px 14px; background: var(--clay); color: #fff8f3; border: none; border-radius: var(--radius);
  font-size: 13px; font-weight: 600; letter-spacing: .5px; cursor: pointer;
  transition: background .16s ease, transform .12s ease;
}
.new-chat-btn:hover { background: #d2604a; transform: translateY(-1px); }
.session-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 3px; margin: 14px -4px 0; padding: 0 4px; }
.session-list::-webkit-scrollbar { width: 5px; }
.session-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,.16); border-radius: 3px; }
.session-item {
  display: flex; align-items: center; gap: 10px; padding: 10px 11px; border-radius: var(--radius);
  font-size: 13px; cursor: pointer; color: var(--forest-text);
  border-left: 2px solid transparent; transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.session-item:hover { background: var(--forest-hover); color: #fff; }
.session-item--active { background: var(--forest-hover); color: #fff; border-left-color: var(--clay); }
.session-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.session-item svg { flex: 0 0 auto; opacity: .7; }
.session-delete { opacity: 0; color: var(--forest-text); }
.session-item:hover .session-delete { opacity: 1; }
.session-delete:hover { color: #ffb4a4; }
.sidebar-bottom { border-top: 1px solid rgba(255,255,255,.1); padding-top: 12px; display: flex; flex-direction: column; gap: 8px; }
.sidebar-bottom .icon-btn { justify-content: flex-start; width: auto; height: auto; color: var(--forest-text); white-space: nowrap; }
.sidebar-bottom .icon-btn:hover { background: var(--forest-hover); color: #fff; }
.sidebar-version { font-size: 10.5px; color: rgba(216,221,210,.55); line-height: 1.6; display: block; white-space: normal; word-break: break-word; }

/* ---------- 主区 ---------- */
.main { flex: 1; min-width: 0; display: flex; flex-direction: column; height: 100%; }
.main-header {
  height: 66px; flex: 0 0 66px; padding: 0 30px; border-bottom: 1px solid var(--line);
  background: rgba(255,253,247,.6);
}
.main-title { font-family: var(--serif); font-weight: 700; font-size: 18px; letter-spacing: .5px; white-space: nowrap; }
.main-subtitle { color: var(--ink-faint); font-size: 12px; white-space: nowrap; letter-spacing: .3px; }
.main-header > span:first-child { min-width: 0; }
.main-header svg { color: var(--clay); }
.icon-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  width: 34px; height: 34px; border: none; border-radius: var(--radius); background: transparent;
  color: var(--ink-soft); cursor: pointer; transition: background .15s ease, color .15s ease;
}
.icon-btn:hover { background: var(--clay-soft); color: var(--clay); }

.thread { flex: 1; overflow-y: auto; padding: 34px 28px 44px; }
.thread::-webkit-scrollbar { width: 8px; }
.thread::-webkit-scrollbar-thumb { background: #dcd5c4; border-radius: 4px; }
.messages { max-width: 720px; margin: 0 auto; }
.row { align-items: flex-start; }
.row--user { flex-direction: row-reverse; }
.avatar {
  width: 32px; height: 32px; flex: 0 0 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  margin-top: 18px;
}
.avatar--cat { background: var(--forest); color: #f3efe3; }
.avatar--user { background: var(--clay-soft); color: var(--clay); }
.bubble-wrap { max-width: min(78%, 600px); display: flex; flex-direction: column; gap: 5px; }
.row--user .bubble-wrap { align-items: flex-end; }
.bubble-author {
  color: var(--ink-faint); font-size: 11px; padding: 0 3px; letter-spacing: 1px;
  text-transform: uppercase;
}
.bubble {
  padding: 12px 17px; border-radius: var(--radius); line-height: 1.75; font-size: 15px;
  word-break: break-word; white-space: pre-wrap;
}
.bubble--cat {
  background: var(--paper-raised); color: var(--ink); border: 1px solid var(--line);
  border-left: 3px solid var(--forest); box-shadow: 0 2px 10px rgba(38,37,31,.035);
}
.bubble--user { background: var(--forest); color: #f6f3ea; border-left: 3px solid var(--clay); }
.copy-btn {
  align-self: flex-start; border: none; background: transparent; color: var(--ink-faint);
  cursor: pointer; padding: 3px 5px; border-radius: var(--radius); transition: color .15s ease;
}
.copy-btn:hover { color: var(--clay); }
.thinking { color: var(--ink-soft); font-size: 13px; font-style: italic; }
.cursor { display: inline-block; width: 2px; height: 1em; background: var(--clay); margin-left: 2px; vertical-align: -2px; animation: blink 1s steps(2) infinite; }
@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }

/* ---------- 空状态 ---------- */
.empty { height: 100%; max-width: 720px; margin: 0 auto; text-align: center; gap: 12px; }
.empty-logo {
  position: relative; width: 78px; height: 78px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  background: var(--forest); color: #f3efe3; box-shadow: 0 10px 28px rgba(31,59,52,.18);
  animation: rise .7s cubic-bezier(.2,.8,.3,1) both;
}
.empty-logo::after {
  content: ''; position: absolute; inset: -7px; border-radius: 50%;
  border: 1px solid rgba(192,83,58,.35); pointer-events: none;
}
.empty-logo svg { position: relative; z-index: 1; }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
.empty-title {
  font-family: var(--serif); font-size: 32px; font-weight: 700; letter-spacing: 2px;
  margin-top: 10px; animation: rise .7s .08s cubic-bezier(.2,.8,.3,1) both;
}
.empty-sub { color: var(--ink-soft); font-size: 14px; letter-spacing: .5px; animation: rise .7s .16s cubic-bezier(.2,.8,.3,1) both; }
.suggestions { margin-top: 22px; flex-wrap: wrap; justify-content: center; animation: rise .7s .24s cubic-bezier(.2,.8,.3,1) both; }
.suggestion {
  display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border: 1px solid var(--line);
  border-radius: var(--radius); color: var(--ink-soft); font-size: 13px; cursor: pointer; background: var(--paper-raised);
  transition: border-color .15s ease, transform .15s ease, color .15s ease;
}
.suggestion:hover { border-color: var(--clay); color: var(--clay); transform: translateY(-2px); }
.suggestion svg { color: var(--clay); }

/* ---------- 输入框 ---------- */
.composer-wrap { padding: 10px 28px 20px; background: linear-gradient(to top, var(--paper) 72%, rgba(247,244,236,0)); }
.composer {
  max-width: 720px; margin: 0 auto; display: flex; align-items: flex-end; gap: 10px;
  border: 1px solid var(--line); border-radius: var(--radius); padding: 11px 12px 11px 16px;
  background: var(--paper-raised); box-shadow: 0 6px 20px rgba(38,37,31,.05);
  transition: border-color .15s ease, box-shadow .15s ease;
}
.composer:focus-within { border-color: var(--forest); box-shadow: 0 6px 22px rgba(31,59,52,.1); }
.composer textarea, .composer input {
  flex: 1; resize: none; border: none; outline: none; font-size: 15px; line-height: 1.6;
  padding: 5px 0; color: var(--ink); background: transparent; max-height: 160px; min-height: 28px;
  font-family: inherit;
}
.composer textarea::placeholder, .composer input::placeholder { color: var(--ink-faint); }
.send-btn {
  width: 36px; height: 36px; flex: 0 0 36px; border: none; border-radius: var(--radius); cursor: pointer;
  background: var(--clay); color: #fff8f3; display: flex; align-items: center; justify-content: center;
  transition: transform .12s ease, opacity .15s ease, background .15s ease;
}
.send-btn:hover:not(:disabled) { background: #d2604a; transform: scale(1.04); }
.send-btn:disabled { opacity: .35; cursor: default; }
.disclaimer { display: block; text-align: center; color: var(--ink-faint); font-size: 11px; margin-top: 11px; letter-spacing: .5px; }

@media (max-width: 720px) {
  .sidebar { position: absolute; z-index: 10; height: 100%; box-shadow: 8px 0 30px rgba(0,0,0,.22); }
  .main-subtitle { display: none; }
  .main-header, .thread, .composer-wrap { padding-left: 16px; padding-right: 16px; }
  .suggestions { flex-direction: column; align-items: center; }
  .empty-logo::after { display: none; }
}
`;
