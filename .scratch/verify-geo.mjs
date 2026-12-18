// 精确检查遮罩几何覆盖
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
    return r.result?.result?.value;
  };

  await send('Page.enable', {});
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: URL_ });
  await new Promise((r) => setTimeout(r, 8000));
  await evaluate(`(async () => {
    document.querySelector('.aui-header .aui-icon-btn').click();
    await new Promise((r) => setTimeout(r, 600));
    return true;
  })()`);

  const geo = await evaluate(`(() => {
    const r = (el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
    return {
      viewport: { w: window.innerWidth, h: window.innerHeight },
      shell: r(document.querySelector('.aui-shell')),
      sidebar: r(document.querySelector('.aui-sidebar')),
      backdrop: r(document.querySelector('.aui-backdrop')),
      main: r(document.querySelector('.aui-main')),
      backdropStyle: {
        position: getComputedStyle(document.querySelector('.aui-backdrop')).position,
        zIndex: getComputedStyle(document.querySelector('.aui-backdrop')).zIndex,
        opacity: getComputedStyle(document.querySelector('.aui-backdrop')).opacity,
      },
      mainZ: getComputedStyle(document.querySelector('.aui-main')).zIndex,
      mainPos: getComputedStyle(document.querySelector('.aui-main')).position,
    };
  })()`);
  console.log(JSON.stringify(geo, null, 1));
  ws.close();
}

main().catch((err) => { console.error('FAILED:', err.message); process.exit(1); });
