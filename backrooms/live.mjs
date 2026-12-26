import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const [exe, files, before, ...extra] = process.argv.slice(2);
const feed = 'https://sh1pc.github.io/backrooms/app/';
const wait = (t) => new Promise((r) => setTimeout(r, t));
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'live-'));
const old = before && fs.existsSync(before) && fs.statSync(before).size ? JSON.parse(fs.readFileSync(before, 'utf8')) : null;
const m = await fetch(`${feed}latest.json?t=${Date.now()}`).then((r) => r.json());
const run = async (version, env) => {
  const t0 = Date.now();
  let out = '', ok = false, memo = '';
  const app = spawn(exe, [`--user-data-dir=${data}`, ...extra], { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...env } });
  app.stdout.on('data', (b) => { out += b; });
  app.stderr.on('data', (b) => { out += b; });
  for (let i = 0; i < 240 && !ok; i++) {
    await wait(500);
    try { memo = fs.readFileSync(path.join(data, 'game.json'), 'utf8'); const j = JSON.parse(memo); ok = process.env.BARE ? j.current === version : j.good.includes(version); } catch {}
  }
  if (!ok) console.log(memo, out.split('\n').slice(-20).join('\n'));
  if (process.platform === 'win32') spawn('taskkill', ['/IM', 'Backrooms.exe', '/F', '/T']);
  else app.kill();
  await wait(3000);
  return { ok, sec: ((Date.now() - t0) / 1000).toFixed(0) };
};
let fine = true;
if (process.env.BARE) console.log('без видеокарты: проверяю только скачивание');
if (old) {
  const s = http.createServer((q, r) => {
    const p = new URL(q.url, 'http://x').pathname.slice(1);
    if (p === 'latest.json') return r.end(JSON.stringify(old));
    const f = path.join(files, 'files', path.basename(p));
    if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
    r.end(fs.readFileSync(f));
  }).listen(9445, '127.0.0.1');
  const a = await run(old.version, { BACKROOMS_FEED: 'http://127.0.0.1:9445/' });
  console.log(a.ok ? 'ДА ' : 'НЕТ', 'поставлена прежняя версия', old.version, a.sec, 'с');
  fine = a.ok;
  s.closeAllConnections();
  s.close();
}
const b = await run(m.version, {});
const extraFiles = old ? Object.keys(m.files).filter((p) => !old.files[p]) : [];
console.log(b.ok ? 'ДА ' : 'НЕТ', 'с настоящего адреса пришла версия', m.version, b.sec, 'с, новые файлы:', extraFiles.join(' ') || 'нет');
process.exit(fine && b.ok ? 0 : 1);
