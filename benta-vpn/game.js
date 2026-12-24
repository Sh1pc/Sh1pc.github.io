(() => {
  const $ = (id) => document.getElementById(id);
  const cv = $('maze');
  const g = cv.getContext('2d', { alpha: false });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 320, H = 180, HUD = 46, N = 19, TEX = 64, PROJ = 222, NEED = 3;
  const frame = g.createImageData(W, H);
  const px = new Uint32Array(frame.data.buffer);
  const zbuf = new Float32Array(W);
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v / 16 - .5) / 12);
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
      G.map[i] = r < .72 ? 1 : r < .8 ? 2 : r < .86 ? 3 : 4 + rnd(4);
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
    G.eye = put('eye', 5);
    G.things.push(G.eye);
  };

  const toast = (t, ms = 2600) => {
    $('toast').textContent = t;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { $('toast').textContent = ''; }, ms);
  };

  let ac = null;
  let master = null;
  let hum = null;
  let loud = true;
  const wake = () => {
    if (!loud || ac) { ac?.resume?.(); return; }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    ac = new A();
    master = ac.createGain();
    master.gain.value = .5;
    master.connect(ac.destination);
    const o = ac.createOscillator();
    const f = ac.createBiquadFilter();
    hum = ac.createGain();
    o.type = 'sawtooth';
    o.frequency.value = 100;
    f.type = 'bandpass';
    f.frequency.value = 300;
    f.Q.value = 2;
    hum.gain.value = 0;
    o.connect(f).connect(hum).connect(master);
    o.start();
  };
  const tone = (freq, at, len, type = 'square', vol = .12) => {
    if (!ac || !loud) return;
    const o = ac.createOscillator();
    const v = ac.createGain();
    const t = ac.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    v.gain.setValueAtTime(vol, t);
    v.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(v).connect(master);
    o.start(t);
    o.stop(t + len);
  };
  const tune = {
    step: () => tone(70 + rnd(20), 0, .07, 'triangle', .25),
    pipe: () => [392, 523, 659].forEach((f, i) => tone(f, i * .08, .16)),
    cab: () => [330, 294].forEach((f, i) => tone(f, i * .07, .1, 'square', .1)),
    eye: () => [220, 208, 196, 185].forEach((f, i) => tone(f, i * .09, .14, 'sawtooth', .14)),
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .12, .22)),
    lose: () => [294, 277, 262, 196].forEach((f, i) => tone(f, i * .22, .35, 'triangle', .25)),
  };
  const humTo = (v) => { if (hum && ac) hum.gain.setTargetAtTime(v, ac.currentTime, .15); };

  const keys = {};
  const mark = (v) => ({ KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyA: 'sl', KeyD: 'sr', KeyQ: 'sl', KeyE: 'sr' }[v]);
  const letGo = () => Object.keys(keys).forEach((k) => { keys[k] = 0; });

  const begin = () => {
    build();
    Object.assign(G, { x: 1.5, y: 1.5, a: cell(2, 1) ? Math.PI / 2 : 0, power: 100, pipes: 0, time: 0, bob: 0, walked: 0, flash: 0, cheer: 0, flick: 1, safe: 7, seen: new Uint8Array(N * N), rooms: new Set(), said: {}, path: null, think: 0 });
    letGo();
    wake();
    G.mode = 'play';
    $('cover').hidden = true;
    $('pause').disabled = false;
    $('pause').textContent = 'Пауза';
    humTo(.05);
    cv.focus({ preventScroll: true });
    const box = $('game').getBoundingClientRect();
    if (box.bottom > innerHeight || box.top < 0) $('game').scrollIntoView({ block: box.height > innerHeight ? 'start' : 'end' });
    toast('Найди три куска трубы. Капуста заряжает лампу.', 4200);
    last = 0;
    requestAnimationFrame(tick);
  };
  const cover = (title, text, button) => {
    $('cTitle').textContent = title;
    $('cText').textContent = text;
    $('start').textContent = button;
    $('cover').hidden = false;
    $('toast').textContent = '';
    humTo(0);
  };
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const best = () => { try { return +localStorage.getItem('benta-maze') || 0; } catch { return 0; } };
  const showBest = () => { $('best').textContent = best() ? `Лучший побег на этом устройстве: ${clock(best())}.` : ''; };
  const stop = (mode) => {
    if (G.mode !== 'play') return;
    G.mode = mode;
    letGo();
    $('pause').disabled = mode !== 'pause';
    if (mode === 'pause') {
      cover('ПАУЗА', 'Лампа не садится, сосед отвернулся.', 'Дальше');
      $('pause').textContent = 'Дальше';
      return;
    }
    if (mode === 'win') {
      tune.win();
      const t = G.time;
      const rec = !best() || t < best();
      if (rec) try { localStorage.setItem('benta-maze', t.toFixed(1)); } catch {}
      showBest();
      cover('ВЫЛЕЗ!', `Тоннель собран, Вась. Время ${clock(t)}, комнат ${G.rooms.size}.${rec ? ' Это рекорд.' : ''}`, 'Ещё раз');
    } else {
      tune.lose();
      cover('ТЕМНО', `Лампа села. Труб найдено: ${G.pipes} из ${NEED}. Бывает, Вась.`, 'Ещё раз');
    }
    draw();
    $('start').focus({ preventScroll: true });
  };
  const resume = () => {
    G.mode = 'play';
    $('cover').hidden = true;
    $('pause').textContent = 'Пауза';
    wake();
    humTo(.05);
    cv.focus({ preventScroll: true });
    last = 0;
    requestAnimationFrame(tick);
  };

  const blocked = (x, y) => {
    const r = .22;
    return cell(Math.floor(x - r), Math.floor(y - r)) || cell(Math.floor(x + r), Math.floor(y - r)) || cell(Math.floor(x - r), Math.floor(y + r)) || cell(Math.floor(x + r), Math.floor(y + r));
  };
  const near = (t, r) => Math.hypot(t.x - G.x, t.y - G.y) < r;

  const update = (dt) => {
    G.time += dt;
    G.power -= dt * .62;
    G.flash = Math.max(0, G.flash - dt * 1.6);
    G.cheer = Math.max(0, G.cheer - dt);
    G.safe = Math.max(0, G.safe - dt);
    if (!calm.matches) G.flick = Math.random() < (G.power < 25 ? .08 : .012) ? .62 : Math.min(1, G.flick + dt * 5);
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
        toast(G.pipes === NEED ? 'Труба собрана. Ищи тоннель, он мигает на карте.' : `Кусок трубы: ${G.pipes} из ${NEED}.`, 3400);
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
    if (hare && near(hare, 1.5) && !G.said.hare) { G.said.hare = 1; toast('Патрик, капусточка! Патрик не реагирует.'); }
    if (near(G.exit, .7)) {
      if (G.pipes === NEED) return stop('win');
      if (!G.said.gate) { G.said.gate = 1; setTimeout(() => { G.said.gate = 0; }, 4000); toast(`Тоннелю не хватает труб: есть ${G.pipes} из ${NEED}.`); }
    }

    const e = G.eye;
    G.think -= dt;
    if (G.think <= 0) {
      G.think = .5;
      const d = flood(Math.floor(G.x), Math.floor(G.y));
      const at = Math.floor(e.y) * N + Math.floor(e.x);
      const ways = [1, -1, N, -N].map((q) => at + q).filter((q) => !G.map[q]);
      if (G.safe <= 0 && d[at] < 9) e.to = ways.reduce((m, q) => (d[q] < d[m] ? q : m), ways[0]);
      else if (e.to == null || e.to === at) e.to = ways[rnd(ways.length)];
    }
    if (e.to != null) {
      const tx = e.to % N + .5, ty = Math.floor(e.to / N) + .5;
      const l = Math.hypot(tx - e.x, ty - e.y);
      if (l > .05) { const k = Math.min(l, 1.35 * dt); e.x += (tx - e.x) / l * k; e.y += (ty - e.y) / l * k; }
    }
    if (G.safe <= 0 && near(e, .6)) {
      G.power -= 18;
      G.flash = 1;
      G.safe = 5;
      tune.eye();
      toast('Сосед подглядел: «Фа ватафа пепе шнейне!» Минус 18.', 3400);
      const d = flood(Math.floor(G.x), Math.floor(G.y));
      const away = [];
      d.forEach((v, i) => { if (v > 11) away.push(i); });
      const i = away[rnd(away.length)];
      e.x = i % N + .5;
      e.y = Math.floor(i / N) + .5;
      e.to = null;
    }
    if (G.power < 25 && !G.said.low) { G.said.low = 1; toast('Лампа садится. Нужна капуста.'); }
    if (G.power > 40) G.said.low = 0;
    if (G.power <= 0) { G.power = 0; stop('lose'); }
  };

  const draw = () => {
    const ca = Math.cos(G.a), sa = Math.sin(G.a);
    const plane = W / 2 / PROJ;
    const mid = Math.round(H / 2 + (calm.matches ? 0 : Math.sin(G.bob) * 2.2));
    const glow = (.55 + .45 * Math.min(1, G.power / 45)) * G.flick;
    const red = G.flash;
    const lit = (c, l) => {
      let r = (c & 255) * l, q = (c >> 8 & 255) * l, b = (c >> 16 & 255) * l;
      if (red) { r = r + (200 - r) * red * .5; q *= 1 - red * .5; b *= 1 - red * .5; }
      return rgb(r > 255 ? 255 : r, q > 255 ? 255 : q, b > 255 ? 255 : b);
    };
    const level = (l, x, y) => Math.max(.05, Math.round((l + BAYER[(y & 3) * 4 + (x & 3)]) * 12) / 12);

    for (let y = 0; y < H; y++) {
      const up = y < mid;
      const row = up ? mid - y - .5 : y - mid + .5;
      const dist = PROJ * .5 / Math.max(.5, row);
      if (dist > 16) { px.fill(rgb(30 * glow, 24 * glow, 8), y * W, y * W + W); continue; }
      const base = Math.max(0, 1.12 - dist * .105) * glow;
      let wx = G.x + dist * (ca + sa * plane), wy = G.y + dist * (sa - ca * plane);
      const sx = -dist * sa * plane * 2 / W, sy = dist * ca * plane * 2 / W;
      for (let x = 0; x < W; x++, wx += sx, wy += sy) {
        const mx = Math.floor(wx), my = Math.floor(wy);
        const fx = wx - mx, fy = wy - my;
        const lamp = lampAt(mx, my);
        if (up && lamp && fx > .2 && fx < .8 && fy > .32 && fy < .68) {
          const l = Math.min(1, glow * 1.15);
          px[y * W + x] = rgb(255 * l, 250 * l, 215 * l);
          continue;
        }
        const t = (Math.floor(fy * TEX) & 63) * 64 + (Math.floor(fx * TEX) & 63);
        px[y * W + x] = lit((up ? ceil : carpet)[t], level(base * (lamp ? 1.12 : .86), x, y));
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
      for (let i = 0; i < 48 && !w; i++) {
        if (tx < ty) { tx += ddx; mx += ix; side = 0; } else { ty += ddy; my += iy; side = 1; }
        w = cell(mx, my);
        if (i < 9 && mx >= 0 && my >= 0 && mx < N && my < N) G.seen[my * N + mx] = 1;
      }
      const dist = Math.max(.05, side ? ty - ddy : tx - ddx);
      zbuf[x] = dist;
      const h = PROJ / dist;
      const y0 = Math.max(0, Math.ceil(mid - h / 2)), y1 = Math.min(H, Math.ceil(mid + h / 2));
      let u = side ? G.x + dist * rx : G.y + dist * ry;
      u -= Math.floor(u);
      if ((!side && rx < 0) || (side && ry > 0)) u = 1 - u;
      const tu = Math.min(63, Math.floor(u * 64));
      const base = Math.max(.04, 1.16 - dist * .105) * glow * (side ? .8 : 1);
      const tex = walls[w || 1];
      for (let y = y0; y < y1; y++) {
        const v = Math.min(63, Math.max(0, Math.floor((y - (mid - h / 2)) / h * 64)));
        px[y * W + x] = lit(tex[v * 64 + tu], level(base * (1.1 - v / 210), x, y));
      }
    }

    const look = { pipe: [.42, 0], cab: [.4, 0], eye: [.62, .2], hare: [.68, 0], gate: [.86, 0] };
    G.things.map((t) => {
      const dx = t.x - G.x, dy = t.y - G.y;
      return { t, z: dx * ca + dy * sa, s: -dx * sa + dy * ca };
    }).filter((q) => q.z > .18).sort((a, b) => b.z - a.z).forEach(({ t, z, s }) => {
      const im = sprites[t.type];
      if (!im) return;
      const [tall, lift] = look[t.type];
      const h = PROJ / z * tall, w = h * im.w / im.h;
      const cx = W / 2 + s / z * PROJ;
      const hover = t.type === 'eye' && !calm.matches ? Math.sin(G.time * 3) * .04 : 0;
      const foot = mid + PROJ / z * (.5 - lift + hover);
      const x0 = Math.max(0, Math.ceil(cx - w / 2)), x1 = Math.min(W, Math.ceil(cx + w / 2));
      const y0 = Math.max(0, Math.ceil(foot - h)), y1 = Math.min(H, Math.ceil(foot));
      const base = Math.max(.12, 1.2 - z * .1) * glow * (t.type === 'gate' && G.pipes < NEED ? .7 : 1);
      for (let x = x0; x < x1; x++) {
        if (zbuf[x] < z) continue;
        const u = Math.min(im.w - 1, Math.floor((x - (cx - w / 2)) / w * im.w));
        for (let y = y0; y < y1; y++) {
          const c = im.d[Math.min(im.h - 1, Math.floor((y - (foot - h)) / h * im.h)) * im.w + u];
          if (c >>> 24 > 128) px[y * W + x] = lit(c, level(base, x, y));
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
    g.drawImage(pics.hud, 0, H);
    digits(Math.ceil(G.power) + '%', 37, H + 19);
    digits(G.pipes + '/' + NEED, 103, H + 19);
    digits(String(G.rooms.size), 217, H + 19);
    const mood = G.mode === 'win' || G.cheer > 0 ? 3 : G.flash > 0 || G.power < 25 ? 2 : G.power < 60 || Math.hypot(G.eye.x - G.x, G.eye.y - G.y) < 4 ? 1 : 0;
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
    loud = !loud;
    $('sound').textContent = loud ? 'Звук: вкл' : 'Звук: выкл';
    $('sound').setAttribute('aria-pressed', loud);
    if (!loud) ac?.suspend?.();
    else if (G.mode === 'play') { wake(); humTo(.05); }
  };
  $('sound').addEventListener('click', mute);
  addEventListener('keydown', (e) => {
    if (G.mode === 'pause' && e.code === 'Escape') { e.preventDefault(); return resume(); }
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
  let drag = null;
  cv.addEventListener('pointerdown', (e) => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch {} });
  cv.addEventListener('pointermove', (e) => {
    if (drag == null || G.mode !== 'play') return;
    G.a += (e.clientX - drag) / cv.clientWidth * (e.pointerType === 'touch' ? -3 : 3);
    drag = e.clientX;
  });
  ['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { drag = null; }));

  const load = (n) => new Promise((ok) => {
    const i = new Image();
    i.onload = ok;
    i.onerror = ok;
    i.src = `img/g-${n}.png`;
    pics[n] = i;
  });
  $('start').disabled = true;
  const arm = () => {
    if (G.ready || G.loading || !$('backrooms').classList.contains('on')) return;
    G.loading = true;
    Promise.all(['hud', 'num', 'face', 'eye', 'pipe', 'hare', 'cab', 'gate'].map(load)).then(() => {
      ['eye', 'pipe', 'hare', 'cab', 'gate'].forEach((n) => {
        const i = pics[n];
        if (i.width) sprites[n] = { w: i.width, h: i.height, d: canvasTex(i.width, i.height, (x) => x.drawImage(i, 0, 0)) };
      });
      G.ready = true;
      $('start').disabled = false;
    });
  };
  addEventListener('hashchange', arm);
  arm();
  showBest();
})();
