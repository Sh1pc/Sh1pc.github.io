(() => {
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const snd = window.bentaSound;
  const rnd = (n) => Math.floor(Math.random() * n);
  const pics = {};
  const all = {};
  window.bentaArcade = all;
  const store = {
    get: (k) => { try { return +localStorage.getItem('benta-' + k) || 0; } catch { return 0; } },
    set: (k, v) => { try { localStorage.setItem('benta-' + k, v); } catch {} },
  };
  const tune = {
    tick: () => snd.tone(420, 0, .05, 'square', .06),
    turn: () => snd.tone(180, 0, .06, 'triangle', .3),
    good: () => [523, 784].forEach((f, i) => snd.tone(f, i * .07, .12)),
    hit: () => [160, 120].forEach((f, i) => snd.tone(f, i * .09, .16, 'sawtooth', .16)),
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => snd.tone(f, i * .12, .22)),
    lose: () => [294, 277, 262, 196].forEach((f, i) => snd.tone(f, i * .22, .35, 'triangle', .25)),
  };
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const bests = {
    backrooms: () => store.get('horror') && `Лучший побег: ${clock(store.get('horror'))}.`,
    mines: () => store.get('mines') && `Лучшее время: ${clock(store.get('mines'))}.`,
    pipes: () => store.get('pipes') && `Пройдено уровней: ${store.get('pipes')} из 5.`,
    cabbage: () => store.get('cabbage') && `Дольше всего продержались: ${store.get('cabbage')} с.`,
    snake: () => store.get('snake') && `Больше всего писем: ${store.get('snake')}.`,
  };
  const paintBests = () => document.querySelectorAll('[data-best]').forEach((p) => {
    p.textContent = bests[p.dataset.best]() || (p.closest('.games') ? 'Рекорда пока нет.' : '');
  });

  const SHADE = [[92, 60, 0], [176, 116, 0], [232, 158, 0], [255, 190, 30], [255, 232, 150], [255, 206, 70], [255, 182, 10], [240, 164, 0], [214, 144, 0], [184, 122, 0], [150, 98, 0], [112, 74, 0], [70, 46, 0]];
  const DRY = SHADE.map(([r, g, b]) => { const m = (r + g + b) / 3; return [m * .92 + 24, m * .95 + 26, m + 34]; });
  const made = new Map();
  const pipeTile = (sides, size, wet) => {
    const key = sides + size + wet;
    if (made.has(key)) return made.get(key);
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const x = c.getContext('2d');
    const im = x.createImageData(size, size);
    const half = size / 2, r = size * .27, lip = size * .36, edge = Math.max(2, Math.round(size * .1));
    const pal = wet ? SHADE : DRY;
    const put = (i, j, v, red) => {
      const s = pal[Math.max(0, Math.min(12, Math.floor((v + 1) / 2 * 13)))];
      const k = (j * size + i) * 4;
      const t = red ? [s[0] * .95 + 10, s[2] * .7, s[2] * .7 + 14] : s;
      im.data[k] = t[0]; im.data[k + 1] = t[1]; im.data[k + 2] = t[2]; im.data[k + 3] = 255;
    };
    const has = (d) => sides.includes(d);
    const cross = sides.length === 4;
    const bend = sides.length === 2 && !((has('n') && has('s')) || (has('e') && has('w')));
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const a = i + .5 - half, b = j + .5 - half;
      const band = (off, along) => {
        const near = Math.abs(along) > half - edge;
        const w = near ? lip : r;
        return Math.abs(off) <= w ? [off / w, near] : null;
      };
      let hit = null;
      if (bend) {
        const cx = has('e') ? half : -half, cy = has('s') ? half : -half;
        const d = Math.hypot(a - cx, b - cy) - half;
        const near = Math.abs(a) > half - edge && Math.sign(a) === Math.sign(cx) ? b : Math.abs(b) > half - edge && Math.sign(b) === Math.sign(cy) ? a : null;
        const w = near != null ? lip : r;
        if (Math.abs(d) <= w) hit = [d / w * (has('s') ? -1 : 1), near != null];
      } else {
        if (has('e') || has('w')) hit = band(b, a);
        if ((has('n') || has('s')) && (!hit || (cross && Math.abs(a) <= r))) hit = band(a, b) || hit;
        if (sides.length === 1) {
          const inside = { e: a > -r, w: a < r, s: b > -r, n: b < r }[sides];
          if (!inside) hit = null;
        }
      }
      if (hit) put(i, j, hit[0], hit[1]);
    }
    x.putImageData(im, 0, 0);
    made.set(key, c);
    return c;
  };

  const letter = (g, x, y, k = 1) => {
    const w = Math.round(22 * k), h = Math.round(15 * k);
    x = Math.round(x - w / 2);
    y = Math.round(y - h / 2);
    g.fillStyle = '#000';
    g.fillRect(x - 1, y - 1, w + 2, h + 2);
    g.fillStyle = '#fff';
    g.fillRect(x, y, w, h);
    g.fillStyle = '#1238d8';
    for (let i = 0; i < w / 2; i++) {
      const d = Math.floor(i * h / w);
      g.fillRect(x + i, y + d, 1, 1);
      g.fillRect(x + w - 1 - i, y + d, 1, 1);
    }
    g.fillStyle = '#e8001c';
    g.fillRect(x + Math.floor(w / 2) - 1, y + Math.floor(h / 2) - 1, 3, 3);
  };
  const raised = (g, x, y, s, fill = '#c0c0c0') => {
    g.fillStyle = '#fff';
    g.fillRect(x, y, s, s);
    g.fillStyle = '#6a6a6a';
    g.fillRect(x + 2, y + 2, s - 2, s - 2);
    g.fillStyle = fill;
    g.fillRect(x + 3, y + 3, s - 6, s - 6);
  };
  const ring = (g, x, y, s) => {
    g.strokeStyle = '#000';
    g.lineWidth = 3;
    g.strokeRect(x + 2.5, y + 2.5, s - 5, s - 5);
    g.strokeStyle = '#ff0';
    g.lineWidth = 1;
    g.strokeRect(x + 2.5, y + 2.5, s - 5, s - 5);
  };
  const digits = (g, t, cx, y) => {
    const set = '0123456789%/';
    let x = Math.round(cx - t.length * 6);
    for (const c of t) { g.drawImage(pics.num, set.indexOf(c) * 12, 0, 12, 18, x, y, 12, 18); x += 12; }
  };

  const make = (id, def) => {
    const box = document.querySelector(`[data-game="${id}"]`);
    const W = 320, H = def.h, T = H + 46;
    box.style.setProperty('--ar', (W / T).toFixed(3));
    box.innerHTML = `<div class="screen"><canvas width="${W}" height="${T}" tabindex="0" role="img"></canvas><p class="toast" role="status"></p><div class="cover"><h2></h2><p class="msg"></p><button type="button" class="go" disabled>Играть</button><p class="keys"></p></div></div><div class="panel"><div class="pad" role="group" aria-label="Управление"></div><div class="ways"><button type="button" class="hold" disabled>Пауза</button><button type="button" class="mute"></button><a class="btn" href="#games">Все игры</a></div></div>`;
    const q = (s) => box.querySelector(s);
    const cv = q('canvas');
    const g = cv.getContext('2d', { alpha: false });
    cv.setAttribute('aria-label', def.label);
    cv.className = def.kind;
    const E = { mode: 'off', keys: {}, W, H, box, calm: calm.matches };
    all[id] = E;
    snd.bind(q('.mute'));
    q('.keys').textContent = def.keys;
    let last = 0;
    E.toast = (t, ms = 2600) => {
      q('.toast').textContent = t;
      clearTimeout(E.tt);
      E.tt = setTimeout(() => { q('.toast').textContent = ''; }, ms);
    };
    E.cover = (title, text, button) => {
      q('h2').textContent = title;
      q('.msg').textContent = text;
      q('.go').textContent = button;
      q('.cover').hidden = false;
      q('.toast').textContent = '';
    };
    E.cover(def.title, def.intro, 'Играть');
    const paint = () => {
      g.imageSmoothingEnabled = false;
      def.draw(E, g);
      g.drawImage(pics[id], 0, H);
      const [a, b, face] = def.hud(E);
      digits(g, String(a), 70, H + 19);
      digits(g, String(b), 251, H + 19);
      if (face === 'cat') g.drawImage(pics.cat, 140, H + 5);
      else g.drawImage(pics.face, face * 40, 0, 40, 36, 140, H + 5, 40, 36);
    };
    E.paint = paint;
    const run = () => {
      E.mode = 'play';
      E.keys = {};
      E.calm = calm.matches;
      q('.cover').hidden = true;
      q('.hold').disabled = false;
      q('.hold').textContent = 'Пауза';
      snd.wake();
      cv.focus({ preventScroll: true });
      const r = box.getBoundingClientRect();
      if (r.bottom > innerHeight || r.top < 0) box.scrollIntoView({ block: r.height > innerHeight ? 'start' : 'end' });
      last = 0;
      requestAnimationFrame(tick);
    };
    const tick = (t) => {
      if (E.mode !== 'play') return;
      if (!$(id).classList.contains('on')) return pause();
      const dt = last ? Math.min(.05, (t - last) / 1000) : .016;
      last = t;
      def.update(E, dt);
      if (E.mode !== 'play') return;
      paint();
      requestAnimationFrame(tick);
    };
    const pause = () => {
      if (E.mode !== 'play') return;
      E.mode = 'pause';
      E.keys = {};
      E.cover('ПАУЗА', 'Все замерли. Даже сосед.', 'Дальше');
      q('.hold').textContent = 'Дальше';
    };
    E.end = (won, title, text, button = 'Ещё раз') => {
      if (E.mode !== 'play') return;
      E.mode = won ? 'win' : 'lose';
      E.keys = {};
      q('.hold').disabled = true;
      paint();
      (won ? tune.win : tune.lose)();
      paintBests();
      const wait = E.calm ? 0 : 900;
      E.veil = true;
      setTimeout(() => {
        E.veil = false;
        if (E.mode === 'play') return;
        E.cover(title, text, button);
        if ($(id).classList.contains('on')) q('.go').focus({ preventScroll: true });
      }, wait);
    };
    const start = () => { def.start(E); run(); };
    E.start = start;
    q('.go').addEventListener('click', () => { if (E.mode === 'pause') run(); else start(); });
    q('.hold').addEventListener('click', () => { if (E.mode === 'play') pause(); else if (E.mode === 'pause') run(); });

    const NAMES = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'act', Enter: 'act', KeyF: 'alt' };
    addEventListener('keydown', (e) => {
      if (!$(id).classList.contains('on') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (E.mode === 'pause' && e.code === 'Escape') { e.preventDefault(); return run(); }
      if (E.mode !== 'play') return;
      if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); return pause(); }
      if (e.code === 'KeyM' && !e.repeat) { snd.toggle(); return; }
      const k = NAMES[e.code];
      if (!k || (k === 'act' && e.target.closest('button, a'))) return;
      e.preventDefault();
      if (!e.repeat || def.repeat) def.key?.(E, k);
      E.keys[k] = 1;
    });
    addEventListener('keyup', (e) => { const k = NAMES[e.code]; if (k) E.keys[k] = 0; });
    addEventListener('blur', pause);
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
    addEventListener('hashchange', () => { if (location.hash !== '#content') pause(); });

    def.pad.forEach(([k, text, name]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      if (name) b.setAttribute('aria-label', name);
      if (text.length > 1) b.className = 'txt';
      q('.pad').append(b);
      if (k === 'flag' || k === 'alt') {
        if (k === 'flag') b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { if (E.mode === 'play') { def.key(E, k, b); cv.focus({ preventScroll: true }); } });
        return;
      }
      const off = () => { E.keys[k] = 0; b.style.borderStyle = ''; };
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try { b.setPointerCapture(e.pointerId); } catch {}
        if (E.mode !== 'play') return;
        def.key?.(E, k);
        E.keys[k] = 1;
        b.style.borderStyle = 'inset';
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => b.addEventListener(n, off));
      b.addEventListener('contextmenu', (e) => e.preventDefault());
      b.addEventListener('click', (e) => {
        if (e.detail || E.mode !== 'play') return;
        def.key?.(E, k);
        E.keys[k] = 1;
        setTimeout(off, 220);
      });
    });
    const spot = (e) => {
      const r = cv.getBoundingClientRect();
      const s = getComputedStyle(cv);
      const l = parseFloat(s.borderLeftWidth), t = parseFloat(s.borderTopWidth);
      return [(e.clientX - r.left - l) / (r.width - l * 2) * W, (e.clientY - r.top - t) / (r.height - t * 2) * T];
    };
    ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, (e) => {
      if (E.mode === 'play') def.point?.(E, n.slice(7), ...spot(e), e);
    }));
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    E.arm = () => { q('.go').disabled = false; };
  };

  const arrow = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

  make('mines', {
    h: 320, kind: 'flat', repeat: true,
    label: 'Сапёр: поле восемь на восемь, под клетками открытые сети Wi-Fi',
    title: 'САПЁР WI-FI',
    intro: 'Десять открытых сетей. Поставь на них замки, остальное открой.',
    keys: 'Мышь: открыть, правой кнопкой замок. Клавиши: стрелки, пробел, F.',
    pad: [['flag', 'Замок', 'Режим замка']],
    start(E) {
      Object.assign(E, { n: 8, bombs: 10, grid: null, open: new Uint8Array(64), lock: new Uint8Array(64), cx: 3, cy: 3, time: 0, boom: -1, flagMode: false, mood: 0, moodT: 0, cursor: false });
      E.box.querySelector('.pad button').setAttribute('aria-pressed', 'false');
    },
    near(i) {
      const r = [], x = i % 8, y = i >> 3;
      for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if ((a || b) && x + a >= 0 && x + a < 8 && y + b >= 0 && y + b < 8) r.push((y + b) * 8 + x + a);
      return r;
    },
    lay(E, i) {
      const ban = new Set([i, ...this.near(i)]);
      E.grid = new Int8Array(64);
      let k = E.bombs;
      while (k) { const c = rnd(64); if (!ban.has(c) && E.grid[c] !== -1) { E.grid[c] = -1; k--; } }
      for (let c = 0; c < 64; c++) if (E.grid[c] !== -1) E.grid[c] = this.near(c).filter((q) => E.grid[q] === -1).length;
    },
    reveal(E, i) {
      if (E.lock[i]) return;
      if (!E.grid) this.lay(E, i);
      if (E.open[i]) {
        const around = this.near(i);
        if (E.grid[i] > 0 && around.filter((q) => E.lock[q]).length === E.grid[i]) around.forEach((q) => { if (!E.open[q] && !E.lock[q]) this.reveal(E, q); });
        return;
      }
      if (E.mode !== 'play') return;
      if (E.grid[i] === -1) {
        E.boom = i;
        E.mood = 2;
        E.moodT = 99;
        tune.hit();
        return E.end(false, 'ПОДСЛУШАЛИ', 'Это была открытая сеть. Сосед читает: «Фа ватафа пепе шнейне».');
      }
      const q = [i];
      E.open[i] = 1;
      while (q.length) {
        const c = q.pop();
        if (E.grid[c] === 0) this.near(c).forEach((v) => { if (!E.open[v] && !E.lock[v]) { E.open[v] = 1; q.push(v); } });
      }
      tune.tick();
      E.mood = 3;
      E.moodT = .5;
      if (E.open.reduce((a, b) => a + b, 0) === 64 - E.bombs) {
        const t = Math.max(1, Math.round(E.time));
        const rec = !store.get('mines') || t < store.get('mines');
        if (rec) store.set('mines', t);
        E.mood = 3;
        E.moodT = 99;
        E.end(true, 'ВСЁ ПОД ЗАМКОМ', `Время ${clock(t)}.${rec ? ' Это рекорд, Вась.' : ''}`);
      }
    },
    flag(E, i) {
      if (E.open[i]) return;
      E.lock[i] ^= 1;
      tune.turn();
    },
    key(E, k, b) {
      if (k === 'flag') { E.flagMode = !E.flagMode; b.setAttribute('aria-pressed', E.flagMode); return; }
      E.cursor = true;
      if (arrow[k]) { E.cx = Math.max(0, Math.min(7, E.cx + arrow[k][0])); E.cy = Math.max(0, Math.min(7, E.cy + arrow[k][1])); }
      const i = E.cy * 8 + E.cx;
      if (k === 'act' && !E.keys.act) (E.flagMode ? this.flag : this.reveal).call(this, E, i);
      if (k === 'alt' && !E.keys.alt) this.flag(E, i);
    },
    point(E, n, x, y, e) {
      const cx = Math.floor(x / 40), cy = Math.floor(y / 40);
      const ok = cx >= 0 && cy >= 0 && cx < 8 && cy < 8;
      if (n === 'down' && ok) {
        E.cursor = false;
        E.cx = cx;
        E.cy = cy;
        E.press = { i: cy * 8 + cx, t: performance.now(), done: false };
        if (e.button === 2) { this.flag(E, E.press.i); E.press.done = true; return; }
        const p = E.press;
        if (e.pointerType === 'touch') p.w = setTimeout(() => { if (E.press === p && !p.done && E.mode === 'play') { p.done = true; this.flag(E, p.i); } }, 420);
      }
      if (n === 'cancel' && E.press) { clearTimeout(E.press.w); E.press = null; }
      if (n === 'up' && E.press) {
        const p = E.press;
        E.press = null;
        clearTimeout(p.w);
        if (!p.done && ok && cy * 8 + cx === p.i) (E.flagMode ? this.flag : this.reveal).call(this, E, p.i);
      }
    },
    update(E, dt) {
      if (E.grid) E.time += dt;
      E.moodT -= dt;
      if (E.moodT <= 0) E.mood = E.press ? 1 : 0;
    },
    draw(E, g) {
      const over = E.mode === 'lose' || E.mode === 'win';
      for (let i = 0; i < 64; i++) {
        const x = i % 8 * 40, y = (i >> 3) * 40;
        const bomb = E.grid && E.grid[i] === -1;
        if (E.open[i] || (over && bomb && !E.lock[i])) {
          g.fillStyle = '#808080';
          g.fillRect(x, y, 40, 40);
          g.fillStyle = i === E.boom ? '#ff2010' : bomb ? '#f0d020' : '#d4d4cc';
          g.fillRect(x + 1, y + 1, 39, 39);
          if (bomb) g.drawImage(pics.eye, x + Math.floor((40 - pics.eye.width) / 2), y + 1);
          else if (E.grid[i] > 0) g.drawImage(pics.digits, (E.grid[i] - 1) * 40, 0, 40, 40, x, y, 40, 40);
        } else {
          const down = E.press && !E.press.done && E.press.i === i && !E.lock[i];
          if (down) { g.fillStyle = '#808080'; g.fillRect(x, y, 40, 40); g.fillStyle = '#b4b4b4'; g.fillRect(x + 1, y + 1, 39, 39); } else raised(g, x, y, 40);
          if (E.lock[i]) g.drawImage(pics.digits, 320, 0, 40, 40, x, y, 40, 40);
        }
      }
      if (E.cursor && E.mode === 'play') ring(g, E.cx * 40, E.cy * 40, 40);
    },
    hud: (E) => [Math.max(0, E.bombs - E.lock.reduce((a, b) => a + b, 0)), Math.floor(E.time), E.mood],
  });

  const DIRS = { n: [0, -1, 's'], e: [1, 0, 'w'], s: [0, 1, 'n'], w: [-1, 0, 'e'] };
  const spin = (s) => [...s].map((c) => ({ n: 'e', e: 's', s: 'w', w: 'n' }[c])).sort().join('');
  make('pipes', {
    h: 240, kind: 'flat', repeat: true,
    label: 'Трубопровод: поле восемь на шесть, трубы поворачиваются нажатием',
    title: 'ТРУБОПРОВОД',
    intro: 'Нажимай на трубы, они поворачиваются. Письмо едет слева к синему шару справа.',
    keys: 'Мышь или стрелки и пробел. F пускает письмо сразу.',
    pad: [['alt', 'Пустить письмо']],
    start(E) {
      E.level = E.mode === 'win' ? (E.level % 5) + 1 : E.level || 1;
      E.cx = 0;
      E.cy = 2;
      E.cursor = false;
      E.lead = [24, 21, 18, 16, 14][E.level - 1];
      E.pace = [1.15, 1, .85, .72, .6][E.level - 1];
      const need = 10 + E.level * 2;
      let path = null;
      let inRow = 0;
      for (let t = 0; t < 4000 && !path; t++) {
        inRow = rnd(6);
        const seen = new Set([inRow * 8]);
        const p = [inRow * 8];
        while (true) {
          const c = p[p.length - 1], x = c % 8, y = c >> 3;
          if (x === 7 && p.length >= need) { path = p; break; }
          const go = Object.values(DIRS).filter(([a, b]) => x + a >= 0 && x + a < 8 && y + b >= 0 && y + b < 6 && !seen.has((y + b) * 8 + x + a));
          if (!go.length || p.length > need + 14) break;
          const [a, b] = go[rnd(go.length)];
          const n = (y + b) * 8 + x + a;
          seen.add(n);
          p.push(n);
        }
      }
      if (!path) path = [16, 17, 18, 19, 20, 21, 22, 23], inRow = 2;
      E.inRow = path[0] >> 3;
      E.outRow = path[path.length - 1] >> 3;
      E.tiles = Array.from({ length: 48 }, () => { const r = Math.random(); return r < .08 ? 'ensw' : r < .5 ? 'ew' : 'en'; });
      const side = (a, b) => Object.keys(DIRS).find((d) => b % 8 - a % 8 === DIRS[d][0] && (b >> 3) - (a >> 3) === DIRS[d][1]);
      path.forEach((c, i) => {
        const from = i ? side(c, path[i - 1]) : 'w';
        const to = i < path.length - 1 ? side(c, path[i + 1]) : 'e';
        E.tiles[c] = [from, to].sort().join('');
      });
      E.path = path;
      E.solved = [...E.tiles];
      E.tiles = E.tiles.map((s) => { for (let i = rnd(4); i > 0; i--) s = spin(s); return s; });
      E.wet = new Uint8Array(48);
      E.at = E.inRow * 8;
      E.from = 'w';
      E.go = 0;
      E.flowing = false;
      E.leak = null;
      setTimeout(() => E.toast(`Уровень ${E.level} из 5. Прораб смотрит.`), 0);
    },
    turn(E, i) {
      if (E.wet[i]) { E.toast('Там уже едет письмо.', 1200); return; }
      E.tiles[i] = spin(E.tiles[i]);
      tune.turn();
    },
    key(E, k) {
      if (k === 'alt') { if (!E.flowing) E.lead = 0; else E.rush = true; return; }
      E.cursor = true;
      if (arrow[k]) { E.cx = Math.max(0, Math.min(7, E.cx + arrow[k][0])); E.cy = Math.max(0, Math.min(5, E.cy + arrow[k][1])); }
      if (k === 'act' && !E.keys.act) this.turn(E, E.cy * 8 + E.cx);
    },
    point(E, n, x, y) {
      if (n !== 'down') return;
      const cx = Math.floor(x / 40), cy = Math.floor(y / 40);
      if (cx < 0 || cy < 0 || cx > 7 || cy > 5) return;
      E.cursor = false;
      E.cx = cx;
      E.cy = cy;
      this.turn(E, cy * 8 + cx);
    },
    enter(E) {
      if (!E.tiles[E.at].includes(E.from)) {
        E.leak = E.at;
        tune.hit();
        E.end(false, 'ПРОТЕЧКА', `Письмо выпало на стыке. Уровень ${E.level}. Прораб недоволен.`);
        return false;
      }
      E.wet[E.at] = 1;
      E.to = E.tiles[E.at].length === 4 ? DIRS[E.from][2] : [...E.tiles[E.at]].find((c) => c !== E.from);
      tune.tick();
      return true;
    },
    update(E, dt) {
      if (!E.flowing) {
        E.lead -= dt;
        if (E.lead <= 0) { E.lead = 0; E.flowing = true; E.rush = false; this.enter(E); }
        return;
      }
      E.go += dt / (E.rush ? .16 : E.pace);
      if (E.go < 1) return;
      E.go = 0;
      const x = E.at % 8 + DIRS[E.to][0], y = (E.at >> 3) + DIRS[E.to][1];
      if (x === 8 && y === E.outRow) {
        E.arrived = true;
        if (E.level > store.get('pipes')) store.set('pipes', E.level);
        const fin = E.level === 5;
        return E.end(true, fin ? 'ВСЁ ПРОЛОЖЕНО' : 'ДОЕХАЛО', fin ? 'Пять уровней из пяти. Прораб снимает каску.' : 'Письмо на месте. Дальше труб больше, а времени меньше.', fin ? 'Сначала' : `Уровень ${E.level + 1}`);
      }
      if (x < 0 || y < 0 || x > 7 || y > 5) {
        E.leak = E.at;
        tune.hit();
        return E.end(false, 'ПРОТЕЧКА', `Труба вывела в стену. Уровень ${E.level}. Прораб недоволен.`);
      }
      E.at = y * 8 + x;
      E.from = DIRS[E.to][2];
      this.enter(E);
    },
    draw(E, g) {
      for (let i = 0; i < 48; i++) {
        const x = i % 8 * 40, y = (i >> 3) * 40;
        g.fillStyle = (i + (i >> 3)) % 2 ? '#0b5f5c' : '#0f7470';
        g.fillRect(x, y, 40, 40);
        g.fillStyle = 'rgba(0,0,0,.25)';
        g.fillRect(x, y + 39, 40, 1);
        g.fillRect(x + 39, y, 1, 40);
        g.drawImage(pipeTile(E.tiles[i], 40, !!E.wet[i]), x, y);
        if (E.leak === i) { g.fillStyle = 'rgba(255,0,0,.45)'; g.fillRect(x, y, 40, 40); }
      }
      g.fillStyle = '#e8001c';
      g.fillRect(0, E.inRow * 40 + 4, 5, 32);
      g.fillStyle = '#ff0';
      for (let i = 0; i < 6; i++) g.fillRect(5 + i, E.inRow * 40 + 14 + i, 1, 12 - i * 2);
      if (!E.arrived) g.drawImage(pics.globe, 320 - Math.floor(pics.globe.width * .72), E.outRow * 40 + 2);
      if (E.flowing) {
        const x = E.at % 8 * 40 + 20, y = (E.at >> 3) * 40 + 20;
        const [a, b] = DIRS[E.from], [c, d] = DIRS[E.to || E.from];
        const k = E.go;
        letter(g, k < .5 ? x + a * 20 * (1 - k * 2) : x + c * 20 * (k * 2 - 1), k < .5 ? y + b * 20 * (1 - k * 2) : y + d * 20 * (k * 2 - 1));
      } else letter(g, 14, E.inRow * 40 + 20);
      if (E.arrived) { g.drawImage(pics.globe, 320 - pics.globe.width, E.outRow * 40 + 2); E.arrived = E.mode !== 'play'; }
      if (E.cursor && E.mode === 'play') ring(g, E.cx * 40, E.cy * 40, 40);
    },
    hud: (E) => [Math.ceil(E.lead), E.level + '/5', 'cat'],
  });

  make('cabbage', {
    h: 200, kind: 'swipe',
    label: 'Патрик против капусты: заяц внизу уворачивается от падающей капусты',
    title: 'ПАТРИК, КАПУСТОЧКА',
    intro: 'Она падает, он её не хочет. Продержись минуту, есть три жизни.',
    keys: 'Стрелки или A и D. Можно водить мышью или пальцем.',
    pad: [['left', '◄', 'Влево'], ['right', '►', 'Вправо']],
    start(E) {
      Object.assign(E, { x: 160, look: 1, time: 0, lives: 3, drops: [], next: .5, cool: 0, aim: null, mood: 0, moodT: 0, hop: 0, pile: [], calls: 0 });
    },
    key(E, k) { if (k === 'left' || k === 'right') E.aim = null; },
    point(E, n, x, y, e) {
      if (n === 'move' && e.pointerType !== 'mouse' && !e.buttons) return;
      if (n === 'move' || n === 'down') E.aim = Math.max(24, Math.min(296, x));
    },
    update(E, dt) {
      E.time += dt;
      E.cool -= dt;
      E.moodT -= dt;
      if (E.moodT <= 0) E.mood = E.lives === 1 ? 1 : 0;
      let v = (E.keys.right ? 1 : 0) - (E.keys.left ? 1 : 0);
      if (!v && E.aim != null) { const d = E.aim - E.x; v = Math.abs(d) < 3 ? 0 : Math.max(-1, Math.min(1, d / 14)); }
      E.x = Math.max(24, Math.min(296, E.x + v * 185 * dt));
      if (v) { E.look = v > 0 ? 1 : -1; E.hop += dt * 11; } else E.hop = 0;
      E.next -= dt;
      if (E.next <= 0) {
        const hard = Math.min(1, E.time / 55);
        E.next = .8 - hard * .36 + Math.random() * .25;
        const cure = E.lives < 3 && Math.random() < .07;
        const at = Math.random() < .4 ? E.x + rnd(60) - 30 : 18 + rnd(284);
        E.drops.push({ x: Math.max(18, Math.min(302, at)), y: -18, v: 78 + hard * 66 + rnd(30), a: rnd(6), s: (Math.random() - .5) * 6, cure });
        if (Math.floor(E.time / 12) > E.calls) { E.calls++; E.toast('Патрик, капусточк' + 'а'.repeat(E.calls + 1) + '!', 1500); }
      }
      E.drops = E.drops.filter((d) => {
        d.y += d.v * dt;
        d.a += d.s * dt;
        if (Math.abs(d.x - E.x) < 25 && d.y > 128 && d.y < 182) {
          if (d.cure) { E.lives = Math.min(3, E.lives + 1); E.mood = 3; E.moodT = 1; tune.good(); E.toast('Кусок трубы. Плюс жизнь.', 1500); return false; }
          if (E.cool <= 0) {
            E.lives--;
            E.cool = 1.1;
            E.mood = 2;
            E.moodT = 1;
            tune.hit();
            if (E.lives > 0) E.toast(E.lives === 2 ? 'Капуста попала. Патрик делает вид, что нет.' : 'Последняя жизнь, Вась.', 1700);
            return false;
          }
        }
        if (d.y > 184) { if (!d.cure) { E.pile.push({ x: d.x, y: 184 + rnd(5), t: 2.2 }); } return false; }
        return true;
      });
      E.pile.forEach((p) => { p.t -= dt; });
      E.pile = E.pile.filter((p) => p.t > 0);
      const s = Math.floor(E.time);
      if (E.lives <= 0) {
        if (s > store.get('cabbage')) store.set('cabbage', s);
        return E.end(false, 'НАКОРМИЛИ', `Патрик продержался ${s} с. Капуста победила.`);
      }
      if (E.time >= 60) {
        store.set('cabbage', 60);
        E.mood = 3;
        E.moodT = 99;
        E.end(true, 'НЕ ДРОГНУЛ', 'Целая минута под капустой. Патрик так и не попробовал.');
      }
    },
    draw(E, g) {
      g.drawImage(pics.bg, 60, 0, 320, 200, 0, 0, 320, 200);
      E.pile.forEach((p) => {
        if (p.t < .5 && Math.floor(p.t * 12) % 2 && !E.calm) return;
        g.drawImage(pics.cab, Math.round(p.x - 14), Math.round(p.y - 20), 28, 22);
      });
      E.drops.forEach((d) => {
        g.fillStyle = 'rgba(0,0,60,.35)';
        const w = 8 + Math.max(0, d.y) / 14;
        g.fillRect(Math.round(d.x - w), 186, Math.round(w * 2), 3);
      });
      const im = pics.hare;
      const hop = E.calm ? 0 : Math.abs(Math.sin(E.hop)) * 6;
      g.fillStyle = 'rgba(0,0,60,.4)';
      g.fillRect(Math.round(E.x - 20), 187, 40, 4);
      if (E.cool <= 0 || E.calm || Math.floor(E.cool * 10) % 2 === 0) {
        g.save();
        g.translate(Math.round(E.x), Math.round(191 - im.height - hop));
        g.scale(-E.look, 1);
        g.drawImage(im, -Math.floor(im.width / 2), 0);
        g.restore();
      }
      E.drops.forEach((d) => {
        const p = d.cure ? pics.pipe : pics.cab;
        g.save();
        g.translate(Math.round(d.x), Math.round(d.y));
        if (!E.calm) g.rotate(Math.round(d.a * 4) / 4);
        g.drawImage(p, -Math.floor(p.width / 2), -Math.floor(p.height / 2));
        g.restore();
      });
    },
    hud: (E) => [Math.max(0, Math.ceil(60 - E.time)), E.lives + '/3', E.mood],
  });

  make('snake', {
    h: 240, kind: 'swipe',
    label: 'Змейка-труба: жёлтая труба ползёт по полю и собирает письма',
    title: 'ЗМЕЙКА-ТРУБА',
    intro: 'Двадцать писем, и тоннель готов. С пятого письма приходит сосед.',
    keys: 'Стрелки или WASD. На телефоне кнопки или пальцем по полю.',
    pad: [['left', '◄', 'Влево'], ['up', '▲', 'Вверх'], ['down', '▼', 'Вниз'], ['right', '►', 'Вправо']],
    start(E) {
      Object.assign(E, { body: [[6, 7], [5, 7], [4, 7], [3, 7]], dir: [1, 0], turns: [], acc: 0, got: 0, foe: null, foeT: 0, mood: 0, moodT: 0, drag: null, grow: 0 });
      this.food(E);
    },
    free(E, far) {
      for (let t = 0; t < 500; t++) {
        const p = [rnd(20), rnd(15)];
        if (E.body.some(([a, b]) => a === p[0] && b === p[1])) continue;
        if (E.foe && Math.abs(E.foe[0] - p[0]) + Math.abs(E.foe[1] - p[1]) < 3) continue;
        if (E.mail && E.mail[0] === p[0] && E.mail[1] === p[1]) continue;
        if (far && Math.abs(E.body[0][0] - p[0]) + Math.abs(E.body[0][1] - p[1]) < far) continue;
        return p;
      }
      return [0, 0];
    },
    food(E) { E.mail = this.free(E, 3); },
    key(E, k) {
      const d = arrow[k];
      if (!d) return;
      const was = E.turns[E.turns.length - 1] || E.dir;
      if ((d[0] === -was[0] && d[1] === -was[1]) || (d[0] === was[0] && d[1] === was[1]) || E.turns.length > 2) return;
      E.turns.push(d);
    },
    point(E, n, x, y) {
      if (n === 'down') E.drag = [x, y];
      if (n === 'up' || n === 'cancel') E.drag = null;
      if (n === 'move' && E.drag) {
        const a = x - E.drag[0], b = y - E.drag[1];
        if (Math.max(Math.abs(a), Math.abs(b)) < 16) return;
        this.key(E, Math.abs(a) > Math.abs(b) ? (a > 0 ? 'right' : 'left') : (b > 0 ? 'down' : 'up'));
        E.drag = [x, y];
      }
    },
    lost(E, why) {
      if (E.got > store.get('snake')) store.set('snake', E.got);
      E.mood = 2;
      E.moodT = 99;
      tune.hit();
      E.end(false, 'ТРУБУ ПРОРВАЛО', `${why} Писем собрано: ${E.got} из 20.`);
    },
    update(E, dt) {
      E.moodT -= dt;
      if (E.moodT <= 0) E.mood = E.foe && Math.abs(E.foe[0] - E.body[0][0]) + Math.abs(E.foe[1] - E.body[0][1]) < 5 ? 1 : 0;
      E.acc += dt;
      const step = Math.max(.085, .17 - E.got * .0042);
      if (E.acc < step) return;
      E.acc -= step;
      if (E.turns.length) E.dir = E.turns.shift();
      const [x, y] = [E.body[0][0] + E.dir[0], E.body[0][1] + E.dir[1]];
      if (x < 0 || y < 0 || x > 19 || y > 14) return this.lost(E, 'Стена крепче.');
      const eat = x === E.mail[0] && y === E.mail[1];
      const tail = eat || E.grow ? E.body : E.body.slice(0, -1);
      if (tail.some(([a, b]) => a === x && b === y)) return this.lost(E, 'Хвост не едят.');
      if (E.foe && E.foe[0] === x && E.foe[1] === y) return this.lost(E, 'Сосед залез в трубу.');
      E.body.unshift([x, y]);
      if (eat) {
        E.got++;
        E.grow++;
        E.mood = 3;
        E.moodT = .7;
        tune.good();
        if (E.got === 20) {
          store.set('snake', 20);
          E.moodT = 99;
          return E.end(true, 'ТОННЕЛЬ ГОТОВ', 'Двадцать писем внутри. Связь есть, Вась.');
        }
        this.food(E);
        if (E.got === 5) { E.foe = this.free(E, 8); E.toast('Сосед вышел подглядывать. Не врежься.'); }
        if (E.got === 7) E.toast('Семь. Сикс-севен.', 1500);
      }
      if (E.grow && !eat) E.grow--;
      else if (!eat) E.body.pop();
      if (E.foe && ++E.foeT % 5 === 0) {
        const go = Object.values(arrow).map(([a, b]) => [E.foe[0] + a, E.foe[1] + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < 20 && b < 15 && !E.body.some(([c, d]) => c === a && d === b) && !(a === E.mail[0] && b === E.mail[1]) && Math.abs(a - E.body[0][0]) + Math.abs(b - E.body[0][1]) > 1);
        if (go.length) E.foe = go[rnd(go.length)];
      }
    },
    draw(E, g) {
      for (let y = 0; y < 15; y++) for (let x = 0; x < 20; x++) {
        g.fillStyle = (x + y) % 2 ? '#8fb4d8' : '#a9cbe8';
        g.fillRect(x * 16, y * 16, 16, 16);
      }
      letter(g, E.mail[0] * 16 + 8, E.mail[1] * 16 + 8, .62);
      const to = (a, b) => (b[0] > a[0] ? 'e' : b[0] < a[0] ? 'w' : b[1] > a[1] ? 's' : 'n');
      E.body.forEach((p, i) => {
        const s = [];
        if (i) s.push(to(p, E.body[i - 1]));
        if (i < E.body.length - 1) s.push(to(p, E.body[i + 1]));
        if (!i) s.push({ '1,0': 'e', '-1,0': 'w', '0,1': 's', '0,-1': 'n' }[E.dir]);
        g.drawImage(pipeTile([...new Set(s)].sort().join(''), 16, true), p[0] * 16, p[1] * 16);
      });
      const [hx, hy] = E.body[0];
      const [a, b] = E.dir;
      g.fillStyle = '#c00018';
      g.fillRect(hx * 16 + (a > 0 ? 11 : a < 0 ? 0 : 1), hy * 16 + (b > 0 ? 11 : b < 0 ? 0 : 1), a ? 5 : 14, b ? 5 : 14);
      g.fillStyle = '#1a0006';
      g.fillRect(hx * 16 + (a > 0 ? 14 : a < 0 ? 0 : 4), hy * 16 + (b > 0 ? 14 : b < 0 ? 0 : 4), a ? 2 : 8, b ? 2 : 8);
      if (E.foe) {
        g.fillStyle = 'rgba(0,0,60,.35)';
        g.fillRect(E.foe[0] * 16 + 1, E.foe[1] * 16 + 13, 14, 3);
        g.drawImage(pics.eye, 0, pics.eye.height - pics.eye.width, pics.eye.width, pics.eye.width, E.foe[0] * 16 - 1, E.foe[1] * 16 - 3, 18, 18);
      }
    },
    hud: (E) => [E.got + '/20', Math.max(store.get('snake'), E.got), E.mood],
  });

  const load = (n, src) => new Promise((ok) => {
    const i = new Image();
    i.onload = ok;
    i.onerror = ok;
    i.src = src;
    pics[n] = i;
  });
  let armed = false;
  const arm = () => {
    if (armed || !document.querySelector('[data-game]') || !Object.keys(all).some((id) => $(id).classList.contains('on'))) return;
    armed = true;
    Promise.all([
      load('num', 'img/g-num.png'), load('face', 'img/g-face.png'), load('bg', 'img/bg.gif'),
      ...['mines', 'pipes', 'cabbage', 'snake', 'digits', 'cat', 'eye', 'hare', 'cab', 'pipe', 'globe'].map((n) => load(n, `img/a-${n}.png`)),
    ]).then(() => Object.values(all).forEach((e) => e.arm()));
  };
  addEventListener('hashchange', () => { arm(); paintBests(); });
  arm();
  paintBests();
})();
