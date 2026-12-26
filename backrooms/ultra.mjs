import fs from 'node:fs';
const here = new URL('./update.mjs', import.meta.url);
let t = fs.readFileSync(here, 'utf8');
t = t.slice(0, t.indexOf("await step('первый запуск"));
t += `
const press = (text) => \`(() => { const b = [...document.querySelectorAll('button, label, [role=radio]')].find((x) => x.offsetParent !== null && x.textContent.trim() === '\${text}'); if (b) b.click(); return !!b; })()\`;
await step('Ультра включается в настройках', async () => {
  publish('2099.2.1', mark('U')); await start(); await until('игра', has('U'), 90);
  await wait(3000);
  need(await js(press('Настройки')), 'нет кнопки Настройки'); await wait(1500);
  need(await js(press('Ультра')), 'нет кнопки Ультра');
  const s = await until('Ультра', 'game.opts.lv === 3 && game.R.lv === 3', 90);
  await wait(5000);
  return 'за ' + s + ' с, ' + await js("JSON.stringify({ lv: game.R.lv, bad: game.R.bad || '', gpu: window.gpuName, trial: localStorage.getItem('corner-trial'), body: document.body.className })");
});
await step('при открытых настройках обновление не выдёргивает игрока, после них ставится, Ультра на месте', async () => {
  await stop(); publish('2099.2.2', mark('V')); feed.slow = 5000; await start(); await until('U', has('U'), 90);
  need(await js(press('Настройки')), 'нет кнопки Настройки'); await wait(12000);
  need(await js("document.getElementById('rel').textContent === 'U'"), 'перезагрузилась при открытых настройках');
  feed.slow = 0;
  await js("document.getElementById('panel').hidden = true"); await until('V', has('V'), 60); await wait(3000);
  const r = JSON.parse(await js("JSON.stringify({ lv: game.R.lv, saved: JSON.parse(localStorage.getItem('corner-opts')).lv, bad: game.R.bad || '' })"));
  need(r.lv === 3 && r.saved === 3, JSON.stringify(r)); await stop(); return JSON.stringify(r);
});
server.close();
setTimeout(() => process.exit(), 500);
`;
const f = new URL('./ultra.gen.mjs', import.meta.url);
fs.writeFileSync(f, t);
await import(f);
