(() => {
  const $ = (id) => document.getElementById(id);
  const cv = $('maze');
  const g = cv.getContext('2d', { alpha: false });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 320;
  const H = 180, HUD = 46, N = 19, TEX = 64, PROJ = 222, NEED = 3;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v / 16 - .5) / 18);
  let frame, px, zbuf, cone;
  const size = (w) => {
    W = w;
    cv.width = W;
    cv.height = H + HUD;
    frame = g.createImageData(W, H);
    px = new Uint32Array(frame.data.buffer);
    zbuf = new Float32Array(W);
    cone = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const r = Math.hypot((x - W / 2) / (W * .515), (y - H * .54) / 112);
      cone[y * W + x] = Math.max(.1, Math.min(1, 1.38 - r * 1.4));
    }
  };
  size(320);
  const rgb = (r, g2, b) => (255 << 24) | (b << 16) | (g2 << 8) | r;
  const pics = {};
  const sprites = {};
  const G = { mode: 'off' };
  window.bentaGame = G;

  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    draw(x);
    return new Uint32Array(x.getImageData(0, 0, w, h).data.buffer.slice(0));
  };
  const grain = (x, w, h, n) => {
    const d = x.getImageData(0, 0, w, h);
    for (let i = 0; i < d.data.length; i += 4) {
      const r = (Math.random() - .5) * n;
      d.data[i] += r;
      d.data[i + 1] += r;
      d.data[i + 2] += r * .7;
    }
    x.putImageData(d, 0, 0);
  };
  const paper = (x) => {
    x.fillStyle = '#d8bc42';
    x.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 64; i += 16) {
      x.fillStyle = '#c4a52e';
      x.fillRect(i, 0, 7, 64);
      x.fillStyle = '#e8d268';
      x.fillRect(i + 8, 0, 1, 64);
      for (let j = 0; j < 64; j += 8) {
        x.fillStyle = '#b08f22';
        x.fillRect(i + 11, j + (i % 32 ? 4 : 0), 3, 2);
        x.fillRect(i + 12, j + (i % 32 ? 2 : -2), 1, 6);
      }
    }
  };
  const skirting = (x) => {
    x.fillStyle = '#7a5f18';
    x.fillRect(0, 57, 64, 7);
    x.fillStyle = '#a98a34';
    x.fillRect(0, 57, 64, 1);
  };
  const sign = (a, b, bg, fg) => canvasTex(64, 64, (x) => {
    paper(x);
    grain(x, 64, 64, 14);
    skirting(x);
    x.fillStyle = '#3a2c08';
    x.fillRect(6, 15, 54, 28);
    x.fillStyle = bg;
    x.fillRect(5, 14, 53, 27);
    x.fillStyle = fg;
    x.textAlign = 'center';
    x.font = 'bold 11px Arial, "Liberation Sans", sans-serif';
    x.fillText(a, 31, 26, 50);
    x.fillText(b, 31, 37, 50);
  });
  const walls = [
    null,
    canvasTex(64, 64, (x) => { paper(x); grain(x, 64, 64, 14); skirting(x); }),
    canvasTex(64, 64, (x) => {
      paper(x);
      x.fillStyle = 'rgba(90,60,0,.28)';
      [[18, 20, 15], [30, 34, 11], [22, 44, 8]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
      grain(x, 64, 64, 18);
      skirting(x);
    }),
    canvasTex(64, 64, (x) => {
      paper(x);
      grain(x, 64, 64, 14);
      skirting(x);
      x.fillStyle = '#5a5a50';
      x.fillRect(16, 8, 32, 18);
      for (let i = 0; i < 5; i++) { x.fillStyle = '#c8c4a8'; x.fillRect(18, 10 + i * 3, 28, 2); }
    }),
    sign('СИКС', 'СЕВЕН', '#f4f0e0', '#d0001c'),
    sign('СВЯЗИ', 'НЕТ, ВАСЬ', '#0a2a8c', '#ffffff'),
    sign('НЕ', 'СЮДА', '#ffe000', '#000000'),
    sign('ВЕРНИТЕ', '1996', '#000000', '#40ff40'),
    sign('ОН', 'СЗАДИ', '#1a0000', '#e01818'),
    sign('НЕ', 'ДЫШИ', '#e8e0c8', '#700000'),
  ];
  const carpet = canvasTex(64, 64, (x) => { x.fillStyle = '#a08234'; x.fillRect(0, 0, 64, 64); grain(x, 64, 64, 46); });
  const ceil = canvasTex(64, 64, (x) => {
    x.fillStyle = '#dccf94';
    x.fillRect(0, 0, 64, 64);
    grain(x, 64, 64, 20);
    x.fillStyle = '#a8965a';
    x.fillRect(0, 0, 64, 1);
    x.fillRect(0, 32, 64, 1);
    x.fillRect(0, 0, 1, 64);
    x.fillRect(32, 0, 1, 64);
  });

  const rnd = (n) => Math.floor(Math.random() * n);
  const cell = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 1 : G.map[y * N + x]);
  const lampAt = (x, y) => (x + y * 2) % 3 === 0;
  const live = (x, y) => (x * 7 + y * 13 + G.salt) % 4 === 0;
  const flood = (sx, sy) => {
    const d = new Int16Array(N * N).fill(-1);
    const q = [sy * N + sx];
    d[q[0]] = 0;
    for (let i = 0; i < q.length; i++) {
      for (const s of [1, -1, N, -N]) {
        const k = q[i] + s;
        if (d[k] < 0 && !G.map[k]) { d[k] = d[q[i]] + 1; q.push(k); }
      }
    }
    return d;
  };
  const build = () => {
    G.map = new Uint8Array(N * N).fill(1);
    const st = [[1, 1]];
    G.map[N + 1] = 0;
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const go = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => x + a > 0 && y + b > 0 && x + a < N - 1 && y + b < N - 1 && G.map[(y + b) * N + x + a]);
      if (!go.length) { st.pop(); continue; }
      const [a, b] = go[rnd(go.length)];
      G.map[(y + b / 2) * N + x + a / 2] = 0;
      G.map[(y + b) * N + x + a] = 0;
      st.push([x + a, y + b]);
    }
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      if ((x + y) % 2 && G.map[y * N + x] && Math.random() < .42) G.map[y * N + x] = 0;
    }
    for (let i = 0; i < N * N; i++) {
      if (!G.map[i]) continue;
      const r = Math.random();
      G.map[i] = r < .72 ? 1 : r < .8 ? 2 : r < .86 ? 3 : 4 + rnd(6);
    }
    G.salt = rnd(4);
    G.amb = new Float32Array(N * N);
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      if (G.map[y * N + x] || !lampAt(x, y) || !live(x, y)) continue;
      G.amb[y * N + x] = Math.max(G.amb[y * N + x], .3);
      [1, -1, N, -N].forEach((s) => { const k = y * N + x + s; if (!G.map[k]) G.amb[k] = Math.max(G.amb[k], .13); });
    }
    const d = flood(1, 1);
    const free = [];
    d.forEach((v, i) => { if (v > 5) free.push(i); });
    const far = free.reduce((m, i) => (d[i] > d[m] ? i : m), free[0]);
    G.exit = { x: far % N + .5, y: Math.floor(far / N) + .5, type: 'gate' };
    const taken = [far];
    const pick = (gap) => {
      for (let t = 0; t < 400; t++) {
        const i = free[rnd(free.length)];
        if (taken.every((k) => Math.abs(k % N - i % N) + Math.abs(Math.floor(k / N) - Math.floor(i / N)) >= gap)) { taken.push(i); return i; }
      }
      const i = free.find((k) => !taken.includes(k));
      taken.push(i);
      return i;
    };
    const put = (type, gap) => { const i = pick(gap); return { type, x: i % N + .5, y: Math.floor(i / N) + .5 }; };
    G.things = [G.exit];
    for (let i = 0; i < NEED; i++) G.things.push(put('pipe', 6));
    for (let i = 0; i < 5; i++) G.things.push(put('cab', 3));
    G.things.push(put('hare', 3));
    G.foe = Object.assign(put('foe', 5), { act: 'roam', t: 0, lost: 0, step: 0, to: null });
    G.things.push(G.foe);
    G.ghost = null;
  };

  const toast = (t, ms = 2600) => {
    $('toast').textContent = t;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { $('toast').textContent = ''; }, ms);
  };

  const { tone, noise, scream, hush, wake, humTo, darkTo, loud } = window.bentaSound;
  const side = (t) => Math.sin(Math.atan2(t.y - G.y, t.x - G.x) - G.a);
  const tune = {
    step: () => { tone(62 + rnd(16), 0, .08, 'triangle', .2); noise(0, .07, .05, 420, 200); },
    pipe: () => [392, 370, 262].forEach((f, i) => tone(f, i * .12, .3, 'triangle', .16)),
    cab: () => [330, 294].forEach((f, i) => tone(f, i * .07, .1, 'square', .07)),
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .12, .22)),
    foot: (v, pan) => { tone(62 + rnd(8), 0, .3, 'sine', v * 1.5, pan, 27); tone(118, 0, .07, 'triangle', v * .7, pan, 45); noise(.01, .16, v * .8, 240, 90, pan); },
    heart: (v) => { tone(52, 0, .14, 'sine', v, 0, 36); tone(47, .17, .16, 'sine', v * .8, 0, 32); },
    breath: (pan) => { noise(0, .8, .16, 500, 1300, pan, .3); noise(.95, 1.1, .2, 1100, 320, pan, .3); },
    whisper: (pan) => { for (let i = 0; i < 6; i++) noise(i * .13 + Math.random() * .05, .11, .12, 1800 + rnd(2600), 1200 + rnd(1800), pan, .03, 4); },
    creak: (pan) => tone(190 + rnd(80), 0, .9, 'sawtooth', .035, pan, 96),
    hunt: () => { [98, 104, 147, 155].forEach((f) => tone(f, 0, 1.7, 'sawtooth', .13, 0, f * .7)); noise(0, 1.2, .2, 300, 2400, 0, .8); },
    sting: () => { [880, 932, 1244].forEach((f) => tone(f, 0, .5, 'sawtooth', .13, 0, f * .9)); noise(0, .4, .25, 3200, 900); },
    out: () => { tone(120, 0, .25, 'square', .09, 0, 38); noise(0, .06, .3, 1800); },
  };

  const keys = {};
  const mark = (v) => ({ KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyA: 'sl', KeyD: 'sr', KeyQ: 'sl', KeyE: 'sr' }[v]);
  const letGo = () => Object.keys(keys).forEach((k) => { keys[k] = 0; });

  const begin = () => {
    build();
    Object.assign(G, { x: 1.5, y: 1.5, a: cell(2, 1) ? Math.PI / 2 : 0, power: 100, pipes: 0, time: 0, bob: 0, walked: 0, flash: 0, cheer: 0, flick: 1, nextFlick: 2, light: 1, want: 1, safe: 11, boo: null, show: null, dying: 0, next: 9 + Math.random() * 11, shake: 0, pitch: 0, heart: 1, eerie: 5, had: [], log: [], seen: new Uint8Array(N * N), rooms: new Set(), said: {}, think: 0 });
    letGo();
    wake();
    G.mode = 'play';
    $('cover').hidden = true;
    $('pause').disabled = false;
    $('pause').textContent = 'Пауза';
    humTo(.035);
    darkTo(.06, 2);
    cv.focus({ preventScroll: true });
    grab();
    if (big()) { last = 0; toast('Найди три куска трубы. Не шуми.', 4200); return requestAnimationFrame(tick); }
    const box = $('game').getBoundingClientRect();
    if (box.bottom > innerHeight || box.top < 0) $('game').scrollIntoView({ block: box.height > innerHeight ? 'start' : 'end' });
    toast('Найди три куска трубы. Не шуми.', 4200);
    last = 0;
    requestAnimationFrame(tick);
  };
  const cover = (title, text, button) => {
    $('cTitle').textContent = title;
    $('cText').textContent = text;
    $('warn').hidden = true;
    $('start').textContent = button;
    $('cover').hidden = false;
    $('wide').hidden = big();
    $('toast').textContent = '';
    humTo(0);
    darkTo(0, .1);
    hush();
  };
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const best = () => { try { return +localStorage.getItem('benta-maze') || 0; } catch { return 0; } };
  const showBest = () => { $('best').textContent = best() ? `Лучший побег на этом устройстве: ${clock(best())}.` : ''; };
  const big = () => document.fullscreenElement === $('game') || $('game').classList.contains('fake');
  const fit = () => {
    const on = big();
    $('game').classList.toggle('full', on);
    document.documentElement.classList.toggle('stuck', on);
    $('full').textContent = on ? 'Свернуть' : 'На весь экран';
    if (on) {
      const tall = innerHeight > innerWidth;
      size(tall ? 320 : Math.max(320, Math.min(500, Math.round(innerWidth / innerHeight * (H + HUD) / 2) * 2)));
    } else size(320);
    $('game').style.setProperty('--w', W);
    if (G.map) draw();
  };
  const widen = async (on = !big()) => {
    const box = $('game');
    if (!on) { box.classList.remove('fake'); if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); return fit(); }
    const ask = box.requestFullscreen || box.webkitRequestFullscreen;
    try { await ask.call(box, { navigationUI: 'hide' }); } catch { box.classList.add('fake'); }
    if (!document.fullscreenElement && !document.webkitFullscreenElement) box.classList.add('fake');
    try { await screen.orientation?.lock?.('landscape'); } catch {}
    fit();
  };
  let mouse = false;
  document.addEventListener('pointerdown', (e) => { mouse = e.pointerType === 'mouse'; $('game').classList.toggle('mouse', mouse); }, true);
  const locked = () => document.pointerLockElement === cv;
  const grab = () => {
    if (!mouse || locked() || G.mode !== 'play') return;
    try { const p = cv.requestPointerLock(); p?.catch?.(() => {}); } catch {}
  };
  const free = () => { if (locked()) document.exitPointerLock(); };
  const stop = (mode, why) => {
    if (G.mode !== 'play') return;
    G.mode = mode;
    G.halt = performance.now();
    free();
    letGo();
    $('pause').disabled = mode !== 'pause';
    if (mode === 'pause') {
      cover('ПАУЗА', 'Он тоже ждёт.', 'Дальше');
      $('pause').textContent = 'Дальше';
      return;
    }
    if (mode === 'win') {
      const t = G.time;
      const rec = !best() || t < best();
      if (rec) try { localStorage.setItem('benta-maze', t.toFixed(1)); } catch {}
      showBest();
      cover('ВЫЛЕЗ!', `Тоннель собран, Вась. Время ${clock(t)}, комнат ${G.rooms.size}.${rec ? ' Это рекорд.' : ''}`, 'Ещё раз');
      tune.win();
    } else {
      cover(why === 'foe' ? 'НАШЁЛ' : 'ТЕМНО', `${why === 'foe' ? 'Сосед больше не подглядывает. Он рядом.' : 'Лампа села, а он нет.'} Труб найдено: ${G.pipes} из ${NEED}.`, 'Ещё раз');
    }
    G.boo = null;
    G.light = 1;
    draw();
    $('start').focus({ preventScroll: true });
  };
  const resume = () => {
    G.mode = 'play';
    $('cover').hidden = true;
    $('pause').textContent = 'Пауза';
    wake();
    humTo(.035);
    darkTo(.06);
    cv.focus({ preventScroll: true });
    grab();
    last = 0;
    requestAnimationFrame(tick);
  };

  const blocked = (x, y) => {
    const r = .22;
    return cell(Math.floor(x - r), Math.floor(y - r)) || cell(Math.floor(x + r), Math.floor(y - r)) || cell(Math.floor(x - r), Math.floor(y + r)) || cell(Math.floor(x + r), Math.floor(y + r));
  };
  const near = (t, r) => Math.hypot(t.x - G.x, t.y - G.y) < r;

  const clear = (ax, ay, bx, by) => {
    const l = Math.hypot(bx - ax, by - ay), n = Math.ceil(l * 6);
    for (let i = 1; i < n; i++) if (cell(Math.floor(ax + (bx - ax) * i / n), Math.floor(ay + (by - ay) * i / n))) return false;
    return true;
  };
  const inView = (t, wide = .6) => {
    const dx = t.x - G.x, dy = t.y - G.y;
    const z = dx * Math.cos(G.a) + dy * Math.sin(G.a), q = -dx * Math.sin(G.a) + dy * Math.cos(G.a);
    return z > .2 && Math.abs(q / z) < wide && clear(G.x, G.y, t.x, t.y);
  };
  const ahead = (a, max) => {
    let l = 0;
    while (l < max && !cell(Math.floor(G.x + Math.cos(a) * (l + .35)), Math.floor(G.y + Math.sin(a) * (l + .35)))) l += .1;
    return l;
  };
  const spot = (a, l) => ({ type: 'foe', x: G.x + Math.cos(a) * l, y: G.y + Math.sin(a) * l });
  const lose = (f) => {
    const d = flood(Math.floor(G.x), Math.floor(G.y));
    const far = [];
    d.forEach((v, i) => { if (v > 11) far.push(i); });
    const i = far.length ? far[rnd(far.length)] : Math.floor(G.exit.y) * N + Math.floor(G.exit.x);
    Object.assign(f, { x: i % N + .5, y: Math.floor(i / N) + .5, to: null, act: 'roam', t: 0, lost: 0 });
  };
  const boo = (n, then) => {
    G.boo = { n, t: 0, then };
    G.show = null;
    G.ghost = null;
    G.log.push('boo' + n);
    $('toast').textContent = '';
    hush();
    humTo(0);
    scream([1, 1.28, .8][n]);
    buzz([220, 40, 320]);
  };
  const after = () => {
    G.light = 0;
    G.want = 1;
    G.safe = Math.max(G.safe, 7);
    G.next = 15 + Math.random() * 20;
    humTo(.035);
    noise(.2, 2.4, .1, 6000, 5200, 0, .05, 6);
  };
  const joke = ['', 'Патрик, капусточка?', 'Связь есть, Вась.'];
  const shows = {
    quiet: (s) => {
      if (s.t < .1 && !s.a) { s.a = 1; humTo(0); darkTo(0, .15); s.end = 2 + Math.random() * 2.6; }
      if (s.t > s.end) { darkTo(.06, 1); const n = 1 + rnd(2); boo(n, () => { after(); toast(joke[n]); }); }
    },
    blink: (s) => {
      if (!s.d) s.d = Math.min(5.5, ahead(G.a, 5.5));
      const k = Math.floor(s.t / 1.15);
      if (k !== s.k) {
        s.k = k;
        if (k % 2) {
          const l = [0, s.d, 0, s.d * .58, 0, .95][k];
          G.ghost = spot(G.a, Math.min(l, ahead(G.a, 6)));
          G.want = 1;
          tone(100, 0, .12, 'square', .05);
          if (k === 5) { boo(0, after); return; }
        } else { G.want = 0; G.ghost = null; tune.out(); }
      }
    },
    back: (s) => {
      if (!s.n) { s.n = 1; s.next = 0; }
      if (s.t > s.next && s.n < 8) { tune.foot(.1 + s.n * .07, 0); stomp(s.n * .08); s.next = s.t + .58 - s.n * .03; s.n++; }
      if (s.n >= 6 && !G.ghost) {
        const l = ahead(G.a + Math.PI, 1.5);
        if (l > .5) { G.ghost = spot(G.a + Math.PI, l); tune.breath(rnd(2) ? .7 : -.7); }
        else { s.n = 1; if (s.t > 9) { G.show = null; } }
      }
      if (G.ghost) {
        if (Math.hypot(G.ghost.x - G.x, G.ghost.y - G.y) > 3.4) { G.ghost = null; G.show = null; return; }
        if (inView(G.ghost, .5)) {
          if (!s.seen) { s.seen = s.t; tune.sting(); }
          if (s.t - s.seen > .32) boo(0, after);
        } else if (s.t > 12) { G.ghost = null; G.show = null; }
      }
    },
    stand: (s) => {
      if (!G.ghost && !s.done) {
        const l = ahead(G.a, 7);
        if (l < 2.6) { if (s.t > 7) G.show = null; return; }
        G.ghost = spot(G.a, l);
        s.t0 = s.t;
        tune.creak(0);
        G.log.push('stand');
      }
      const near2 = G.ghost && Math.hypot(G.ghost.x - G.x, G.ghost.y - G.y) < 1.9;
      if (G.ghost && (s.t - s.t0 > 2.4 || near2)) { G.want = 0; s.done = s.t; tune.out(); G.ghost = null; tune.whisper(rnd(2) ? .8 : -.8); }
      if (s.done && s.t - s.done > 1.3) { G.want = 1; G.show = null; G.next = 9 + Math.random() * 10; }
    },
  };
  const direct = (dt) => {
    const s = G.show;
    if (s) { s.t += dt; shows[s.kind](s); if (!G.show && !G.boo) G.next = Math.max(G.next, 9 + Math.random() * 9); return; }
    G.next -= dt;
    if (G.next > 0 || G.foe.act === 'hunt') return;
    let pool = ['quiet', 'back', 'stand', 'blink'].filter((k) => k !== G.had[G.had.length - 1]);
    if (ahead(G.a, 6) < 2.6) pool = pool.filter((k) => k !== 'blink' && k !== 'stand');
    const kind = G.force || pool[rnd(pool.length)];
    G.had.push(kind);
    G.log.push(kind);
    G.show = { kind, t: 0 };
  };
  const chase = (dt) => {
    const e = G.foe;
    const d = Math.hypot(e.x - G.x, e.y - G.y);
    const seen = d < 7 && clear(e.x, e.y, G.x, G.y);
    e.t += dt;
    if (e.act === 'roam' && !G.show && G.safe <= 0 && ((seen && d < 6) || e.t > 26)) {
      e.act = 'hunt';
      e.t = 0;
      e.lost = 0;
      e.to = null;
      G.log.push('hunt');
      tune.hunt();
      toast(seen ? 'Он тебя увидел.' : 'Он тебя услышал.', 2200);
    }
    if (e.act === 'hunt') {
      e.lost = seen ? 0 : e.lost + dt;
      if (e.lost > 6 && d > 4 && e.t > 9) { lose(e); G.safe = 9; toast('Отстал. Кажется.'); tune.whisper(side(e)); }
    }
    const fast = e.act === 'hunt' ? (G.pipes === NEED ? 2.12 : 1.9) : 1.2;
    if (e.act === 'hunt' && d < 1.1 && seen) { if (d > .3) { e.x += (G.x - e.x) / d * fast * dt; e.y += (G.y - e.y) / d * fast * dt; } e.to = null; } else {
      const at = Math.floor(e.y) * N + Math.floor(e.x);
      if (e.to == null) {
        const f = flood(Math.floor(G.x), Math.floor(G.y));
        const ways = [1, -1, N, -N].map((q) => at + q).filter((q) => !G.map[q]);
        if (e.act === 'hunt' || f[at] > 9) e.to = ways.reduce((m, q) => (f[q] < f[m] ? q : m), ways[0]);
        else { const fresh = ways.filter((q) => q !== e.from); e.to = (fresh.length ? fresh : ways)[rnd(fresh.length || ways.length)]; }
        e.from = at;
      }
      const tx = e.to % N + .5, ty = Math.floor(e.to / N) + .5;
      const l = Math.hypot(tx - e.x, ty - e.y);
      const k = Math.min(l, fast * dt);
      if (l > .02) { e.x += (tx - e.x) / l * k; e.y += (ty - e.y) / l * k; }
      if (l - k < .03) e.to = null;
    }
    e.step += dt * fast;
    if (e.step > .95) { e.step = 0; const v = Math.max(0, .75 - d * .075); if (v > .02) { tune.foot(v, side(e) * .9); stomp(e.act === 'hunt' ? v * 1.1 : v * .5); } }
    G.heart -= dt;
    const close = e.act === 'hunt' ? d : d + 3;
    if (G.heart <= 0) { G.heart = Math.max(.42, Math.min(1.5, close * .16)); if (close < 9) tune.heart(Math.max(.08, .5 - close * .05)); }
    if (G.safe <= 0 && d < .62) {
      G.power -= 28;
      const dead = G.power <= 0;
      boo(0, () => {
        if (dead) { G.power = 0; return stop('lose', 'foe'); }
        lose(e);
        after();
        G.safe = 12;
        toast('Он забрал 28 заряда.', 3000);
      });
    }
  };

  const buzz = (v) => { if (loud() && !calm.matches) try { navigator.vibrate?.(v); } catch {} };
  const stomp = (v) => { G.shake = Math.min(1, Math.max(G.shake, v)); if (v > .16) buzz(Math.round(20 + v * 70)); };
  const update = (dt) => {
    G.shake = Math.max(0, G.shake - dt * 2.6);
    G.light += Math.max(-dt * 6, Math.min(dt * 2.6, G.want - G.light));
    if (G.boo) {
      G.boo.t += dt;
      if (G.boo.t > 1.05) { const f = G.boo.then; G.boo = null; f(); }
      return;
    }
    if (G.dying) {
      G.dying += dt;
      if (G.dying > 2.3) boo(rnd(3), () => stop('lose'));
      return;
    }
    G.time += dt;
    G.power -= dt * .5;
    G.flash = Math.max(0, G.flash - dt * 1.6);
    G.cheer = Math.max(0, G.cheer - dt);
    G.safe = Math.max(0, G.safe - dt);
    G.nextFlick -= dt;
    if (!calm.matches && G.nextFlick <= 0) { G.flick = .6; G.nextFlick = (G.power < 25 ? 1 : 2.4) + Math.random() * 4; }
    G.flick = Math.min(1, G.flick + dt * 2.2);
    G.eerie -= dt;
    if (G.eerie <= 0) { G.eerie = 6 + Math.random() * 9; const q = Math.random() < .5 ? -.8 : .8; [tune.creak, tune.whisper, tune.breath][rnd(3)](q); }
    G.a += ((keys.right ? 1 : 0) - (keys.left ? 1 : 0)) * 2.5 * dt;
    const f = (keys.up ? 1 : 0) - (keys.down ? .7 : 0);
    const s = (keys.sr ? 1 : 0) - (keys.sl ? 1 : 0);
    if (f || s) {
      const k = 2.7 * dt / Math.max(1, Math.hypot(f, s));
      const dx = (Math.cos(G.a) * f - Math.sin(G.a) * s) * k;
      const dy = (Math.sin(G.a) * f + Math.cos(G.a) * s) * k;
      if (!blocked(G.x + dx, G.y)) G.x += dx;
      if (!blocked(G.x, G.y + dy)) G.y += dy;
      const was = Math.floor(G.bob / Math.PI);
      G.bob += dt * 9;
      if (Math.floor(G.bob / Math.PI) !== was) tune.step();
    }
    const here = Math.floor(G.y) * N + Math.floor(G.x);
    G.rooms.add(here);
    if (G.rooms.size === 67 && !G.said.six) { G.said.six = 1; toast('Комната 67. Сикс-севен.'); }

    G.things = G.things.filter((t) => {
      if (t.type === 'pipe' && near(t, .55)) {
        G.pipes++;
        G.cheer = 1.6;
        tune.pipe();
        G.foe.t += 14;
        toast(G.pipes === NEED ? 'Труба собрана. Тоннель мигает на карте. Беги.' : `Кусок трубы: ${G.pipes} из ${NEED}. Звякнуло громко.`, 3400);
        return false;
      }
      if (t.type === 'cab' && near(t, .55)) {
        G.power = Math.min(100, G.power + 22);
        G.cheer = 1;
        tune.cab();
        toast('Капусточка. Плюс 22 заряда.');
        return false;
      }
      return true;
    });
    const hare = G.things.find((t) => t.type === 'hare');
    if (hare && near(hare, 1.5) && !G.said.hare) { G.said.hare = 1; toast('Патрик, капусточка! Патрик смотрит не на тебя.', 3000); if (!G.show && Math.random() < .5) { G.show = { kind: 'quiet', t: 0 }; G.log.push('quiet'); } }
    if (near(G.exit, .7)) {
      if (G.pipes === NEED) return Math.random() < .5 || !G.log.some((q) => q.startsWith('boo')) ? boo(0, () => stop('win')) : stop('win');
      if (!G.said.gate) { G.said.gate = 1; setTimeout(() => { G.said.gate = 0; }, 4000); toast(`Тоннелю не хватает труб: есть ${G.pipes} из ${NEED}.`); }
    }

    direct(dt);
    if (!G.boo) chase(dt);
    if (G.boo) return;
    if (G.power < 25 && !G.said.low) { G.said.low = 1; toast('Лампа садится. Найди капусту.'); }
    if (G.power > 40) G.said.low = 0;
    if (G.power <= 0) { G.power = 0; G.dying = .01; G.want = 0; G.show = null; G.ghost = null; hush(); humTo(0); darkTo(0, .1); tune.out(); tune.breath(0); }
  };

  const scare = () => {
    const { n, t } = G.boo;
    const still = calm.matches;
    const z = still ? 1.06 : 1.02 + Math.min(.42, t * t * .5);
    const j = still ? 0 : 7 * Math.max(0, 1 - t * .7);
    const w = W * z, h = (H + HUD) * z;
    g.fillStyle = '#000';
    g.fillRect(0, 0, W, H + HUD);
    if (t > .97) return;
    g.imageSmoothingEnabled = false;
    g.drawImage(pics['boo' + n], Math.round((W - w) / 2 + Math.sin(t * 71) * j), Math.round((H + HUD - h) * .42 + Math.cos(t * 57) * j), Math.round(w), Math.round(h));
  };
  const draw = () => {
    if (G.boo) return scare();
    const plane = W / 2 / PROJ;
    const shake = calm.matches ? 0 : G.shake;
    const mid = Math.round(H / 2 + G.pitch + (calm.matches ? 0 : Math.sin(G.bob) * 2.2) + Math.sin(G.time * 47) * shake * 9);
    const ca = Math.cos(G.a + Math.sin(G.time * 39) * shake * .03), sa = Math.sin(G.a + Math.sin(G.time * 39) * shake * .03);
    const glow = (.62 + .38 * Math.min(1, G.power / 45)) * G.flick * G.light;
    const amb = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : G.amb[y * N + x] * G.light * G.flick);
    const red = G.flash;
    const lit = (c, l) => {
      let r = (c & 255) * l * .9, q = (c >> 8 & 255) * l * .87, b = (c >> 16 & 255) * l;
      if (red) { r = r + (200 - r) * red * .5; q *= 1 - red * .5; b *= 1 - red * .5; }
      return rgb(r > 255 ? 255 : r, q > 255 ? 255 : q, b > 255 ? 255 : b);
    };
    const level = (l, x, y) => Math.max(.012, Math.round((l + BAYER[(y & 3) * 4 + (x & 3)]) * 18) / 18);

    for (let y = 0; y < H; y++) {
      const up = y < mid;
      const row = up ? mid - y - .5 : y - mid + .5;
      const dist = PROJ * .5 / Math.max(.5, row);
      if (dist > 16) { px.fill(rgb(3, 2, 1), y * W, y * W + W); continue; }
      const base = Math.max(0, 1.02 - dist * .2) * glow;
      let wx = G.x + dist * (ca + sa * plane), wy = G.y + dist * (sa - ca * plane);
      const sx = -dist * sa * plane * 2 / W, sy = dist * ca * plane * 2 / W;
      for (let x = 0; x < W; x++, wx += sx, wy += sy) {
        const mx = Math.floor(wx), my = Math.floor(wy);
        const fx = wx - mx, fy = wy - my;
        const lamp = lampAt(mx, my);
        if (up && lamp && fx > .2 && fx < .8 && fy > .32 && fy < .68) {
          const on = live(mx, my);
          const l = on ? G.light * G.flick * Math.max(.35, 1 - dist * .06) : .05 + base * cone[y * W + x] * .4;
          px[y * W + x] = rgb(255 * l, 250 * l, 215 * l);
          continue;
        }
        const t = (Math.floor(fy * TEX) & 63) * 64 + (Math.floor(fx * TEX) & 63);
        px[y * W + x] = lit((up ? ceil : carpet)[t], level(base * cone[y * W + x] + amb(mx, my), x, y));
      }
    }

    for (let x = 0; x < W; x++) {
      const k = (2 * (x + .5) / W - 1) * plane;
      const rx = ca - sa * k, ry = sa + ca * k;
      let mx = Math.floor(G.x), my = Math.floor(G.y);
      const ddx = Math.abs(1 / rx), ddy = Math.abs(1 / ry);
      const ix = rx < 0 ? -1 : 1, iy = ry < 0 ? -1 : 1;
      let tx = (rx < 0 ? G.x - mx : mx + 1 - G.x) * ddx, ty = (ry < 0 ? G.y - my : my + 1 - G.y) * ddy;
      let side = 0, w = 0;
      let px0 = mx, py0 = my;
      for (let i = 0; i < 48 && !w; i++) {
        px0 = mx;
        py0 = my;
        if (tx < ty) { tx += ddx; mx += ix; side = 0; } else { ty += ddy; my += iy; side = 1; }
        w = cell(mx, my);
        if (i < 5 && mx >= 0 && my >= 0 && mx < N && my < N) G.seen[my * N + mx] = 1;
      }
      const dist = Math.max(.05, side ? ty - ddy : tx - ddx);
      zbuf[x] = dist;
      const h = PROJ / dist;
      const y0 = Math.max(0, Math.ceil(mid - h / 2)), y1 = Math.min(H, Math.ceil(mid + h / 2));
      let u = side ? G.x + dist * rx : G.y + dist * ry;
      u -= Math.floor(u);
      if ((!side && rx < 0) || (side && ry > 0)) u = 1 - u;
      const tu = Math.min(63, Math.floor(u * 64));
      const base = Math.max(0, 1.06 - dist * .19) * glow * (side ? .82 : 1);
      const by = amb(px0, py0) * (side ? .8 : 1);
      const tex = walls[w || 1];
      for (let y = y0; y < y1; y++) {
        const v = Math.min(63, Math.max(0, Math.floor((y - (mid - h / 2)) / h * 64)));
        px[y * W + x] = lit(tex[v * 64 + tu], level(base * cone[y * W + x] * (1.1 - v / 210) + by, x, y));
      }
    }

    const look = { pipe: [.42, 0], cab: [.4, 0], foe: [.98, 0], hare: [.68, 0], gate: [.86, 0] };
    (G.ghost ? [...G.things, G.ghost] : G.things).map((t) => {
      const dx = t.x - G.x, dy = t.y - G.y;
      return { t, z: dx * ca + dy * sa, s: -dx * sa + dy * ca };
    }).filter((q) => q.z > .18).sort((a, b) => b.z - a.z).forEach(({ t, z, s }) => {
      const im = sprites[t.type];
      if (!im) return;
      const [tall, lift] = look[t.type];
      const h = PROJ / z * tall, w = h * im.w / im.h;
      const cx = W / 2 + s / z * PROJ;
      const foot = mid + PROJ / z * (.5 - lift);
      const foe = t.type === 'foe';
      const by = amb(Math.floor(t.x), Math.floor(t.y));
      const x0 = Math.max(0, Math.ceil(cx - w / 2)), x1 = Math.min(W, Math.ceil(cx + w / 2));
      const y0 = Math.max(0, Math.ceil(foot - h)), y1 = Math.min(H, Math.ceil(foot));
      const base = Math.max(t.type === 'pipe' || t.type === 'cab' ? .2 : 0, 1.25 - z * (foe ? .27 : .19)) * glow * (t.type === 'gate' && G.pipes < NEED ? .7 : 1);
      for (let x = x0; x < x1; x++) {
        if (zbuf[x] < z) continue;
        const u = Math.min(im.w - 1, Math.floor((x - (cx - w / 2)) / w * im.w));
        for (let y = y0; y < y1; y++) {
          const c = im.d[Math.min(im.h - 1, Math.floor((y - (foot - h)) / h * im.h)) * im.w + u];
          if (c >>> 24 < 129) continue;
          const eye = foe && (c & 255) > 205 && (c >> 8 & 255) > 170 && y < foot - h * .8;
          px[y * W + x] = lit(c, eye ? Math.max(.75 * G.light, base) : level(base * cone[y * W + x] + by, x, y));
        }
      }
    });
    g.putImageData(frame, 0, 0);
    hud();
  };

  const digits = (t, cx, y) => {
    const set = '0123456789%/';
    let x = Math.round(cx - t.length * 6);
    for (const c of t) { g.drawImage(pics.num, set.indexOf(c) * 12, 0, 12, 18, x, y, 12, 18); x += 12; }
  };
  const hud = () => {
    const left = (W - 320) / 2;
    if (left) { g.fillStyle = '#c0c0c0'; g.fillRect(0, H, W, HUD); g.fillStyle = '#fff'; g.fillRect(0, H, W, 2); }
    g.save();
    g.translate(left, 0);
    g.drawImage(pics.hud, 0, H);
    digits(Math.ceil(G.power) + '%', 37, H + 19);
    digits(G.pipes + '/' + NEED, 103, H + 19);
    digits(String(G.rooms.size), 217, H + 19);
    const mood = G.mode === 'win' || G.cheer > 0 ? 3 : G.foe.act === 'hunt' || G.ghost || G.show || G.power < 25 ? 2 : G.power < 60 || Math.hypot(G.foe.x - G.x, G.foe.y - G.y) < 6 ? 1 : 0;
    G.mood = mood;
    g.drawImage(pics.face, mood * 40, 0, 40, 36, 140, H + 5, 40, 36);
    const ox = 264, oy = H + 4;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (!G.seen[y * N + x] && !G.rooms.has(y * N + x)) continue;
      g.fillStyle = G.map[y * N + x] ? '#d8bc42' : '#5a4a18';
      g.fillRect(ox + x * 2, oy + y * 2, 2, 2);
    }
    const dot = (t, c, r = 2) => { g.fillStyle = c; g.fillRect(ox + Math.floor(t.x) * 2 - (r > 2 ? 1 : 0), oy + Math.floor(t.y) * 2 - (r > 2 ? 1 : 0), r, r); };
    G.things.forEach((t) => {
      const known = G.seen[Math.floor(t.y) * N + Math.floor(t.x)];
      if (t.type === 'pipe' && known) dot(t, '#ff3020');
      if (t.type === 'cab' && known) dot(t, '#60ff40');
      if (t.type === 'gate' && (known || G.pipes === NEED) && (calm.matches || G.pipes < NEED || Math.floor(G.time * 4) % 2)) dot(t, '#00ffff', 4);
    });
    dot(G, '#ffffff');
    g.fillStyle = '#ff60ff';
    g.fillRect(Math.round(ox + Math.floor(G.x) * 2 + .5 + Math.cos(G.a) * 2.4), Math.round(oy + Math.floor(G.y) * 2 + .5 + Math.sin(G.a) * 2.4), 1, 1);
    g.restore();
  };

  let last = 0;
  const tick = (t) => {
    if (G.mode !== 'play') return;
    if (!$('backrooms').classList.contains('on')) return stop('pause');
    const dt = last ? Math.min(.05, (t - last) / 1000) : .016;
    last = t;
    update(dt);
    if (G.mode !== 'play') return;
    draw();
    requestAnimationFrame(tick);
  };

  $('start').addEventListener('click', () => { if (G.mode === 'pause') resume(); else if (G.ready) begin(); });
  $('pause').addEventListener('click', () => { if (G.mode === 'play') stop('pause'); else if (G.mode === 'pause') resume(); });
  const mute = () => {
    if (window.bentaSound.toggle() && G.mode === 'play') { humTo(.035); darkTo(.06); }
  };
  window.bentaSound.bind($('sound'));
  addEventListener('keydown', (e) => {
    if (G.mode === 'pause' && e.code === 'Escape' && !big()) { e.preventDefault(); if (performance.now() - G.halt > 500) resume(); return; }
    if (G.mode !== 'play' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); return stop('pause'); }
    if (e.code === 'KeyM' && !e.repeat) return mute();
    const k = mark(e.code);
    if (k) { keys[k] = 1; e.preventDefault(); }
  });
  addEventListener('keyup', (e) => { const k = mark(e.code); if (k) keys[k] = 0; });
  addEventListener('blur', () => { letGo(); stop('pause'); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop('pause'); });
  addEventListener('hashchange', () => { if (location.hash !== '#content') stop('pause'); });

  document.querySelectorAll('[data-hold]').forEach((b) => {
    const k = b.dataset.hold;
    const off = () => { keys[k] = 0; b.style.borderStyle = ''; };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { b.setPointerCapture(e.pointerId); } catch {}
      if (G.mode === 'play') { keys[k] = 1; b.style.borderStyle = 'inset'; }
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => b.addEventListener(n, off));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('click', (e) => {
      if (e.detail || G.mode !== 'play') return;
      keys[k] = 1;
      setTimeout(off, 260);
    });
  });
  $('full').addEventListener('click', async () => { G.moving = true; await widen(); setTimeout(() => { G.moving = false; grab(); }, 350); });
  $('wide').addEventListener('click', async () => { G.moving = true; if (G.mode === 'pause') resume(); else if (G.ready) begin(); await widen(true); setTimeout(() => { G.moving = false; grab(); }, 350); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach((n) => document.addEventListener(n, () => { if (!document.fullscreenElement && !document.webkitFullscreenElement) $('game').classList.remove('fake'); fit(); }));
  addEventListener('resize', () => { if (big()) fit(); });
  let held = false;
  document.addEventListener('pointerlockchange', () => {
    if (locked()) { held = true; return; }
    if (held && G.mode === 'play' && !G.moving) stop('pause');
    held = false;
  });
  document.addEventListener('mousemove', (e) => {
    if (!locked() || G.mode !== 'play' || G.boo) return;
    if (Math.abs(e.movementX) > 400) return;
    G.a += e.movementX * .0026;
    G.pitch = Math.max(-55, Math.min(55, G.pitch - e.movementY * .32));
  });
  let drag = null;
  cv.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return grab();
    drag = [e.clientX, e.clientY];
    try { cv.setPointerCapture(e.pointerId); } catch {}
  });
  cv.addEventListener('pointermove', (e) => {
    if (!drag || G.mode !== 'play') return;
    G.a += (e.clientX - drag[0]) / cv.clientWidth * 3.4;
    if (big()) G.pitch = Math.max(-55, Math.min(55, G.pitch - (e.clientY - drag[1]) / cv.clientHeight * 150));
    drag = [e.clientX, e.clientY];
  });
  ['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { drag = null; }));
  cv.addEventListener('contextmenu', (e) => e.preventDefault());

  const load = (n) => new Promise((ok) => {
    const i = new Image();
    i.onload = ok;
    i.onerror = ok;
    i.src = `img/g-${n}.png`;
    pics[n] = i;
  });
  $('start').disabled = true;
  $('wide').disabled = true;
  const arm = () => {
    if (G.ready || G.loading || !$('backrooms').classList.contains('on')) return;
    G.loading = true;
    Promise.all(['hud', 'num', 'face', 'foe', 'pipe', 'hare', 'cab', 'gate', 'boo0', 'boo1', 'boo2'].map(load)).then(() => {
      ['foe', 'pipe', 'hare', 'cab', 'gate'].forEach((n) => {
        const i = pics[n];
        if (i.width) sprites[n] = { w: i.width, h: i.height, d: canvasTex(i.width, i.height, (x) => x.drawImage(i, 0, 0)) };
      });
      G.ready = true;
      $('start').disabled = false;
      $('wide').disabled = false;
    });
  };
  addEventListener('hashchange', arm);
  arm();
  showBest();
})();
