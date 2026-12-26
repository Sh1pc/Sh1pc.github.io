import { spawn, execFileSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';

const [exe, live, ...extra] = process.argv.slice(2);
const wait = (t) => new Promise((r) => setTimeout(r, t));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'br-')), data = path.join(tmp, 'data'), sums = new Map();
const feed = { version: '', files: {}, broken: false, down: false, hits: 0, slow: 0 };
const server = http.createServer(async (q, r) => {
  if (feed.down) return q.destroy();
  const p = new URL(q.url, 'http://x').pathname.slice(1);
  if (p === 'latest.json') return r.end(JSON.stringify({ version: feed.version, shell: 0, files: feed.files }));
  const b = sums.get(p.replace('files/', ''));
  if (!b) { r.statusCode = 404; return r.end(); }
  feed.hits++;
  if (feed.slow) await wait(feed.slow);
  r.end(feed.broken ? Buffer.concat([b.subarray(0, b.length - 1), Buffer.from([b[b.length - 1] ^ 1])]) : b);
}).listen(9444, '127.0.0.1');
const publish = (version, change = {}) => {
  feed.files = {};
  for (const e of fs.readdirSync(live, { recursive: true, withFileTypes: true })) {
    if (!e.isFile() || e.name === 'version.json') continue;
    const f = path.join(e.parentPath, e.name), p = path.relative(live, f).split(path.sep).join('/');
    const b = change[p] ? Buffer.from(change[p](fs.readFileSync(f, 'utf8'))) : fs.readFileSync(f);
    const s = createHash('sha256').update(b).digest('hex');
    sums.set(s, b);
    feed.files[p] = { sha: s, size: b.length };
  }
  feed.version = version;
  feed.hits = 0;
};
const mark = (n) => ({ 'index.html': (t) => t.replace('</body>', `<i id="rel" hidden>${n}</i></body>`) });
let app = null, out = '';
const js = async (expression) => {
  const p = await fetch('http://127.0.0.1:9333/json').then((r) => r.json()).then((l) => l.find((x) => x.type === 'page' && x.url.startsWith('http'))).catch(() => null);
  if (!p) return undefined;
  const ws = new WebSocket(p.webSocketDebuggerUrl);
  return Promise.race([wait(8000), new Promise((r) => {
    ws.onerror = ws.onclose = () => r(undefined);
    ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true, userGesture: true } }));
    ws.onmessage = (m) => r(JSON.parse(m.data).result?.result?.value);
  })]).finally(() => ws.close());
};
const until = async (what, expression, limit = 70) => {
  const t = Date.now();
  while (Date.now() - t < limit * 1000) { if (await js(expression) === true) return ((Date.now() - t) / 1000).toFixed(1); await wait(300); }
  throw new Error(`не дождался: ${what}, сейчас ${await js(state)}`);
};
const state = `JSON.stringify({ rel: document.getElementById('rel')?.textContent || 'своя', ok: !!window.booted, cls: document.body.className, why: document.getElementById('why')?.innerText.slice(0, 80) })`;
const has = (n) => `!!window.booted && document.body.className !== 'off' && !document.getElementById('bar') && (document.getElementById('rel')?.textContent || '') === '${n}'`;
const start = async () => { out = ''; app = spawn(exe, ['--remote-debugging-port=9333', `--user-data-dir=${data}`, ...extra], { env: { ...process.env, BACKROOMS_FEED: 'http://127.0.0.1:9444/' } }); app.stdout.on('data', (b) => { out += b; }); app.stderr.on('data', (b) => { out += b; }); };
const stop = async () => {
  const v = await fetch('http://127.0.0.1:9333/json/version').then((r) => r.json()).catch(() => null);
  if (v) { const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; ws.onerror = r; }); ws.send(JSON.stringify({ id: 1, method: 'Browser.close' })); }
  for (let i = 0; i < 40 && await fetch('http://127.0.0.1:9333/json/version').then(() => 1, () => 0); i++) await wait(250);
  await wait(1500);
};
const memo = () => { try { const s = JSON.parse(fs.readFileSync(path.join(data, 'game.json'), 'utf8')); return `сейчас ${s.current}, плохие [${s.bad}]`; } catch { return 'пусто'; } };
const step = async (name, f) => { const t = Date.now(); try { const r = await f(); console.log('ДА ', name, r ?? '', `(${((Date.now() - t) / 1000).toFixed(0)} с)`); } catch (e) { console.log('НЕТ', name, e.message, memo(), out.split('\n').filter((l) => /backrooms|rror/.test(l)).slice(-12).join('\n')); process.exitCode = 1; } };
const need = (v, m) => { if (!v) throw new Error(m); };

await step('первый запуск: без сети ждёт, с сетью сам скачивает игру', async () => { publish('2099.1.0'); feed.down = true; await start(); await until('экран ожидания', `document.getElementById('head')?.textContent === 'Не скачалось'`); feed.down = false; const t = await until('игра', has('')); await stop(); return `игра через ${t} с после появления сети`; });
await step('новая версия приходит сама и сразу открывается в меню', async () => { publish('2099.1.1', mark('A')); await start(); const t = await until('A', has('A')); need(feed.hits === 1, `скачано файлов ${feed.hits}`); return `за ${t} с, скачан ${feed.hits} файл`; });
await step('во время игры версия не меняется, а после перезапуска новая', async () => {
  await js(`document.getElementById('play').click()`); await wait(1500);
  await stop(); feed.slow = 4000; publish('2099.1.2', mark('B')); await start();
  await until('A', has('A')); await js(`document.getElementById('play').click()`); await wait(9000);
  need(await js(`document.getElementById('rel').textContent === 'A' && game.mode === 'play'`), await js(state));
  await js('game.save()'); feed.slow = 0; await stop(); feed.down = true; await start(); await until('B', has('B'));
  need(await js(`document.getElementById('play').textContent === 'Продолжить'`), 'сохранение пропало');
  feed.down = false; await stop(); return 'сохранение на месте, без сети открылась скачанная';
});
await step('испорченный файл не принимается', async () => { publish('2099.1.3', { ...mark('C') }); feed.broken = true; await start(); await until('B', has('B')); await wait(5000); need(await js(has('B')), await js(state)); need(/sum/.test(out) && !/сейчас 2099.1.3/.test(memo()), memo()); feed.broken = false; await stop(); return memo(); });
await step('версия с ошибкой откатывается', async () => { publish('2099.1.4', { ...mark('D'), 'game.js': (t) => `throw new Error('сломано');${t}` }); await start(); for (let i = 0; i < 120 && !/плохие \[.*2099\.1\.4/.test(memo()); i++) await wait(500); await until('B', has('B')); need(/плохие \[.*2099\.1\.4/.test(memo()), memo()); await stop(); return memo(); });
await step('исправленная версия снова приходит', async () => { publish('2099.1.5', mark('E')); await start(); await until('E', has('E')); await stop(); return memo(); });
await step('стёртый файл не ломает запуск', async () => { fs.rmSync(path.join(data, 'game', '2099.1.5', 'game.js')); feed.down = true; await start(); await until('D', has('B')); await stop(); });
server.close();
setTimeout(() => process.exit(), 500);
