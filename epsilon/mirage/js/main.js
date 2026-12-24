import { FAQ, SYSTEMS } from './data.js';
import { createStore, loadSaved, save } from './store.js';
import { detectSystem } from './system.js';
import { mountFlow } from './flow.js';
import { mountHero, passThrough } from './hero.js';
import { mountHow } from './how.js';
import { mountPlans } from './plans.js';
import { mountTheme } from './theme.js';
import { mountWatch } from './watch.js';

const $ = (selector) => document.querySelector(selector);
const here = detectSystem();
const saved = loadSaved();
const os = SYSTEMS.includes(saved.os) ? saved.os : null;
const done = os && Number.isInteger(saved.done) ? Math.min(3, Math.max(0, saved.done)) : 0;
const setup = createStore({ here, os, done, shown: os ?? here ?? 'iPhone' });
const order = createStore({ devices: 1, months: 3 });
const show = mountFlow($('#flow'), setup, order);

// Кто уже начал настройку, видит на кнопке продолжение, а не начало.
function paintButtons({ os: system, done: count }) {
  const started = Boolean(system) && count > 0;
  const label = !started ? 'Попробовать 3 дня бесплатно' : count < 3 ? 'Продолжить настройку' : 'Открыть кабинет';
  const note = !started ? 'Потом от 149 ₽ в месяц за одно устройство' : count < 3 ? `${system}: сделано ${count} из 3` : `${system} подключён`;
  document.querySelectorAll('[data-cta]').forEach((node) => { node.textContent = label; });
  document.querySelectorAll('[data-cta-note]').forEach((node) => { node.textContent = note; });
  $('[data-cta-short]').textContent = !started ? '3 дня бесплатно' : count < 3 ? 'Продолжить' : 'Кабинет';
}

async function openFrom(button) {
  if ('system' in button.dataset && setup.get().os !== setup.get().shown) setup.set({ os: setup.get().shown, done: 0 });
  const passed = 'pass' in button.dataset && await passThrough($('#hero'));
  show(button.dataset.open, passed);
}

function openFromLink() {
  const match = location.hash.match(/^#go-(iphone|android)$/);
  if (!match) return;
  const system = match[1] === 'iphone' ? 'iPhone' : 'Android';
  if (setup.get().os !== system) setup.set({ os: system, done: 0, shown: system });
  history.replaceState(null, '', location.pathname);
  show('setup');
}

$('#faq-list').innerHTML = FAQ.map(([question, answer], index) => `<details name="faq"${index ? '' : ' open'}><summary>${question}</summary><p>${answer}</p></details>`).join('');
setup.on(paintButtons);
setup.on(({ os: system, done: count }) => save({ os: system, done: count }));
mountHero($('#hero'));
mountTheme($('#theme'));
mountWatch($('#watch'));
mountHow($('#how'), setup);
mountPlans($('#price'), order, setup);
new IntersectionObserver(([entry]) => $('#header').classList.toggle('solid', !entry.isIntersecting), { rootMargin: '-45% 0px 0px' }).observe($('#hero'));
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-open]');
  if (button) openFrom(button);
});
openFromLink();
