// 线上站点移动端遮罩交互实测（直接测 moruteaven.github.io）
const URL_ = 'https://moruteaven.github.io/CatGPT/';
const PORT = 9222;

async function main() {
  const res = await fetch(`http://127.0.0.1:${PORT}/json`);
  const targets = await res.json();
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  });
  const send = (method, params) => new Promise((resolve) => {
    const myId = ++id;
    pending.set(myId, resolve);
    ws.send(JSON.stringify({ id: myId, method, params }));
  });
  const evaluate = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 300));
    return r.result?.result?.value;
  };
  const log = (step, value) => console.log(`[${step}]`, JSON.stringify(value));

  await send('Page.enable', {});
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: URL_ });
  await new Promise((r) => setTimeout(r, 8000));

  // 1. 初始（移动端默认收起）
  log('initial', await evaluate(`(() => {
    const sb = document.querySelector('.aui-sidebar');
    return { collapsed: sb.classList.contains('aui-sidebar--collapsed') };
  })()`));

  // 2. 点 header 展开按钮 → 侧栏展开 + 遮罩出现
  log('expand', await evaluate(`(async () => {
    document.querySelector('.aui-header .aui-icon-btn').click();
    await new Promise((r) => setTimeout(r, 600));
    const sb = document.querySelector('.aui-sidebar');
    const bd = document.querySelector('.aui-backdrop');
    return {
      collapsed: sb.classList.contains('aui-sidebar--collapsed'),
      backdropVisible: bd.classList.contains('aui-backdrop--visible'),
      backdropPointerEvents: getComputedStyle(bd).pointerEvents,
      backdropCoversMain: (() => {
        const b = bd.getBoundingClientRect();
        return b.width > 300 && b.height > 800;
      })(),
    };
  })()`));

  // 3. 点遮罩 → 直接收起
  log('tapBackdrop', await evaluate(`(async () => {
    document.querySelector('.aui-backdrop').click();
    await new Promise((r) => setTimeout(r, 600));
    const sb = document.querySelector('.aui-sidebar');
    const bd = document.querySelector('.aui-backdrop');
    return {
      collapsed: sb.classList.contains('aui-sidebar--collapsed'),
      transform: getComputedStyle(sb).transform,
      backdropVisible: bd.classList.contains('aui-backdrop--visible'),
      headerMenuBtn: !!document.querySelector('.aui-header .aui-icon-btn'),
    };
  })()`));

  ws.close();
}

main().catch((err) => { console.error('FAILED:', err.message); process.exit(1); });
