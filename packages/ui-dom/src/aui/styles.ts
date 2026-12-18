/**
 * assistant-ui 界面样式。
 * 沿用「暖纸编辑风」：米白纸底、深墨绿侧栏、赤陶朱砂点缀。
 */
export const AUI_CSS = `
:root {
  --aui-paper: #f7f4ec;
  --aui-raised: #fffdf7;
  --aui-ink: #26251f;
  --aui-ink-soft: #6f6b5e;
  --aui-ink-faint: #a8a294;
  --aui-line: #e5dfd1;
  --aui-forest: #1f3b34;
  --aui-forest-hover: #2c5047;
  --aui-clay: #c0533a;
  --aui-clay-soft: #f6e7df;
  --aui-serif: "Songti SC", "Noto Serif SC", Georgia, serif;
}
.aui-shell { display: flex; height: 100vh; width: 100%; overflow: hidden; }

/* 侧栏 */
.aui-sidebar {
  width: 272px; flex: 0 0 272px; background: var(--aui-forest); color: #d8ddd2;
  display: flex; flex-direction: column; padding: 18px 14px; transition: width .24s, flex-basis .24s, opacity .18s;
}
.aui-sidebar--collapsed { width: 0; flex-basis: 0; padding: 0; opacity: 0; overflow: hidden; }
.aui-sidebar-top { display: flex; align-items: center; justify-content: space-between; padding: 2px 2px 18px; border-bottom: 1px solid rgba(255,255,255,.1); }
.aui-brand { font-family: var(--aui-serif); font-weight: 700; font-size: 19px; color: #f3efe3; letter-spacing: 1px; }
.aui-icon-btn {
  width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center;
  border: none; border-radius: 4px; background: transparent; color: inherit; cursor: pointer;
}
.aui-icon-btn:hover { background: var(--aui-forest-hover); color: #fff; }
.aui-new-chat {
  display: inline-flex; align-items: center; gap: 8px; width: 100%;
  padding: 9px 12px; border: none; border-radius: 4px;
  background: var(--aui-clay); color: #fff8f3; font-size: 13px; cursor: pointer;
}
.aui-new-chat:hover { background: #d2604a; }
.aui-history { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 2px; padding: 12px 2px 4px; }
.aui-history::-webkit-scrollbar { width: 6px; }
.aui-history::-webkit-scrollbar-thumb { background: rgba(255,255,255,.14); border-radius: 3px; }
.aui-history-label { font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(216,221,210,.45); padding: 0 10px 6px; }
.aui-session {
  display: flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 4px;
  cursor: pointer; font-size: 13px; color: rgba(216,221,210,.85);
}
.aui-session:hover { background: var(--aui-forest-hover); color: #fff; }
.aui-session--active { background: var(--aui-forest-hover); color: #fff; }
.aui-session-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aui-session-delete {
  flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border: none; border-radius: 3px; background: transparent;
  color: rgba(216,221,210,.45); cursor: pointer; opacity: 0;
}
.aui-session:hover .aui-session-delete { opacity: 1; }
.aui-session-delete:hover { background: rgba(192,83,58,.25); color: #f0a58c; }
.aui-sidebar-bottom { border-top: 1px solid rgba(255,255,255,.1); padding-top: 12px; display: flex; flex-direction: column; gap: 8px; }
.aui-locale-menu { position: relative; }
.aui-locale-btn { display: inline-flex; align-items: center; gap: 6px; background: transparent; border: none; color: #d8ddd2; font-size: 13px; cursor: pointer; padding: 6px; border-radius: 4px; width: 100%; justify-content: flex-start; }
.aui-locale-btn:hover { background: var(--aui-forest-hover); }
.aui-locale-list {
  position: absolute; bottom: calc(100% + 6px); left: 0; right: 0;
  display: flex; flex-direction: column; gap: 2px; padding: 6px;
  background: #2c5047; border: 1px solid rgba(255,255,255,.12); border-radius: 4px;
  box-shadow: 0 10px 28px rgba(0,0,0,.35); z-index: 20;
}
.aui-locale-item {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 7px 10px; border: none; border-radius: 3px; background: transparent;
  color: #d8ddd2; font-size: 13px; cursor: pointer; text-align: left;
}
.aui-locale-item:hover { background: var(--aui-forest-hover); color: #fff; }
.aui-locale-item--active { color: #fff; }
.aui-version { font-size: 10.5px; color: rgba(216,221,210,.55); line-height: 1.6; }

/* 主区 */
.aui-main { flex: 1; min-width: 0; display: flex; flex-direction: column; height: 100%; }
.aui-header {
  height: 66px; flex: 0 0 66px; padding: 0 30px; border-bottom: 1px solid var(--aui-line);
  background: rgba(255,253,247,.6); display: flex; align-items: center; gap: 10px;
}
.aui-header .aui-icon-btn { color: var(--aui-ink-soft); }
.aui-header .aui-icon-btn:hover { background: var(--aui-clay-soft); color: var(--aui-clay); }
.aui-header svg { color: var(--aui-clay); }
.aui-title { font-family: var(--aui-serif); font-weight: 700; font-size: 18px; letter-spacing: .5px; }
.aui-subtitle { color: var(--aui-ink-faint); font-size: 12px; }
.aui-thread-root { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.aui-viewport { flex: 1; overflow-y: auto; padding: 30px 28px 20px; }
.aui-viewport::-webkit-scrollbar { width: 8px; }
.aui-viewport::-webkit-scrollbar-thumb { background: #dcd5c4; border-radius: 4px; }

/* 消息 */
.aui-row { display: flex; gap: 12px; align-items: flex-start; max-width: 720px; margin: 0 auto 18px; }
.aui-row--user { flex-direction: row-reverse; }
.aui-avatar {
  width: 32px; height: 32px; flex: 0 0 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-top: 18px;
}
.aui-avatar--cat { background: var(--aui-forest); color: #f3efe3; }
.aui-avatar--user { background: var(--aui-clay-soft); color: var(--aui-clay); }
.aui-bubble-wrap { max-width: min(78%, 600px); display: flex; flex-direction: column; gap: 5px; }
.aui-row--user .aui-bubble-wrap { align-items: flex-end; }
.aui-author { color: var(--aui-ink-faint); font-size: 11px; padding: 0 3px; letter-spacing: 1px; text-transform: uppercase; }
.aui-bubble {
  padding: 12px 17px; border-radius: 4px; line-height: 1.75; font-size: 15px;
  word-break: break-word; white-space: pre-wrap;
}
.aui-bubble--cat { background: var(--aui-raised); color: var(--aui-ink); border: 1px solid var(--aui-line); border-left: 3px solid var(--aui-forest); box-shadow: 0 2px 10px rgba(38,37,31,.035); }
.aui-bubble--user { background: var(--aui-forest); color: #f6f3ea; border-left: 3px solid var(--aui-clay); }
.aui-bubble p { margin: 0; }
.aui-action-bar { display: flex; gap: 4px; }
.aui-copy { border: none; background: transparent; color: var(--aui-ink-faint); cursor: pointer; padding: 3px 5px; border-radius: 4px; }
.aui-copy:hover { color: var(--aui-clay); }

/* 空状态 */
.aui-empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; }
.aui-empty-logo {
  position: relative; width: 78px; height: 78px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  background: var(--aui-forest); color: #f3efe3; box-shadow: 0 10px 28px rgba(31,59,52,.18);
}
.aui-empty-logo::after { content: ''; position: absolute; inset: -7px; border-radius: 50%; border: 1px solid rgba(192,83,58,.35); }
.aui-empty-logo svg { position: relative; z-index: 1; }
.aui-empty-title { font-family: var(--aui-serif); font-size: 32px; letter-spacing: 2px; margin: 10px 0 0; }
.aui-empty-sub { color: var(--aui-ink-soft); font-size: 14px; margin: 0; }
.aui-suggestions { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 20px; }
.aui-suggestion {
  padding: 10px 16px; border: 1px solid var(--aui-line); border-radius: 4px; background: var(--aui-raised);
  color: var(--aui-ink-soft); font-size: 13px; cursor: pointer; font-family: inherit;
}
.aui-suggestion:hover { border-color: var(--aui-clay); color: var(--aui-clay); }

/* 输入框 */
.aui-composer-wrap { padding: 10px 28px 20px; background: linear-gradient(to top, var(--aui-paper) 72%, rgba(247,244,236,0)); }
.aui-composer {
  max-width: 720px; margin: 0 auto; display: flex; align-items: flex-end; gap: 10px;
  border: 1px solid var(--aui-line); border-radius: 4px; padding: 11px 12px 11px 16px; background: var(--aui-raised);
  box-shadow: 0 6px 20px rgba(38,37,31,.05);
}
.aui-composer:focus-within { border-color: var(--aui-forest); }
.aui-input {
  flex: 1; resize: none; border: none; outline: none; font-size: 15px; line-height: 1.6;
  padding: 5px 0; color: var(--aui-ink); background: transparent; font-family: inherit; max-height: 160px;
}
.aui-input::placeholder { color: var(--aui-ink-faint); }
.aui-send {
  width: 36px; height: 36px; flex: 0 0 36px; border: none; border-radius: 4px; cursor: pointer;
  background: var(--aui-clay); color: #fff8f3; display: flex; align-items: center; justify-content: center;
}
.aui-send:hover:not(:disabled) { background: #d2604a; }
.aui-send:disabled { opacity: .35; cursor: default; }
.aui-disclaimer { display: block; text-align: center; color: var(--aui-ink-faint); font-size: 11px; margin-top: 11px; }
.aui-backdrop { display: none; }

@media (max-width: 720px) {
  /* 移动端：侧栏滑入滑出 + 半透明遮罩 */
  .aui-sidebar {
    position: absolute; z-index: 20; height: 100%; width: 272px; flex-basis: 272px;
    box-shadow: 8px 0 30px rgba(0,0,0,.22);
    transform: translateX(0); transition: transform .26s ease;
  }
  .aui-sidebar--collapsed { transform: translateX(-100%); opacity: 1; padding: 18px 14px; }
  .aui-backdrop {
    display: block; position: absolute; inset: 0; z-index: 10; background: rgba(38,37,31,.32);
    opacity: 0; pointer-events: none; transition: opacity .26s ease;
  }
  .aui-backdrop--visible { opacity: 1; pointer-events: auto; }
  .aui-subtitle { display: none; }
  .aui-header, .aui-viewport, .aui-composer-wrap { padding-left: 16px; padding-right: 16px; }
}
`;
