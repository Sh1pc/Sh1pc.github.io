(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'calc26-v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.topics ||= {}; S.probs ||= {}; S.quiz ||= {}; S.exams ||= {}; S.timers ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const views = $$('.view');
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  const parts = h.split('/');
  let key = parts[0], sec = null;
  if (key === 't') { key = 't/' + parts[1]; sec = parts[2]; }
  if (key === 'exam') key = 'exam/' + parts[1];
  if (key === 'hard' && parts[1]) sec = 'hard-' + parts[1];
  let v = views.find(x => x.dataset.view === key) || views[0];
  views.forEach(x => (x.hidden = x !== v));
  document.body.classList.toggle('on-home', v.dataset.view === 'home');
  $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === key || (key.startsWith('t/') && a.dataset.nav === 'topics') || (key.startsWith('exam/') && a.dataset.nav === (v.classList.contains('hardx') ? 'hard' : 'exams')) || (key === 'past' && a.dataset.nav === 'hard')));
  if (key === 'mistakes') renderMistakes();
  if (key === 'plan' || key === 'topics') renderProgress();
  if (key.startsWith('t/')) document.title = $('h1', v).textContent + ' · Матан';
  else document.title = 'Матан к 26 декабря · DSBA';
  if (sec) { const el = document.getElementById(sec.startsWith('hard-') ? sec : `s-${parts[1]}-${sec}`); if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' })); }
  else window.scrollTo(0, 0);
  observeAnims(v);
}
addEventListener('hashchange', route);
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 40), { passive: true });

function setProb(pid, v) {
  if (S.probs[pid] === v) delete S.probs[pid]; else S.probs[pid] = v;
  save(); paintProbs(); renderProgress();
}
function paintProbs() {
  $$('.pr').forEach(p => { const v = S.probs[p.dataset.pid]; p.classList.toggle('ok', v === 'ok'); p.classList.toggle('bad', v === 'bad'); });
  const n = Object.values(S.probs).filter(v => v === 'bad').length;
  const b = $('#mist-n'); b.textContent = n; b.classList.toggle('zero', !n);
}
function renderProgress() {
  const topicsN = $$('.btn-done').length;
  const probsN = $$('#main > .topic .pr').length;
  const doneT = Object.keys(S.topics).length;
  const okP = Object.values(S.probs).filter(v => v === 'ok').length;
  const doneX = Object.values(S.exams).filter(e => e.done).length;
  const p = Math.round(100 * (doneT + okP + 7 * doneX) / (topicsN + probsN + 21));
  $('#prog-p').textContent = p + '%';
  $('.ring-v').style.strokeDashoffset = 327 * (1 - p / 100);
  $$('.tc[data-topic]').forEach(c => {
    const id = c.dataset.topic;
    const all = $$(`#v-t${id} .pr`).length;
    const ok = $$(`#v-t${id} .pr`).filter(x => S.probs[x.dataset.pid] === 'ok').length;
    c.classList.toggle('done', !!S.topics[id]);
    const bar = $('.tc-bar i', c); if (bar) bar.style.width = (all ? 100 * ok / all : 0) + '%';
  });
  $$('.btn-done').forEach(b => { const d = !!S.topics[b.dataset.topic]; b.classList.toggle('done', d); b.textContent = d ? 'Тема пройдена ✓' : 'Отметить тему пройденной'; });
  $$('.xcard').forEach(c => { const e = S.exams[c.dataset.exam]; $('.xc-s', c).textContent = e && e.done ? `решён: ${e.total ?? 0} / ${c.dataset.max || 80}` : ''; });
  const next = [...$$('.btn-done')].find(b => !S.topics[b.dataset.topic]);
  const cta = $('#cta-start');
  if (cta && next && doneT) { cta.href = '#t/' + next.dataset.topic; cta.textContent = 'Продолжить: тема ' + next.dataset.topic; }
}
function renderMistakes() {
  const list = $('#mist-list'); list.innerHTML = '';
  const bad = Object.entries(S.probs).filter(([, v]) => v === 'bad').map(([k]) => k);
  if (!bad.length) { list.innerHTML = '<div class="empty">Пока пусто. Когда отметишь задачу как «Ошибся», она появится здесь.</div>'; return; }
  bad.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  let last = null;
  bad.forEach(pid => {
    const src = $(`#main .pr[data-pid="${pid}"]`); if (!src) return;
    const hard = pid.startsWith('H');
    const tid = hard ? 'H' : pid.split('-')[0];
    if (tid !== last) { const h = document.createElement('p'); h.className = 'from'; h.innerHTML = hard ? '<a href="#hard">Хард-задачи</a>' : `<a href="#t/${tid}">Тема ${tid}. ${$(`#v-t${tid} h1`).textContent}</a>`; list.appendChild(h); last = tid; }
    const cl = src.cloneNode(true); cl.querySelector('details')?.removeAttribute('open'); list.appendChild(cl);
  });
  paintProbs();
}

document.addEventListener('click', e => {
  const sc = e.target.closest('.sc');
  if (sc) { setProb(sc.closest('.pr').dataset.pid, sc.dataset.v); if (location.hash === '#mistakes') renderMistakes(); return; }
  const opt = e.target.closest('.opt');
  if (opt) {
    const q = opt.closest('.qz');
    if (opt.dataset.ok === '1') { opt.classList.add('right'); S.quiz[q.dataset.qid] = 1; save(); }
    else { opt.classList.remove('wrong'); void opt.offsetWidth; opt.classList.add('wrong'); }
    $('.qz-e', q).hidden = false;
    return;
  }
  const done = e.target.closest('.btn-done');
  if (done) { const id = done.dataset.topic; if (S.topics[id]) delete S.topics[id]; else S.topics[id] = 1; save(); renderProgress(); return; }
  if (e.target.id === 'reset') {
    const b = e.target;
    if (b.dataset.armed) { try { localStorage.removeItem(KEY); } catch (er) {} location.hash = '#home'; location.reload(); }
    else { b.dataset.armed = 1; b.textContent = 'Точно сбросить? Нажми ещё раз'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Сбросить прогресс'; }, 4000); }
  }
});
function parseNum(s) {
  s = s.trim().replace(',', '.').replace(/\s/g, '');
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split('/').map(Number); return a / b; }
  return Number(s);
}
document.addEventListener('submit', e => {
  const f = e.target.closest('.qz-f'); if (!f) return;
  e.preventDefault();
  const q = f.closest('.qz');
  const v = parseNum($('input', f).value), a = +q.dataset.answer;
  const ok = isFinite(v) && Math.abs(v - a) < 1e-3 * Math.max(1, Math.abs(a));
  q.classList.toggle('right', ok); q.classList.toggle('wrong', !ok);
  if (ok) { S.quiz[q.dataset.qid] = 1; save(); }
  $('.qz-e', q).hidden = false;
});

const EXAM_AT = Date.UTC(2026, 11, 26, 10, 0);
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
function mskDate() { try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Moscow' }); } catch (e) { return new Date().toISOString().slice(0, 10); } }
function countdown() {
  const el = $('#countdown'); if (!el) return;
  const paint = () => {
    const ms = EXAM_AT - Date.now();
    if (ms <= 0) { el.innerHTML = ms > -72e5 ? 'экзамен<b>идёт</b>' : ''; return; }
    const hT = Math.floor(ms / 36e5), d = Math.floor(hT / 24), h = hT % 24;
    el.innerHTML = `до экзамена<b>${d ? `${d} ${plural(d, 'день', 'дня', 'дней')} ` : ''}${h} ${plural(h, 'час', 'часа', 'часов')}</b><small>сб, 26 декабря, 13:00</small>`;
  };
  paint(); setInterval(paint, 6e4);
}
function today() {
  const d = mskDate();
  const days = $$('[data-date]');
  if (!days.length) return;
  const keys = [...new Set(days.map(x => x.dataset.date))];
  const k = keys.includes(d) ? d : d < keys[0] ? keys[0] : keys[keys.length - 1];
  days.forEach(x => x.classList.toggle('is-today', x.dataset.date === k));
  $$('.today-card').forEach(x => (x.hidden = x.dataset.date !== k));
}

function heroParallax() {
  if (RM) return;
  const hero = $('.hero'); if (!hero) return;
  const bg = $('.hero-bg'), cut = $('.hero-cut'), title = $('.hero-title');
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const tick = () => {
    cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
    const s = Math.min(scrollY, 900);
    bg.style.transform = `translate3d(${cx * -6}px,${cy * -4 + s * 0.12}px,0) scale(1.04)`;
    title.style.transform = `translate3d(${cx * -12}px,${cy * -8 + s * 0.28}px,0)`;
    cut.style.transform = `translate3d(${cx * -22}px,${cy * -14 + s * 0.05}px,0) scale(1.04)`;
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick); else raf = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; kick(); });
  addEventListener('scroll', kick, { passive: true });
  kick();
}

function initExam(sec) {
  const id = sec.dataset.exam;
  const st = (S.exams[id] ||= {});
  const tm = $('.tm', sec), btn = $('.tbtn', sec), timer = $('.timer', sec);
  const total = +timer.dataset.min * 60;
  const T = (S.timers[id] ||= { left: total, run: false, ts: 0 });
  let iv = null;
  const left = () => T.run ? Math.max(0, T.left - (Date.now() - T.ts) / 1000) : T.left;
  const paint = () => {
    const l = Math.ceil(left()); const m = Math.floor(l / 60), s = l % 60;
    tm.textContent = `${m}:${String(s).padStart(2, '0')}`;
    timer.classList.toggle('warn', l <= 600);
    btn.textContent = T.run ? 'Пауза' : (T.left < total ? 'Продолжить' : 'Старт');
    if (l <= 0 && T.run) { T.run = false; T.left = 0; save(); clearInterval(iv); tm.textContent = 'Время!'; }
  };
  const start = () => { T.ts = Date.now(); T.run = true; save(); iv = setInterval(paint, 500); paint(); };
  btn.addEventListener('click', () => { if (T.run) { T.left = left(); T.run = false; save(); clearInterval(iv); paint(); } else if (T.left > 0) start(); });
  if (T.run) iv = setInterval(paint, 500);
  paint();
  $$('.lang button', sec).forEach(b => b.addEventListener('click', () => {
    $$('.lang button', sec).forEach(x => x.classList.toggle('on', x === b));
    const en = b.dataset.l === 'en';
    $$('.xt-ru', sec).forEach(x => (x.hidden = en)); $$('.xt-en', sec).forEach(x => (x.hidden = !en));
  }));
  const reveal = () => {
    $$('.xt-sol', sec).forEach(x => (x.hidden = false)); $('.x-total', sec).hidden = false;
    $('.submit', sec).textContent = 'Решения открыты'; $('.submit', sec).disabled = true;
    if (T.run) { T.left = left(); T.run = false; clearInterval(iv); paint(); }
    observeAnims(sec);
  };
  const inputs = $$('.score input', sec);
  const sum = () => {
    let t = 0; const sc = {};
    inputs.forEach((inp, i) => { let v = Math.max(0, Math.min(+inp.dataset.max, +inp.value || 0)); if (inp.value !== '') { sc[i] = v; } t += v; });
    st.scores = sc; st.total = t; save();
    $('.tot', sec).textContent = t;
    const p = t / (+sec.dataset.max || 80);
    $('.grade', sec).textContent = p >= 0.8 ? 'Сильный результат. Перерешай то, где потерял баллы, и отдыхай.' : p >= 0.6 ? 'Хорошая база. Открой темы задач, где меньше половины баллов.' : p >= 0.4 ? 'Есть над чем поработать: начни с № 6 и № 2a, они дают 30 баллов.' : 'Пройди темы по плану и попробуй другой вариант.';
    renderProgress();
  };
  inputs.forEach((inp, i) => { if (st.scores && st.scores[i] != null) inp.value = st.scores[i]; inp.addEventListener('input', sum); });
  const sb = $('.submit', sec);
  sb.addEventListener('click', () => {
    if (!st.done && !sb.dataset.armed) { sb.dataset.armed = 1; sb.textContent = 'Открыть решения?'; setTimeout(() => { if (!st.done) { delete sb.dataset.armed; sb.textContent = 'Сдать'; } }, 4000); return; }
    st.done = true; save(); reveal(); sum();
  });
  if (st.done) { reveal(); sum(); }
}

const C = { bg: '#0f1a6e', grid: 'rgba(255,255,255,.06)', axis: 'rgba(255,255,255,.32)', cream: '#f5efe3', amber: '#ff7a1a', sky: '#8fb0ff', green: '#5fd39a', red: '#ff6b6b', dim: 'rgba(245,239,227,.35)' };
function canvasIn(fig, aspect = 0.56) {
  const c = document.createElement('canvas'); fig.appendChild(c);
  const ctx = c.getContext('2d');
  const o = { c, ctx, w: 0, h: 0, aspect };
  o.fit = () => {
    const w = Math.max(280, fig.clientWidth - 28); const h = Math.round(w * (w < 520 ? Math.max(aspect, 0.72) : aspect));
    const d = Math.min(2, devicePixelRatio || 1);
    if (o.w !== w || o.h !== h) { c.width = w * d; c.height = h * d; c.style.height = h + 'px'; ctx.setTransform(d, 0, 0, d, 0, 0); o.w = w; o.h = h; }
  };
  o.fit();
  return o;
}
function plane(o, xr, yr, pad = 26) {
  const { ctx, w, h } = o;
  const X = x => pad + (x - xr[0]) / (xr[1] - xr[0]) * (w - 2 * pad);
  const Y = y => h - pad - (y - yr[0]) / (yr[1] - yr[0]) * (h - 2 * pad);
  const P = {
    X, Y, xr, yr,
    clear() { ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h); },
    grid(step = 1) {
      ctx.lineWidth = 1; ctx.strokeStyle = C.grid; ctx.beginPath();
      for (let x = Math.ceil(xr[0] / step) * step; x <= xr[1]; x += step) { ctx.moveTo(X(x), 0); ctx.lineTo(X(x), h); }
      for (let y = Math.ceil(yr[0] / step) * step; y <= yr[1]; y += step) { ctx.moveTo(0, Y(y)); ctx.lineTo(w, Y(y)); }
      ctx.stroke();
      ctx.strokeStyle = C.axis; ctx.beginPath();
      if (yr[0] < 0 && yr[1] > 0) { ctx.moveTo(0, Y(0)); ctx.lineTo(w, Y(0)); }
      if (xr[0] < 0 && xr[1] > 0) { ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h); }
      ctx.stroke();
    },
    fn(f, color = C.cream, lw = 3, a = xr[0], b = xr[1], breaks = [], prog = 1) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = ctx.lineCap = 'round';
      ctx.beginPath();
      const N = 600; let pen = false, prevX = null;
      const end = a + (b - a) * prog;
      for (let i = 0; i <= N; i++) {
        const x = a + (b - a) * i / N; if (x > end) break;
        const y = f(x);
        const brk = prevX !== null && breaks.some(v => (prevX - v) * (x - v) <= 0);
        if (!isFinite(y) || Math.abs(y) > 1e6 || brk) { pen = false; prevX = x; continue; }
        const py = Math.max(-2e4, Math.min(2e4, Y(y)));
        if (!pen) { ctx.moveTo(X(x), py); pen = true; } else ctx.lineTo(X(x), py);
        prevX = x;
      }
      ctx.stroke(); ctx.restore();
    },
    dot(x, y, r = 6, color = C.amber, hollow = false) {
      ctx.beginPath(); ctx.arc(X(x), Y(y), r, 0, 7);
      if (hollow) { ctx.fillStyle = C.bg; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = color; ctx.stroke(); }
      else { const g = ctx.createRadialGradient(X(x) - r / 3, Y(y) - r / 3, 1, X(x), Y(y), r); g.addColorStop(0, '#fff'); g.addColorStop(0.25, color); g.addColorStop(1, shade(color)); ctx.fillStyle = g; ctx.fill(); }
    },
    seg(x1, y1, x2, y2, color = C.sky, lw = 2, dash = []) { ctx.save(); ctx.setLineDash(dash); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke(); ctx.restore(); },
    band(y1, y2, color) { ctx.fillStyle = color; ctx.fillRect(0, Y(y2), w, Y(y1) - Y(y2)); },
    vband(x1, x2, color) { ctx.fillStyle = color; ctx.fillRect(X(x1), 0, X(x2) - X(x1), h); },
    text(s, x, y, color = C.cream, align = 'left', size = 13) { ctx.font = `600 ${size}px JBM, ui-monospace, monospace`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(s, X(x), Y(y)); },
    textPx(s, px, py, color = C.cream, align = 'left', size = 13) { ctx.font = `600 ${size}px JBM, ui-monospace, monospace`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(s, px, py); },
  };
  return P;
}
function shade(hex) { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) * 0.45, g = ((n >> 8) & 255) * 0.45, b = (n & 255) * 0.45; return `rgb(${r | 0},${g | 0},${b | 0})`; }
function ctl(fig) { const d = document.createElement('div'); d.className = 'ctl'; fig.appendChild(d); return d; }
function slider(box, label, min, max, step, val, on) {
  const l = document.createElement('label'); l.innerHTML = `<span>${label}</span>`;
  const r = document.createElement('input'); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val;
  r.addEventListener('input', () => on(+r.value, true)); l.appendChild(r); box.appendChild(l); return r;
}
function button(box, text, on, cls = '') { const b = document.createElement('button'); b.className = 'ab ' + cls; b.textContent = text; b.addEventListener('click', on); box.appendChild(b); return b; }
function readout(box) { const s = document.createElement('span'); s.className = 'read'; box.appendChild(s); return s; }
function caption(fig, html) { const p = document.createElement('div'); p.className = 'cap'; p.innerHTML = html; fig.appendChild(p); return p; }
function loop(fig, step) {
  let raf = 0, t0 = 0, playing = !RM, visible = false;
  const frame = ts => { if (!t0) t0 = ts; step((ts - t0) / 1000); raf = playing && visible ? requestAnimationFrame(frame) : 0; };
  const api = {
    set playing(v) { playing = v; if (v && visible && !raf) raf = requestAnimationFrame(frame); },
    get playing() { return playing; },
    vis(v) { visible = v; if (v && playing && !raf) raf = requestAnimationFrame(frame); },
    reset() { t0 = 0; },
  };
  fig._loop = api;
  return api;
}
function playBtn(box, lp, onToggle) {
  const b = button(box, lp.playing ? 'Пауза' : 'Играть', () => { lp.playing = !lp.playing; b.textContent = lp.playing ? 'Пауза' : 'Играть'; b.classList.toggle('on', lp.playing); onToggle && onToggle(lp.playing); });
  b.classList.toggle('on', lp.playing);
  return b;
}

const A = {};
A.eps = fig => {
  const o = canvasIn(fig, 0.5);
  const a = n => 1 + (n % 2 ? -1 : 1) * 1.5 / Math.pow(n, 0.75);
  let eps = 0.5;
  const box = ctl(fig);
  const lp = loop(fig, t => { eps = 0.07 + 0.43 * (1 + Math.cos(t * 0.7)) / 2; r.value = eps; draw(); });
  playBtn(box, lp);
  const r = slider(box, 'ε', 0.04, 0.9, 0.01, eps, v => { eps = v; lp.playing = false; box.querySelector('.ab').textContent = 'Играть'; box.querySelector('.ab').classList.remove('on'); draw(); });
  const out = readout(box);
  caption(fig, 'Оранжевая полоса: $(a-\\varepsilon,\\,a+\\varepsilon)$ при $a=1$. Чем уже полоса, тем дальше приходится брать номер $N$, но он всегда находится.'.replace(/\$([^$]+)\$/g, '<i>$1</i>'));
  function draw() {
    o.fit(); const P = plane(o, [0, 41], [-0.75, 2.75]); P.clear(); P.grid(5);
    P.band(1 - eps, 1 + eps, 'rgba(255,122,26,.18)');
    P.seg(0, 1, 41, 1, C.amber, 1.5, [6, 6]);
    let N = 0; for (let n = 1; n <= 40; n++) if (Math.abs(a(n) - 1) >= eps) N = n;
    P.vband(N + 0.5, 41, 'rgba(95,211,154,.07)');
    P.seg(N + 0.5, -0.75, N + 0.5, 2.75, C.green, 2, [4, 5]);
    for (let n = 1; n <= 40; n++) P.dot(n, a(n), o.w < 520 ? 3.6 : 5, n > N ? C.amber : C.sky);
    P.text('N = ' + N, N + 1, 2.45, C.green, 'left', 14);
    out.textContent = `ε = ${eps.toFixed(2)}  →  N = ${N}`;
  }
  fig._draw = draw; draw();
};
A.tele = fig => {
  const wrap = document.createElement('div'); wrap.className = 'tele'; fig.appendChild(wrap);
  const fr = (n, d, s) => `<span class="tm" data-d="${d}" data-s="${s}">${s}<span class="fr"><sup>${n}</sup>&frasl;<sub>${d}</sub></span></span>`;
  let h = '<span>S<sub>5</sub> = ½ · (</span>';
  for (let k = 1; k <= 5; k++) h += fr(1, 2 * k - 1, k === 1 ? '' : '+') + fr(1, 2 * k + 1, '−');
  h += '<span>)</span><div class="res">S<sub>5</sub> = ½ · (1 − 1/11) = 5/11.&nbsp; В общем случае S<sub>n</sub> = ½ · (1 − 1/(2n+1)) → ½.</div>';
  wrap.innerHTML = h;
  const box = ctl(fig);
  const terms = $$('.tm', wrap);
  let step = 0;
  const lp = loop(fig, t => { const s = Math.floor(t / 1.1); if (s !== step) { step = s; paint(step); } if (s > 7) { lp.playing = false; } });
  function paint(s) {
    terms.forEach(x => x.classList.remove('hl'));
    for (let k = 1; k <= 4; k++) {
      const minus = terms[2 * k - 1], plus = terms[2 * k];
      if (s === k) { minus.classList.add('hl'); plus.classList.add('hl'); }
      if (s > k) { minus.classList.add('gone'); plus.classList.add('gone'); }
    }
    const fin = s >= 5;
    terms[0].classList.toggle('keep', fin); terms[9].classList.toggle('keep', fin);
    $('.res', wrap).classList.toggle('on', s >= 6);
  }
  button(box, 'Сначала', () => { terms.forEach(x => x.classList.remove('gone', 'keep', 'hl')); $('.res', wrap).classList.remove('on'); step = 0; lp.reset(); lp.playing = true; });
  button(box, 'Шаг', () => { lp.playing = false; step = Math.min(7, step + 1); paint(step); });
  caption(fig, 'Каждое слагаемое со знаком минус гасит следующее со знаком плюс. Остаются только первое и последнее.');
  if (RM) paint(7);
};
A.cobweb = fig => {
  const o = canvasIn(fig, 0.62);
  const f = x => Math.sqrt(2 + x);
  let x1 = 0.1, k = 0;
  const box = ctl(fig);
  const lp = loop(fig, t => { k = Math.min(14, Math.floor(t * 1.6)); draw(); if (k >= 14) lp.playing = false; });
  const r = slider(box, 'x₁', 0, 3.4, 0.05, x1, v => { x1 = v; lp.reset(); lp.playing = true; });
  button(box, 'Заново', () => { lp.reset(); lp.playing = true; });
  const out = readout(box);
  caption(fig, 'Паутина для x<sub>n+1</sub> = √(2 + x<sub>n</sub>): вверх до графика, вбок до прямой y = x. Последовательность сходится к пересечению, к 2, откуда бы ни стартовала.');
  function draw() {
    o.fit(); const P = plane(o, [-0.2, 3.6], [-0.2, 2.5]); P.clear(); P.grid(0.5);
    P.fn(x => x, C.sky, 2, -0.2, 3.6); P.fn(f, C.cream, 3, -0.2, 3.6);
    let x = x1, pts = [x1];
    o.ctx.save(); o.ctx.strokeStyle = C.amber; o.ctx.lineWidth = 2.2; o.ctx.beginPath(); o.ctx.moveTo(P.X(x), P.Y(0));
    for (let i = 0; i < (RM ? 14 : k); i++) { const y = f(x); o.ctx.lineTo(P.X(x), P.Y(y)); o.ctx.lineTo(P.X(y), P.Y(y)); x = y; pts.push(x); }
    o.ctx.stroke(); o.ctx.restore();
    P.dot(x1, 0, 6, C.sky); P.dot(2, 2, 7, C.amber);
    out.textContent = pts.slice(0, 6).map((v, i) => `x${i + 1}=${v.toFixed(3)}`).join('  ') + (pts.length > 6 ? '  …' : '');
  }
  fig._draw = draw; draw();
};
A.epsdelta = fig => {
  const o = canvasIn(fig, 0.6);
  const f = x => 0.5 * x * x + 0.5;
  let eps = 0.6;
  const box = ctl(fig);
  const lp = loop(fig, t => { eps = 0.12 + 0.6 * (1 + Math.cos(t * 0.8)) / 2; r.value = eps; draw(); });
  playBtn(box, lp);
  const r = slider(box, 'ε', 0.08, 0.9, 0.01, eps, v => { eps = v; lp.playing = false; draw(); });
  const out = readout(box);
  caption(fig, 'Сначала выбирают ε (горизонтальная полоса), потом находят δ (вертикальная). Если x попал в вертикальную полосу, f(x) обязательно в горизонтальной.');
  function draw() {
    o.fit(); const P = plane(o, [-0.6, 2.6], [-0.2, 3.2]); P.clear(); P.grid(0.5);
    const d = Math.min(Math.sqrt(1 + 2 * eps) - 1, 1 - Math.sqrt(Math.max(0, 1 - 2 * eps)));
    P.band(1 - eps, 1 + eps, 'rgba(255,122,26,.16)');
    P.vband(1 - d, 1 + d, 'rgba(143,176,255,.16)');
    P.fn(f, C.dim, 3);
    P.fn(f, C.amber, 4.5, 1 - d, 1 + d);
    P.dot(1, 1, 7, C.amber, true);
    P.text('1+ε', -0.55, 1 + eps + 0.06, C.amber); P.text('1−ε', -0.55, 1 - eps - 0.16, C.amber);
    out.textContent = `ε = ${eps.toFixed(2)}  →  δ = ${d.toFixed(3)}`;
  }
  fig._draw = draw; draw();
};
A.equiv = fig => {
  const o = canvasIn(fig, 0.56);
  const pairs = [
    ['sin x ~ x', Math.sin, x => x],
    ['1 − cos x ~ x²/2', x => 1 - Math.cos(x), x => x * x / 2],
    ['ln(1+x) ~ x', x => Math.log(1 + x), x => x],
    ['eˣ − 1 ~ x', x => Math.exp(x) - 1, x => x],
    ['tan x − sin x ~ x³/2', x => Math.tan(x) - Math.sin(x), x => x * x * x / 2],
  ];
  let pi = 0, zoom = 2.5;
  const box = ctl(fig);
  pairs.forEach((p, i) => button(box, p[0], () => { pi = i; $$('.ab', box).forEach((b, j) => b.classList.toggle('on', j === i)); lp.reset(); lp.playing = true; draw(); }, i ? '' : 'on'));
  const out = readout(box);
  const lp = loop(fig, t => { zoom = Math.exp(Math.log(2.5) + (Math.log(0.06) - Math.log(2.5)) * (0.5 - 0.5 * Math.cos(t * 0.6))); draw(); });
  caption(fig, 'Масштаб сам приближается к нулю. Вдали графики расходятся, а вблизи нуля сливаются: отношение f/g стремится к 1.');
  function draw() {
    o.fit(); const [name, f, g] = pairs[pi];
    const a = pi === 2 ? -Math.min(zoom, 0.9) : -zoom, b = zoom;
    let m = 0; for (let i = 0; i <= 50; i++) { const x = a + (b - a) * i / 50; m = Math.max(m, Math.abs(g(x)), Math.abs(f(x)) || 0); }
    m = Math.min(m, 50) * 1.15 || 1;
    const P = plane(o, [-zoom, zoom], pi === 1 ? [-m * 0.15, m] : [-m, m]); P.clear(); P.grid(niceStep(zoom));
    P.fn(g, C.sky, 3, a, b); P.fn(f, C.cream, 3, a, b);
    const xr = b * 0.9; const ratio = f(xr) / g(xr);
    P.dot(xr, f(xr), 5, C.amber); P.dot(xr, g(xr), 5, C.sky);
    out.textContent = `окно ±${zoom.toFixed(2)}   f/g при x=${xr.toFixed(3)}: ${ratio.toFixed(4)}`;
  }
  fig._draw = draw; draw();
};
function niceStep(r) { const s = r / 4; const p = Math.pow(10, Math.floor(Math.log10(s))); const m = s / p; return (m < 2 ? 1 : m < 5 ? 2 : 5) * p; }
A.disc = fig => {
  const o = canvasIn(fig, 0.56);
  const cases = [
    { n: 'Устранимый', f: x => Math.sin(2 * x) / x / 2 + 0.6, L: 1.6, R: 1.6, hole: [0, 1.6], val: [0, 0.6], yr: [-0.5, 2.4], txt: 'Пределы слева и справа равны, а значение в точке другое (или его нет). Точку можно «залатать».' },
    { n: 'Скачок', f: x => x < 0 ? 0.3 * x + 0.5 : 0.3 * x + 1.8, L: 0.5, R: 1.8, hole: [0, 0.5], val: [0, 1.8], yr: [-0.5, 2.6], txt: 'Оба односторонних предела конечны, но разные: график перепрыгивает.' },
    { n: '2-го рода: ∞', f: x => 0.25 / x + 1, L: -Infinity, R: Infinity, yr: [-2.5, 4.5], txt: 'Хотя бы один односторонний предел бесконечен. Вертикальная асимптота.' },
    { n: '2-го рода: колебания', f: x => Math.sin(1 / x) + 1, L: NaN, R: NaN, yr: [-0.5, 2.5], txt: 'sin(1/x): колебания учащаются, предела нет ни слева, ни справа.' },
  ];
  let ci = 0;
  const box = ctl(fig);
  cases.forEach((c, i) => button(box, c.n, () => { ci = i; $$('.ab', box).forEach((b, j) => b.classList.toggle('on', j === i)); cap.textContent = c.txt; lp.reset(); lp.playing = true; }, i ? '' : 'on'));
  const out = readout(box);
  const cap = caption(fig, cases[0].txt);
  let tt = 0;
  const lp = loop(fig, t => { tt = t; draw(); });
  function draw() {
    o.fit(); const c = cases[ci]; const P = plane(o, [-2, 2], c.yr); P.clear(); P.grid(0.5);
    P.seg(0, c.yr[0], 0, c.yr[1], 'rgba(255,255,255,.15)', 1.5, [4, 4]);
    P.fn(c.f, C.cream, 3, -2, -0.0008); P.fn(c.f, C.cream, 3, 0.0008, 2);
    if (c.hole) P.dot(c.hole[0], c.hole[1], 7, C.cream, true);
    if (c.val) P.dot(c.val[0], c.val[1], 6, C.sky);
    const d = RM ? 0.05 : 0.02 + 1.4 * Math.pow(0.5 + 0.5 * Math.cos(tt * 0.9), 2);
    const yl = c.f(-d), yr = c.f(d);
    if (isFinite(yl)) P.dot(-d, Math.max(c.yr[0], Math.min(c.yr[1], yl)), 7, C.amber);
    if (isFinite(yr)) P.dot(d, Math.max(c.yr[0], Math.min(c.yr[1], yr)), 7, C.green);
    const fmt = v => isNaN(v) ? 'нет' : v === Infinity ? '+∞' : v === -Infinity ? '−∞' : v.toFixed(2);
    out.textContent = `f(a−) = ${fmt(c.L)}   f(a+) = ${fmt(c.R)}`;
  }
  fig._draw = draw; draw();
};
const F0 = x => 0.12 * x ** 3 - 0.75 * x + 1.5, F0d = x => 0.36 * x * x - 0.75;
A.secant = fig => {
  const o = canvasIn(fig, 0.58);
  const x0 = 1; let h = 2;
  const box = ctl(fig);
  const lp = loop(fig, t => { const s = (t * 0.25) % 1.4; h = s > 1 ? 0.02 : 2 * Math.pow(1 - s, 2.2) + 0.02; r.value = h; draw(); });
  playBtn(box, lp);
  const r = slider(box, 'h', 0.02, 2.2, 0.01, h, v => { h = v; lp.playing = false; draw(); });
  const out = readout(box);
  caption(fig, 'Секущая через x₀ и x₀+h. Когда h → 0, она поворачивается к касательной (пунктир), а Δf/h стремится к f′(x₀).');
  function draw() {
    o.fit(); const P = plane(o, [-3.3, 3.3], [-0.6, 4.2]); P.clear(); P.grid(1);
    const y0 = F0(x0), x1 = x0 + h, y1 = F0(x1), k = (y1 - y0) / h, kt = F0d(x0);
    P.seg(-4, y0 + kt * (-4 - x0), 4, y0 + kt * (4 - x0), C.sky, 2, [7, 6]);
    P.fn(F0, C.cream, 3.4, -3.3, 3.1);
    P.seg(-4, y0 + k * (-4 - x0), 4, y0 + k * (4 - x0), C.amber, 2.6);
    P.seg(x0, y0, x1, y0, 'rgba(255,255,255,.4)', 1.5, [3, 4]); P.seg(x1, y0, x1, y1, 'rgba(255,255,255,.4)', 1.5, [3, 4]);
    P.dot(x1, y1, 6, C.sky); P.dot(x0, y0, 7.5, C.amber);
    out.textContent = `h = ${h.toFixed(2)}   Δf/h = ${k.toFixed(4)}   f′(x₀) = ${kt.toFixed(4)}`;
  }
  fig._draw = draw; draw();
};
A.lagrange = fig => {
  const o = canvasIn(fig, 0.58);
  const a = -2.6, b = 2.4, m = (F0(b) - F0(a)) / (b - a);
  const cs = [-1, 1].map(s => s * Math.sqrt((m + 0.75) / 0.36)).filter(c => c > a && c < b);
  let p = a;
  const box = ctl(fig); const lp = loop(fig, t => { p = a + (b - a) * (0.5 - 0.5 * Math.cos(t * 0.5)); draw(); });
  playBtn(box, lp); const out = readout(box);
  caption(fig, 'Касательная бежит по графику. Там, где её наклон совпадает с наклоном хорды, и стоит точка c из теоремы Лагранжа. Здесь таких точек две.');
  function draw() {
    o.fit(); const P = plane(o, [-3.2, 3.2], [-0.4, 4]); P.clear(); P.grid(1);
    P.fn(F0, C.cream, 3.2, -3.1, 3.1);
    P.seg(a, F0(a), b, F0(b), C.sky, 2.4);
    cs.forEach(c => { const y = F0(c); P.seg(c - 1.6, y - 1.6 * m, c + 1.6, y + 1.6 * m, 'rgba(95,211,154,.7)', 2, [6, 5]); P.dot(c, y, 6, C.green); });
    const k = F0d(p), y = F0(p), close = Math.abs(k - m) < 0.05;
    P.seg(p - 1.3, y - 1.3 * k, p + 1.3, y + 1.3 * k, close ? C.green : C.amber, 3);
    P.dot(p, y, 7, close ? C.green : C.amber); P.dot(a, F0(a), 6, C.sky); P.dot(b, F0(b), 6, C.sky);
    out.textContent = `наклон хорды = ${m.toFixed(3)}   f′(x) = ${k.toFixed(3)}`;
  }
  fig._draw = draw; draw();
};
A.taylor = fig => {
  const o = canvasIn(fig, 0.58);
  const fact = n => n < 2 ? 1 : n * fact(n - 1);
  const fs = [
    { n: 'sin x', f: Math.sin, c: k => k % 2 ? (((k - 1) / 2) % 2 ? -1 : 1) / fact(k) : 0, xr: [-7, 7], yr: [-2.4, 2.4] },
    { n: 'cos x', f: Math.cos, c: k => k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fact(k), xr: [-7, 7], yr: [-2.4, 2.4] },
    { n: 'eˣ', f: Math.exp, c: k => 1 / fact(k), xr: [-4, 3], yr: [-1.5, 9] },
    { n: 'ln(1+x)', f: x => Math.log(1 + x), c: k => k ? (k % 2 ? 1 : -1) / k : 0, xr: [-1.5, 3], yr: [-3, 2.2] },
  ];
  let fi = 0, n = 1;
  const box = ctl(fig);
  fs.forEach((q, i) => button(box, q.n, () => { fi = i; $$('.ab.fn', box).forEach((b, j) => b.classList.toggle('on', j === i)); lp.reset(); }, 'fn' + (i ? '' : ' on')));
  const r = slider(box, 'n', 0, 13, 1, n, v => { n = v; lp.playing = false; draw(); });
  const out = readout(box);
  const lp = loop(fig, t => { n = Math.floor(t / 1.1) % 14; r.value = n; draw(); });
  caption(fig, 'Белый график: функция. Оранжевый: многочлен Тейлора Tₙ в нуле. С ростом n совпадение расползается от нуля всё дальше. Для ln(1+x) дальше x = 1 ряд не помогает: это радиус сходимости.');
  function draw() {
    o.fit(); const q = fs[fi]; const P = plane(o, q.xr, q.yr); P.clear(); P.grid(1);
    const T = x => { let s = 0, p = 1; for (let k = 0; k <= n; k++) { s += q.c(k) * p; p *= x; } return s; };
    P.fn(q.f, C.cream, 3.4, q.xr[0], q.xr[1]);
    P.fn(T, C.amber, 2.8, q.xr[0], q.xr[1]);
    P.dot(0, q.f(0), 6, C.sky);
    const terms = []; for (let k = 0; k <= n; k++) { const c = q.c(k); if (c) terms.push(`${c > 0 && terms.length ? '+' : c < 0 ? '−' : ''}${fracStr(Math.abs(c))}${k ? (k > 1 ? 'x' + sup(k) : 'x') : ''}`); }
    out.textContent = `T${sub(n)} = ${terms.join(' ') || '0'}`.slice(0, 90);
  }
  fig._draw = draw; draw();
};
function fracStr(c) { if (c === 1) return ''; for (let d = 1; d <= 6227020800; d *= 1) { if (Math.abs(1 / c - Math.round(1 / c)) < 1e-6) return '1/' + Math.round(1 / c); break; } return c.toFixed(3); }
function sup(k) { return String(k).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''); }
function sub(k) { return String(k).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''); }
A.tlimit = fig => {
  const o = canvasIn(fig, 0.56);
  const R = x => { if (Math.abs(x) < 0.05) return -1 / 12 + x * x * 0.0083; return (Math.cos(x) - Math.exp(-x * x / 2)) / x ** 4; };
  let xm = 2;
  const box = ctl(fig); const lp = loop(fig, t => { xm = 2 * Math.pow(0.5 + 0.5 * Math.cos(t * 0.7), 1.6) + 0.02; draw(); });
  playBtn(box, lp); const out = readout(box);
  caption(fig, 'График отношения (cos x − e^(−x²/2)) / x⁴. Около нуля оно прилипает к −1/12: это и есть предел, его даёт первый ненулевой член разложения.');
  function draw() {
    o.fit(); const P = plane(o, [-2.2, 2.2], [-0.11, 0.0]); P.clear();
    o.ctx.strokeStyle = C.grid; o.ctx.lineWidth = 1; for (let y = -0.1; y <= 0; y += 0.02) P.seg(-2.2, y, 2.2, y, C.grid, 1);
    P.seg(-2.2, -1 / 12, 2.2, -1 / 12, C.sky, 2, [7, 6]);
    P.fn(R, C.cream, 3.2, -2.2, 2.2);
    P.dot(xm, R(xm), 7, C.amber); P.dot(-xm, R(-xm), 7, C.amber);
    P.text('−1/12', -2.15, -1 / 12 + 0.004, C.sky);
    out.textContent = `x = ${xm.toFixed(3)}   отношение = ${R(xm).toFixed(5)}   −1/12 = −0.08333`;
  }
  fig._draw = draw; draw();
};
function cursorAnim(fig, cfg) {
  const o = canvasIn(fig, 0.62);
  let p = cfg.xr[0];
  const box = ctl(fig); const lp = loop(fig, t => { p = cfg.xr[0] + 0.3 + (cfg.xr[1] - cfg.xr[0] - 0.6) * (0.5 - 0.5 * Math.cos(t * 0.45)); draw(); });
  playBtn(box, lp); const out = readout(box);
  caption(fig, cfg.cap);
  function draw() {
    o.fit(); const P = plane(o, cfg.xr, cfg.yr, 26); P.clear(); P.grid(1);
    const H = o.h, W = o.w, sy = H - 14;
    const N = 300;
    for (let i = 0; i < N; i++) {
      const x = cfg.xr[0] + (cfg.xr[1] - cfg.xr[0]) * (i + 0.5) / N; const s = cfg.sign(x);
      o.ctx.fillStyle = s > 0 ? C.green : C.red; o.ctx.globalAlpha = cfg.tint ? 0.07 : 0.9;
      if (cfg.tint) o.ctx.fillRect(P.X(x) - W / N, 0, W / N * 2, H); else o.ctx.fillRect(P.X(x) - W / N, sy, W / N * 2, 6);
    }
    o.ctx.globalAlpha = 1;
    P.fn(cfg.f, C.cream, 3.4);
    (cfg.marks || []).forEach(m => { P.dot(m[0], m[1], 7, C.amber); P.text(m[2], m[0], m[1] + (m[3] || 0.35), C.amber, 'center', 13); });
    const k = cfg.d(p), y = cfg.f(p), L = cfg.tl || 1.2;
    P.seg(p - L, y - L * k, p + L, y + L * k, cfg.sign(p) > 0 ? C.green : C.red, 3);
    P.dot(p, y, 6.5, C.sky);
    out.textContent = cfg.read(p, k);
  }
  fig._draw = draw; draw();
}
A.mono = fig => cursorAnim(fig, {
  f: x => (x ** 3 - 3 * x * x - 9 * x + 5) / 8, d: x => (3 * x * x - 6 * x - 9) / 8, sign: x => 3 * x * x - 6 * x - 9,
  xr: [-3, 5.3], yr: [-3.6, 2.4], marks: [[-1, 1.25, 'max'], [3, -2.75, 'min', -0.55]],
  cap: 'Полоса снизу: знак f′. Зелёная касательная поднимается (функция растёт), красная опускается. Экстремумы там, где цвет меняется.',
  read: (p, k) => `x = ${p.toFixed(2)}   f′(x) ${k > 0 ? '> 0, растёт' : '< 0, убывает'}`,
});
A.convex = fig => cursorAnim(fig, {
  f: x => (x ** 3 - 6 * x * x + 1) / 8, d: x => (3 * x * x - 12 * x) / 8, sign: x => 6 * x - 12, tint: true,
  xr: [-2, 6.2], yr: [-4.6, 1.4], marks: [[2, -1.875, 'перегиб']], tl: 1.6,
  cap: 'Красная зона: f″ < 0, график выпуклый вверх и лежит под касательной. Зелёная: f″ > 0, график над касательной. Граница зон: точка перегиба.',
  read: p => `x = ${p.toFixed(2)}   f″(x) ${6 * p - 12 > 0 ? '> 0, выпукла вниз' : '< 0, выпукла вверх'}`,
});
const GR = {
  graph: { f: x => x * x / (x - 2), xr: [-6, 10], yr: [-10, 16], va: [2], ob: [1, 2], z: [[0, 0]], ex: [[0, 0, 'max'], [4, 8, 'min']], inf: [], grid: 2 },
  graph2: { f: x => x * Math.exp(-x * x / 2), xr: [-4, 4], yr: [-1, 1], va: [], ob: [0, 0], z: [[0, 0]], ex: [[1, 0.6065, 'max'], [-1, -0.6065, 'min']], inf: [[0, 0], [1.732, 0.3865], [-1.732, -0.3865]], grid: 0.5 },
  graphA: { f: x => (x * x - 3) / (x - 2), xr: [-6, 10], yr: [-8, 14], va: [2], ob: [1, 2], z: [[-1.732, 0], [1.732, 0]], ex: [[1, 2, 'max'], [3, 6, 'min']], inf: [], grid: 2 },
  graphB: { f: x => x * Math.exp(1 / x), xr: [-5, 6], yr: [-5, 9], va: [0], ob: [1, 1], z: [], ex: [[1, Math.E, 'min']], inf: [], holes: [[0, 0]], grid: 1 },
  graphC: { f: x => x ** 3 / (x - 1) ** 2, xr: [-5, 9], yr: [-6, 16], va: [1], ob: [1, 2], z: [[0, 0]], ex: [[3, 6.75, 'min']], inf: [[0, 0]], grid: 2 },
  graphX: { f: x => Math.cbrt(x * x * (x - 3)), xr: [-4, 7], yr: [-4, 6], va: [], obs: [[1, -1, -4, 7]], z: [[0, 0], [3, 0]], ex: [[0, 0, 'max'], [2, -1.587, 'min']], inf: [[3, 0]], grid: 1 },
  graphY: { f: x => x - 2 * Math.atan(x), xr: [-7, 7], yr: [-5, 5], va: [], obs: [[1, Math.PI, -7, 1.6], [1, -Math.PI, -1.6, 7]], z: [[-2.331, 0], [0, 0], [2.331, 0]], ex: [[-1, 0.571, 'max'], [1, -0.571, 'min']], inf: [[0, 0]], grid: 1 },
  graphZ: { f: x => Math.abs(x) > 1 ? (x * x + 1) / Math.sqrt(x * x - 1) : NaN, xr: [-6, 6], yr: [-1, 9], va: [-1, 1], obs: [[-1, 0, -6, -1], [1, 0, 1, 6]], z: [], ex: [[-1.732, 2.828, 'min'], [1.732, 2.828, 'min']], inf: [], grid: 1 },
};
function graphAnim(fig, g) {
  const o = canvasIn(fig, 0.62);
  const steps = ['Область и асимптоты', 'Нули', 'Экстремумы', 'Перегибы', 'Кривая'];
  let s = 0, prog = 0;
  const box = ctl(fig);
  const back = button(box, 'Сначала', () => { s = 0; prog = 0; paint(); });
  const nxt = button(box, 'Дальше', () => { if (s < 4) { s++; if (s === 4) { prog = 0; lp.reset(); lp.playing = true; } paint(); } }, 'on');
  const out = readout(box);
  const lp = loop(fig, t => { prog = Math.min(1, t / 1.6); draw(); if (prog >= 1) lp.playing = false; });
  lp.playing = false;
  function paint() { out.textContent = `Шаг ${s + 1} из 5: ${steps[s]}`; nxt.disabled = s >= 4; if (s < 4) draw(); }
  function draw() {
    o.fit(); const P = plane(o, g.xr, g.yr); P.clear(); P.grid(g.grid);
    g.va.forEach(v => P.seg(v, g.yr[0], v, g.yr[1], C.sky, 2, [8, 6]));
    (g.obs || (g.ob ? [[g.ob[0], g.ob[1], g.xr[0], g.xr[1]]] : [])).forEach(a => P.seg(a[2], a[0] * a[2] + a[1], a[3], a[0] * a[3] + a[1], C.sky, 2, [8, 6]));
    if (s >= 1) g.z.forEach(z => P.dot(z[0], z[1], 6, C.cream));
    if (s >= 2) g.ex.forEach(e => { P.dot(e[0], e[1], 7, C.amber); P.text(`${e[2]} (${+e[0].toFixed(2)}; ${+e[1].toFixed(2)})`, e[0], e[1] + (g.yr[1] - g.yr[0]) * (e[2] === 'max' ? 0.05 : -0.07), C.amber, 'center', 12); });
    if (s >= 3) g.inf.forEach(i => P.dot(i[0], i[1], 6, C.green));
    if (s >= 4) { P.fn(g.f, C.cream, 3.4, g.xr[0], g.xr[1], g.va, RM ? 1 : prog); (g.holes || []).forEach(hh => P.dot(hh[0], hh[1], 6, C.cream, true)); }
  }
  fig._draw = draw; paint();
}
Object.keys(GR).forEach(k => (A[k] = fig => graphAnim(fig, GR[k])));

let io = null;
function observeAnims(scope) {
  if (!io) io = new IntersectionObserver(es => es.forEach(e => {
    const fig = e.target;
    if (e.isIntersecting && !fig._init) { fig._init = true; const fn = A[fig.dataset.anim]; if (fn) fn(fig); }
    if (fig._loop) fig._loop.vis(e.isIntersecting);
  }), { rootMargin: '120px' });
  $$('figure.anim', scope).forEach(f => { if (!f._obs && f.offsetParent !== null) { f._obs = true; io.observe(f); } });
}
document.addEventListener('toggle', e => { const d = e.target; if (d.tagName === 'DETAILS' && d.open) observeAnims(d); }, true);
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => $$('figure.anim').forEach(f => f._draw && f.offsetParent && f._draw()), 150); });

$$('.view.exam').forEach(initExam);
paintProbs(); renderProgress(); countdown(); today(); heroParallax(); route();
})();
