import { spawn } from 'node:child_process';
import fs from 'node:fs';

const [exe, shot, ...extra] = process.argv.slice(2);
const port = 9333, wait = (t) => new Promise((r) => setTimeout(r, t));
const t0 = Date.now();
const app = spawn(exe, [`--remote-debugging-port=${port}`, ...extra], { stdio: ['ignore', 'pipe', 'pipe'] });
let out = '', gone = null;
app.stdout.on('data', (b) => { out += b; });
app.stderr.on('data', (b) => { out += b; });
app.on('exit', (c, s) => { gone = `${c} ${s}`; });

const list = () => fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((p) => p.type === 'page' && p.url.startsWith('http'))).catch(() => null);
const link = async (url) => {
  const ws = new WebSocket(url), jobs = new Map(), faults = [];
  let id = 0;
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onclose = () => { for (const r of jobs.values()) r({}); jobs.clear(); };
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { jobs.get(d.id)?.(d); jobs.delete(d.id); }
    if (d.method === 'Runtime.exceptionThrown') faults.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  };
  const call = (method, params = {}) => new Promise((r) => { if (ws.readyState !== 1) return r({}); jobs.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  return { call, faults, close: () => ws.close() };
};
const end = async (code) => {
  if (code) console.log(out.split('\n').slice(-25).join('\n'));
  const v = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.json()).catch(() => null);
  if (v) { const l = await link(v.webSocketDebuggerUrl).catch(() => null); if (l) { l.call('Browser.close'); await wait(1500); } }
  if (gone === null) app.kill();
  setTimeout(() => process.exit(code), 1500);
};

const limit = Number(process.env.LIMIT || 100) * 1000;
let L = null, ok = false, seen = '';
while (!ok && Date.now() - t0 < limit) {
  await wait(500);
  const page = await list();
  if (!page) continue;
  L?.close();
  L = await link(page.webSocketDebuggerUrl).catch(() => null);
  if (!L) continue;
  const r = await L.call('Runtime.evaluate', { expression: `(window.booted ? 'ok ' : '') + document.body.className + ' ' + ((document.getElementById('why').innerText.match(/Код .*/) || [])[0] || '')`, returnByValue: true });
  const v = r.result?.result?.value ?? '';
  if (v !== seen && v.trim()) { console.log(((Date.now() - t0) / 1000).toFixed(1), v); seen = v; }
  ok = v.startsWith('ok');
}
if (!L) { console.log('no window', gone); await end(1); }
else {
  const { call, faults } = L;
  const js = async (expression) => {
    const r = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
    return r.result?.exceptionDetails ? `fault ${r.result.exceptionDetails.exception?.description}` : r.result?.result?.value;
  };
  const snap = async (n) => {
    const r = await Promise.race([call('Page.captureScreenshot', { format: 'jpeg', quality: 60 }), wait(20000)]);
    if (r?.result?.data) fs.writeFileSync(`${shot}-${n}.jpg`, Buffer.from(r.result.data, 'base64'));
  };
  await call('Runtime.enable');
  console.log('booted', ok, (Date.now() - t0) / 1000, 's');
  console.log(await js(`JSON.stringify({ gpu: window.gpuName, body: document.body.className, why: document.getElementById('why').innerText, note: document.getElementById('warn').textContent, key: document.getElementById('appfull')?.textContent, size: innerWidth + 'x' + innerHeight, ua: navigator.userAgent })`));
  await snap('menu');
  await js(`document.getElementById('play').click()`);
  await wait(6000);
  console.log('play', await js(`JSON.stringify({ mode: game.mode, lock: !!document.pointerLockElement, saved: (game.save(), !!localStorage.getItem('corner-save')) })`));
  await snap('game');
  const fps = await js(`new Promise((r) => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t > 4000 ? r((n / 4).toFixed(1)) : requestAnimationFrame(f); }; f(); })`);
  console.log('fps', fps);
  const site = await js(`Promise.all(['img/a.webp','img/b.webp','img/level.bin','style.css'].map((u) => fetch(u).then((r) => r.status))).then(String)`);
  console.log('files', site, 'network', await js(`fetch('https://example.com').then((r) => r.status, () => 'none')`));
  console.log('faults', faults.length, faults.slice(0, 3).join('\n'));
  const mode = await js('game.mode');
  await end(ok && !faults.length && mode === 'play' ? 0 : 1);
}
