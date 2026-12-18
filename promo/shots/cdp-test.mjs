import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const port = 9333;
const profile = path.join(process.env.TEMP, 'edge-catgpt-cdp');
const shots = path.resolve('promo/shots');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getJson = (url) => new Promise((res, rej) => {
  http.get(url, (r) => { let d = ''; r.on('data', (c) => d += c); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej);
});

const proc = spawn(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1440,980', 'about:blank'], { stdio: 'ignore' });
let ws;
try {
  let targets = [];
  for (let i = 0; i < 50; i++) { try { targets = await getJson(`http://127.0.0.1:${port}/json/list`); if (targets.length) break; } catch {} await sleep(250); }
  const target = targets.find((t) => t.type === 'page');
  if (!target) throw new Error('No page target');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let seq = 0; const pending = new Map(); const errors = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id) { const p = pending.get(m.id); if (p) { pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); } }
    else if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION ' + JSON.stringify(m.params.exceptionDetails).slice(0, 600));
    else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('LOG ' + m.params.entry.text.slice(0, 300));
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
  const js = async (expression) => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result.value; };
  const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(shots, name), Buffer.from(r.data, 'base64')); };
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 980, deviceScaleFactor: 1, mobile: false });
  const base = 'file:///' + path.resolve('promo/index.html').replace(/\\/g, '/');
  await send('Page.navigate', { url: base });
  for (let i = 0; i < 50; i++) { if (await js('document.readyState')) break; await sleep(150); }
  await sleep(700);
  console.log('INITIAL', JSON.stringify(await js(`({posterDisplay:getComputedStyle(document.getElementById('poster')).display, time:document.getElementById('timeLabel').textContent, playing:document.getElementById('playBtn').classList.contains('is-playing'), captionHidden:document.getElementById('captionBand').classList.contains('is-hidden'), sound:document.getElementById('soundLabel').textContent, stageTransform:document.getElementById('stage').style.transform, pageH:document.documentElement.scrollHeight})`)));
  await shot('poster-final.png');

  // --- start film ---
  await js(`document.getElementById('posterPlay').click()`);
  await sleep(900);
  const atStart = await js(`({scene:document.querySelector('#film .scene')?.className, caption:document.getElementById('subtitle').textContent.slice(0,20), playing:document.getElementById('playBtn').classList.contains('is-playing'), posterDisplay:getComputedStyle(document.getElementById('poster')).display, pct:document.getElementById('progressFill').style.width, time:document.getElementById('timeLabel').textContent})`);
  console.log('PLAYING', JSON.stringify(atStart));

  // pause / resume
  await js(`document.getElementById('playBtn').click()`);
  await sleep(150);
  const p1 = await js(`document.getElementById('progressFill').style.width`);
  await sleep(900);
  const p2 = await js(`document.getElementById('progressFill').style.width`);
  console.log('PAUSE', p1, p2, 'frozen=', p1 === p2, 'isPlaying=', await js(`document.getElementById('playBtn').classList.contains('is-playing')`));
  await js(`document.getElementById('playBtn').click()`);
  await sleep(700);
  console.log('RESUMED', await js(`document.getElementById('progressFill').style.width`), await js(`document.getElementById('playBtn').classList.contains('is-playing')`));

  // scene timing screenshots: wait for scene 1 final-ish and scene 4 mid etc. Speed up to 2x.
  await sleep(3200);
  await shot('play-s1-live.png');
  await js(`document.getElementById('speedBtn').click()`);
  console.log('SPEED', await js(`document.getElementById('speedBtn').textContent`));
  let last = '';
  let sawEnd = false;
  const logAt = new Set(['s2','s3','s4','s5','s6','s7','s8','s9','s10']);
  for (let i = 0; i < 80; i++) {
    await sleep(1000);
    const st = await js(`({s:document.querySelector('#film .scene')?.className, t:document.getElementById('timeLabel').textContent, end:document.getElementById('endOverlay').classList.contains('show'), w:document.getElementById('progressFill').style.width})`);
    const key = st.s || 'END';
    if (key !== last) { console.log('STATE', JSON.stringify(st)); last = key; }
    if (key === 'scene s7' && !fs.existsSync(path.join(shots, 'play-s7-live.png'))) await shot('play-s7-live.png');
    if (st.end) { sawEnd = true; console.log('ENDED', JSON.stringify(st)); break; }
  }
  console.log('SAW_END', sawEnd);
  await sleep(700);
  await shot('ended.png');
  // replay from end overlay
  await js(`document.getElementById('endReplay').click()`);
  await sleep(900);
  console.log('REPLAY', JSON.stringify(await js(`({scene:document.querySelector('#film .scene')?.className, endShown:document.getElementById('endOverlay').classList.contains('show'), playing:document.getElementById('playBtn').classList.contains('is-playing'), speed:document.getElementById('speedBtn').textContent, w:document.getElementById('progressFill').style.width})`)));
  await js(`document.getElementById('playBtn').click()`);

  // --- interactive demo ---
  await js(`document.getElementById('lab').scrollIntoView({behavior:'instant',block:'start'})`);
  await sleep(400);
  await js(`(() => { const i=document.getElementById('demoInput'); i.value='在吗'; i.dispatchEvent(new Event('input',{bubbles:true})); document.getElementById('demoSend').click(); })()`);
  await sleep(120);
  console.log('DEMO_THINKING', JSON.stringify(await js(`({thinking:!!document.querySelector('.msg.cat .bb.thinking'), thinkingText:document.querySelector('.msg.cat .bb.thinking')?.textContent || '', busy:document.getElementById('demoSend').disabled})`)));
  await sleep(1700);
  console.log('DEMO_REPLY_1', JSON.stringify(await js(`({last:document.querySelector('#demoThread .msg.cat:last-child .meow')?.textContent || '', msgs:document.querySelectorAll('#demoThread .msg').length, history:document.querySelector('.demo-hist.on')?.textContent || '', sendDisabled:document.getElementById('demoSend').disabled})`)));
  await shot('lab-demo.png');
  // switch to English and send another
  await js(`(() => { const s=document.getElementById('demoLang'); s.value='en-US'; s.dispatchEvent(new Event('change',{bubbles:true})); const i=document.getElementById('demoInput'); i.value='Explain quantum physics'; i.dispatchEvent(new Event('input',{bubbles:true})); document.getElementById('demoSend').click(); })()`);
  await sleep(2400);
  console.log('DEMO_REPLY_2', JSON.stringify(await js(`({last:document.querySelector('#demoThread .msg.cat:last-child .meow')?.textContent || '', tagline:document.getElementById('demoTagline').textContent, placeholder:document.getElementById('demoInput').placeholder, msgs:document.querySelectorAll('#demoThread .msg').length})`)));
  await shot('lab-demo-en.png');
  await js(`document.getElementById('demoNew').click()`);
  await sleep(250);
  console.log('DEMO_NEW', JSON.stringify(await js(`({msgs:document.querySelectorAll('#demoThread .msg').length, welcome:document.querySelector('#demoThread .msg.cat .bb')?.textContent || '', emptyHistory:!!document.getElementById('demoHistoryList').querySelector('.demo-empty')})`)));
  // scroll to credits
  await js(`document.querySelector('.roll').scrollIntoView({behavior:'instant',block:'start'})`);
  await sleep(400);
  await shot('credits.png');
  console.log('ERRORS', JSON.stringify(errors));
} finally {
  try { ws && ws.close(); } catch {}
  spawnSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
}
