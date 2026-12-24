(() => {
  const $ = (id) => document.getElementById(id);
  const cv = $('maze');
  const g = cv.getContext('2d', { alpha: false });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const H = 180, HUD = 46, TEX = 64, PROJ = 222;
  let W = 320, N = 19;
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
      const r = Math.hypot((x - W / 2) / (W * .5), (y - H * .54) / 108);
      cone[y * W + x] = Math.max(.07, Math.min(1, 1.38 - r * 1.45));
    }
  };
  size(320);
  const rgb = (r, g2, b) => (255 << 24) | (b << 16) | (g2 << 8) | r;
  const rnd = (n) => Math.floor(Math.random() * n);
  const any = (a) => a[rnd(a.length)];
  const pics = {};
  const sprites = {};
  const G = { mode: 'off', level: 1 };
  window.bentaGame = G;

  const GLOW = ['#ff0010', '#00ff40', '#40ffff'].map((c) => rgb(parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5), 16)) >>> 0);
  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    draw(x);
    const d = new Uint32Array(x.getImageData(0, 0, w, h).data.buffer.slice(0));
    for (let i = 0; i < d.length; i++) if (GLOW.includes(d[i])) d[i] = (d[i] & 0xffffff) | (254 << 24);
    return d;
  };
  const grain = (x, n) => {
    const d = x.getImageData(0, 0, 64, 64);
    for (let i = 0; i < d.data.length; i += 4) {
      const r = (Math.random() - .5) * n;
      d.data[i] += r;
      d.data[i + 1] += r;
      d.data[i + 2] += r * .7;
    }
    x.putImageData(d, 0, 0);
  };
  const box = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const bases = {
    yellow: (x) => {
      box(x, '#d8bc42', 0, 0, 64, 64);
      for (let i = 0; i < 64; i += 16) {
        box(x, '#c4a52e', i, 0, 7, 64);
        box(x, '#e8d268', i + 8, 0, 1, 64);
        for (let j = 0; j < 64; j += 8) {
          box(x, '#b08f22', i + 11, j + (i % 32 ? 4 : 0), 3, 2);
          box(x, '#b08f22', i + 12, j + (i % 32 ? 2 : -2), 1, 6);
        }
      }
      grain(x, 14);
      box(x, '#7a5f18', 0, 57, 64, 7);
      box(x, '#a98a34', 0, 57, 64, 1);
    },
    stone: (x) => {
      box(x, '#8b938c', 0, 0, 64, 64);
      for (let j = 0; j < 4; j++) for (let i = -1; i < 3; i++) {
        const a = i * 32 + (j % 2 ? 16 : 0);
        box(x, ['#8f9890', '#7f8880', '#959c94'][(i + j + 3) % 3], a + 1, j * 16 + 1, 30, 14);
        box(x, '#5a625c', a, j * 16, 32, 1);
        box(x, '#5a625c', a, j * 16, 1, 16);
      }
      grain(x, 34);
      box(x, '#6d4a34', 0, 9, 64, 5);
      box(x, '#9a7050', 0, 10, 64, 1);
      box(x, '#4a3020', 30, 7, 5, 9);
    },
    rack: (x) => {
      box(x, '#3c3f49', 0, 0, 64, 64);
      for (let j = 0; j < 7; j++) {
        box(x, '#1c1e26', 3, 3 + j * 8, 58, 7);
        for (let i = 0; i < 12; i++) box(x, '#4b4f5c', 24 + i * 3, 5 + j * 8, 1, 3);
      }
      grain(x, 16);
      for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) if (Math.random() < .6) box(x, Math.random() < .75 ? '#ff0010' : '#00ff40', 6 + i * 4, 6 + j * 8, 2, 1);
      box(x, '#0c0d12', 0, 59, 64, 5);
    },
  };
  const signTex = (base, a, b, bg, fg) => canvasTex(64, 64, (x) => {
    base(x);
    box(x, '#1a1408', 6, 15, 54, 28);
    box(x, bg, 5, 14, 53, 27);
    x.fillStyle = fg;
    x.textAlign = 'center';
    x.font = 'bold 11px Arial, "Liberation Sans", sans-serif';
    x.fillText(a, 31, 26, 50);
    x.fillText(b, 31, 37, 50);
  });
  const DOOR = 20, LOCKER = 21, OFF = 22, ON = 23, PANEL = 24, PANELON = 25, LIFT = 26, LIFTON = 27, VALVE = 28, VALVEON = 29, CODE = 30, CODEON = 31;
  const label = (x, t, c, y, f = 8) => { x.fillStyle = c; x.textAlign = 'center'; x.font = `bold ${f}px Arial, "Liberation Sans", sans-serif`; x.fillText(t, 32, y, 58); };
  const makeSkin = (kind, signs) => {
    const base = bases[kind];
    const tex = (draw) => canvasTex(64, 64, (x) => { base(x); draw(x); });
    const w = [];
    w[1] = tex(() => {});
    w[2] = tex((x) => {
      x.fillStyle = kind === 'yellow' ? 'rgba(80,50,0,.34)' : 'rgba(20,30,20,.45)';
      [[18, 20, 15], [30, 34, 11], [22, 44, 8]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
    });
    w[3] = tex((x) => { box(x, '#3a3a34', 16, 8, 32, 18); for (let i = 0; i < 5; i++) box(x, '#8c8a78', 18, 10 + i * 3, 28, 2); });
    signs.forEach((s, i) => { w[4 + i] = signTex(base, ...s); });
    while (w.length < 10) w.push(w[1]);
    w[DOOR] = tex((x) => {
      box(x, '#2a1c0c', 4, 2, 56, 62);
      box(x, '#6b4a26', 7, 5, 50, 59);
      box(x, '#4e3418', 13, 10, 38, 20);
      box(x, '#4e3418', 13, 36, 38, 22);
      box(x, '#d8b040', 49, 33, 4, 4);
      grain(x, 22);
    });
    w[LOCKER] = tex((x) => {
      box(x, '#1c2430', 8, 2, 48, 62);
      box(x, '#4f6d84', 10, 4, 21, 58);
      box(x, '#4f6d84', 33, 4, 21, 58);
      for (let i = 0; i < 5; i++) { box(x, '#1c2430', 14, 10 + i * 4, 13, 2); box(x, '#1c2430', 37, 10 + i * 4, 13, 2); }
      box(x, '#c8d0d8', 28, 34, 2, 7);
      box(x, '#c8d0d8', 34, 34, 2, 7);
      grain(x, 16);
    });
    const plate = (x, t) => { box(x, '#20242a', 14, 10, 36, 42); box(x, '#8a9098', 16, 12, 32, 38); label(x, t, '#101418', 20, 7); };
    w[OFF] = tex((x) => { plate(x, 'СЕТЬ'); box(x, '#30343a', 28, 24, 8, 20); box(x, '#d02020', 26, 36, 12, 8); box(x, '#ff0010', 20, 24, 3, 3); });
    w[ON] = tex((x) => { plate(x, 'СЕТЬ'); box(x, '#30343a', 28, 24, 8, 20); box(x, '#30a040', 26, 23, 12, 8); box(x, '#00ff40', 20, 24, 3, 3); });
    const board = (x, on) => {
      box(x, '#14181c', 6, 6, 52, 50);
      box(x, '#59616a', 8, 8, 48, 46);
      label(x, 'ЩИТОК', '#ffe000', 17);
      for (let i = 0; i < 3; i++) { box(x, '#14181c', 13 + i * 14, 22, 10, 22); box(x, on ? '#40ffff' : '#2c3238', 16 + i * 14, 26, 4, 14); }
      box(x, on ? '#00ff40' : '#ff0010', 30, 48, 4, 3);
    };
    w[PANEL] = tex((x) => board(x, false));
    w[PANELON] = tex((x) => board(x, true));
    const lift = (x, on) => {
      box(x, '#1a1c20', 2, 0, 60, 64);
      box(x, '#a8aeb6', 6, 12, 25, 52);
      box(x, '#a8aeb6', 33, 12, 25, 52);
      box(x, '#7c828a', 8, 14, 3, 50);
      box(x, '#7c828a', 53, 14, 3, 50);
      grain(x, 10);
      if (on) box(x, '#40ffff', 30, 12, 4, 52);
      label(x, 'ЛИФТ', on ? '#00ff40' : '#ff0010', 9, 9);
    };
    w[LIFT] = tex((x) => lift(x, false));
    w[LIFTON] = tex((x) => lift(x, true));
    const wheel = (x, on) => {
      box(x, '#4a3a30', 27, 0, 10, 64);
      x.strokeStyle = on ? '#2f9a48' : '#c02020';
      x.lineWidth = 5;
      x.beginPath();
      x.arc(32, 32, 16, 0, 7);
      x.moveTo(16, on ? 32 : 26);
      x.lineTo(48, on ? 32 : 38);
      x.moveTo(32, 16);
      x.lineTo(32, 48);
      x.stroke();
      box(x, on ? '#00ff40' : '#ff0010', 30, 30, 4, 4);
    };
    w[VALVE] = tex((x) => wheel(x, false));
    w[VALVEON] = tex((x) => wheel(x, true));
    const term = (x, on) => {
      box(x, '#0c0e12', 10, 8, 44, 46);
      box(x, on ? '#0a3018' : '#300a0a', 14, 12, 36, 14);
      label(x, on ? 'ОТКРЫТО' : '? ? ? ?', on ? '#00ff40' : '#ff0010', 22, 8);
      for (let i = 0; i < 9; i++) box(x, '#8a9098', 18 + i % 3 * 10, 30 + Math.floor(i / 3) * 7, 7, 5);
    };
    w[CODE] = tex((x) => term(x, false));
    w[CODEON] = tex((x) => term(x, true));
    const floors = {
      yellow: ['#a08234', 46, '#dccf94', 20, '#a8965a'],
      stone: ['#5c625c', 40, '#6a706a', 30, '#3c423c'],
      rack: ['#565a66', 18, '#40434c', 14, '#20222a'],
    }[kind];
    const floor = canvasTex(64, 64, (x) => {
      box(x, floors[0], 0, 0, 64, 64);
      grain(x, floors[1]);
      if (kind === 'rack') { box(x, '#2c2e36', 0, 0, 64, 2); box(x, '#2c2e36', 0, 0, 2, 64); box(x, '#2c2e36', 0, 32, 64, 1); box(x, '#2c2e36', 32, 0, 1, 64); }
    });
    const ceil = canvasTex(64, 64, (x) => {
      box(x, floors[2], 0, 0, 64, 64);
      grain(x, floors[3]);
      box(x, floors[4], 0, 0, 64, 1);
      box(x, floors[4], 0, 32, 64, 1);
      box(x, floors[4], 0, 0, 1, 64);
      box(x, floors[4], 32, 0, 1, 64);
    });
    return { w, floor, ceil };
  };
  const LEVELS = [
    {
      name: 'ЖЁЛТЫЕ КОМНАТЫ', hint: 'Сосед видит свет и слышит бег.', n: 19, kind: 'yellow', tint: [.9, .87, 1], open: .4,
      signs: [['СИКС', 'СЕВЕН', '#f4f0e0', '#d0001c'], ['СВЯЗИ', 'НЕТ, ВАСЬ', '#0a2a8c', '#ffffff'], ['НЕ', 'СЮДА', '#ffe000', '#000000'], ['ВЕРНИТЕ', '1996', '#000000', '#40ff40'], ['ОН', 'СЗАДИ', '#1a0000', '#e01818'], ['НЕ', 'ДЫШИ', '#e8e0c8', '#700000']],
      crabs: 2, mimics: 2, food: 4, bats: 4, lockers: 5, doors: 6, wake: 24, chase: 2.3, tough: 3, eerie: 18,
      tasks: [['bar', 1, 'Найти, чем отбиваться'], ['switch', 3, 'Включить рубильники'], ['lift', 1, 'Уехать на лифте']],
    },
    {
      name: 'ПОДВАЛ', hint: 'Не каждая капуста еда.', n: 21, kind: 'stone', tint: [.74, .84, .9], open: .34,
      signs: [['НЕ', 'СЮДА', '#ffe000', '#000000'], ['ПАТРИК', 'БЫЛ ТУТ', '#1a0000', '#e01818'], ['ОН', 'СЗАДИ', '#1a0000', '#e01818'], ['ВАСЬ,', 'НАЗАД', '#0a2a8c', '#ffffff'], ['ТИШЕ', 'ТИШЕ', '#e8e0c8', '#700000'], ['ВЫХОДА', 'НЕТ', '#e8e0c8', '#101010']],
      crabs: 4, mimics: 4, food: 3, bats: 4, lockers: 5, doors: 7, wake: 14, chase: 2.45, tough: 4, eerie: 16, clips: 3,
      tasks: [['gun', 1, 'Подобрать степлер'], ['fuse', 3, 'Найти предохранители'], ['panel', 1, 'Запустить щиток'], ['valve', 2, 'Закрутить вентили'], ['lift', 1, 'Уехать на лифте']],
    },
    {
      name: 'СЕРВЕРНАЯ', hint: 'Патрик боится света. Не отворачивайся.', n: 23, kind: 'rack', tint: [1, .66, .66], open: .36,
      signs: [['СОСЕД', 'ОНЛАЙН', '#101418', '#ff0010'], ['ФА ВАТАФА', 'ПЕПЕ ШНЕЙНЕ', '#101418', '#00ff40'], ['НЕ', 'МОРГАЙ', '#e8e0c8', '#700000'], ['СВЕТ', 'НЕ ГАСИ', '#ffe000', '#000000'], ['ОН', 'СЗАДИ', '#1a0000', '#e01818'], ['СИКС', 'СЕВЕН', '#f4f0e0', '#d0001c']],
      crabs: 4, mimics: 3, food: 4, bats: 6, lockers: 5, doors: 7, wake: 9, chase: 2.55, tough: 5, eerie: 18, clips: 4, pat: true,
      tasks: [['note', 4, 'Собрать цифры кода'], ['code', 1, 'Ввести код'], ['gate', 1, 'Бежать в тоннель']],
    },
  ];
  const L = () => LEVELS[G.level - 1];
  const skins = {};
  let skin;

  const cell = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 1 : G.map[y * N + x]);
  const at = (t) => Math.floor(t.y) * N + Math.floor(t.x);
  const mid = (i) => [i % N + .5, Math.floor(i / N) + .5];
  const SIDES = () => [1, -1, N, -N];
  const lampAt = (x, y) => (x + y * 2) % 3 === 0;
  const live = (x, y) => (x * 7 + y * 13 + G.salt) % 5 === 0 || G.lit?.[y * N + x];
  const flood = (from, doors = true) => {
    const d = new Int16Array(N * N).fill(-1);
    const q = [from];
    d[from] = 0;
    for (let i = 0; i < q.length; i++) for (const s of SIDES()) {
      const k = q[i] + s;
      if (d[k] < 0 && (!G.map[k] || (doors && G.map[k] === DOOR))) { d[k] = d[q[i]] + 1; q.push(k); }
    }
    return d;
  };
  const lamps = () => {
    G.amb = new Float32Array(N * N);
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      const i = y * N + x;
      if (G.map[i] || !lampAt(x, y) || !live(x, y)) continue;
      G.amb[i] = Math.max(G.amb[i], .3);
      SIDES().forEach((s) => { if (!G.map[i + s]) G.amb[i + s] = Math.max(G.amb[i + s], .13); });
    }
  };
  const build = () => {
    const v = L();
    N = v.n;
    G.map = new Uint8Array(N * N).fill(1);
    G.lit = null;
    const st = [[1, 1]];
    G.map[N + 1] = 0;
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const go = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => x + a > 0 && y + b > 0 && x + a < N - 1 && y + b < N - 1 && G.map[(y + b) * N + x + a]);
      if (!go.length) { st.pop(); continue; }
      const [a, b] = any(go);
      G.map[(y + b / 2) * N + x + a / 2] = 0;
      G.map[(y + b) * N + x + a] = 0;
      st.push([x + a, y + b]);
    }
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) if ((x + y) % 2 && G.map[y * N + x] && Math.random() < v.open) G.map[y * N + x] = 0;
    for (let i = 0; i < N * N; i++) if (G.map[i]) { const r = Math.random(); G.map[i] = r < .76 ? 1 : r < .84 ? 2 : r < .9 ? 3 : 4 + rnd(6); }
    G.salt = rnd(5);
    const start = N + 1;
    let d = flood(start);
    const free = [];
    d.forEach((q, i) => { if (q >= 0) free.push(i); });
    const taken = [start, start + 1, start + N];
    const gap = (a, b) => Math.abs(a % N - b % N) + Math.abs(Math.floor(a / N) - Math.floor(b / N));
    const pick = (list, min, space) => {
      for (let s = space; s >= 1; s--) for (let t = 0; t < 120; t++) {
        const i = any(list);
        if (d[i] >= min && taken.every((k) => gap(k, i) >= s)) { taken.push(i); return i; }
      }
      const i = list.find((k) => !taken.includes(k) && d[k] > 2);
      taken.push(i);
      return i;
    };
    const faces = () => {
      const out = [];
      for (let i = N; i < N * N - N; i++) {
        if (!G.map[i] || G.map[i] >= DOOR || i % N === 0 || i % N === N - 1) continue;
        const f = SIDES().map((s) => i + s).filter((k) => !G.map[k] && d[k] > 0);
        if (f.length === 1) out.push([i, f[0]]);
      }
      for (let i = 0; i < N; i++) for (const [w, f] of [[i, i + N], [N * N - 1 - i, N * N - 1 - i - N], [i * N, i * N + 1], [i * N + N - 1, i * N + N - 2]]) if (!G.map[f] && d[f] > 0 && G.map[w] < DOOR) out.push([w, f]);
      return out;
    };
    G.spots = [];
    const mount = (tile, min, space) => {
      const all = faces();
      const f = pick(all.map((q) => q[1]), min, space);
      const w = any(all.filter((q) => q[1] === f))[0];
      G.map[w] = tile;
      G.spots.push({ w, f, tile });
      return { w, f };
    };
    const far = Math.max(...free.map((i) => d[i]));
    const need = (k) => v.tasks.find((t) => t[0] === k)?.[1] || 0;
    if (need('lift')) mount(LIFT, far * .6, 6);
    if (need('panel')) mount(PANEL, 8, 6);
    if (need('code')) mount(CODE, 8, 6);
    for (let i = 0; i < need('switch'); i++) mount(OFF, 7, 7);
    for (let i = 0; i < need('valve'); i++) mount(VALVE, 8, 7);
    G.things = [];
    const put = (type, min, space, more) => { const i = pick(free, min, space); const [x, y] = mid(i); const t = { type, x, y, ...more }; G.things.push(t); return t; };
    if (need('gate')) { let i = free.reduce((m, k) => (d[k] > d[m] ? k : m), free[0]); taken.push(i); const [x, y] = mid(i); G.gate = { type: 'gate', x, y, shut: true }; G.things.push(G.gate); } else G.gate = null;
    if (need('bar')) put('bar', 2, 2);
    if (need('gun')) put('gun', 3, 2);
    if (G.level > 1 && !G.guns.includes(0)) G.guns.unshift(0);
    if (G.level > 2 && !G.guns.includes(1)) { G.guns.push(1); G.ammo = Math.max(G.ammo, 10); }
    for (let i = 0; i < need('fuse'); i++) put('fuse', 7, 6);
    G.code = Array.from({ length: 4 }, () => rnd(10));
    for (let i = 0; i < need('note'); i++) put('note', 7, 6, { n: i });
    for (let i = 0; i < v.food; i++) put('cab', 4, 3);
    for (let i = 0; i < v.bats; i++) put('bat', 4, 3);
    for (let i = 0; i < (v.clips || 0); i++) put('clip', 4, 3);
    for (let i = 0; i < v.lockers; i++) mount(LOCKER, 3, 4);
    for (let i = 0, t = 0; i < v.doors && t < 400; t++) {
      const k = any(free);
      const x = k % N, y = Math.floor(k / N);
      if (d[k] < 3 || (x + y) % 2 === 0 || taken.includes(k) || G.map[k]) continue;
      const h = G.map[k - 1] && G.map[k + 1] && !G.map[k - N] && !G.map[k + N], w = G.map[k - N] && G.map[k + N] && !G.map[k - 1] && !G.map[k + 1];
      if (!h && !w) continue;
      G.map[k] = DOOR;
      i++;
    }
    d = flood(start);
    const beast = (type, min, more) => put(type, min, 3, { to: null, t: 0, hurt: 0, step: 0, cool: 0, ...more });
    G.foe = beast('foe', 12, { act: 'wait', lost: 0, hits: 0 });
    for (let i = 0; i < v.crabs; i++) beast('crab', 8, { act: 'roam', hp: 2 });
    for (let i = 0; i < v.mimics; i++) beast('crab', 6, { act: 'sleep', hp: 2 });
    G.pat = v.pat ? beast('pat', 12, {}) : null;
    G.ghost = null;
    lamps();
  };

  const toast = (t, ms = 2600) => {
    $('toast').textContent = t;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { $('toast').textContent = ''; }, ms);
  };
  const { tone, noise, scream, hush, wake, humTo, darkTo, loud } = window.bentaSound;
  const side = (t) => Math.sin(Math.atan2(t.y - G.y, t.x - G.x) - G.a);
  const tune = {
    step: (v = 1) => { tone(62 + rnd(16), 0, .08, 'triangle', .16 * v); noise(0, .07, .05 * v, 420, 200); },
    good: () => [392, 370, 262].forEach((f, i) => tone(f, i * .12, .3, 'triangle', .16)),
    item: () => [330, 294].forEach((f, i) => tone(f, i * .07, .1, 'square', .07)),
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .12, .22)),
    foot: (v, pan) => { tone(62 + rnd(8), 0, .3, 'sine', v * 1.5, pan, 27); tone(118, 0, .07, 'triangle', v * .7, pan, 45); noise(.01, .16, v * .8, 240, 90, pan); },
    heart: (v) => { tone(52, 0, .14, 'sine', v, 0, 36); tone(47, .17, .16, 'sine', v * .8, 0, 32); },
    breath: (pan) => { noise(0, .8, .16, 500, 1300, pan, .3); noise(.95, 1.1, .2, 1100, 320, pan, .3); },
    whisper: (pan) => { for (let i = 0; i < 6; i++) noise(i * .13 + Math.random() * .05, .11, .12, 1800 + rnd(2600), 1200 + rnd(1800), pan, .03, 4); },
    creak: (pan) => tone(190 + rnd(80), 0, .9, 'sawtooth', .035, pan, 96),
    hunt: () => { [98, 104, 147, 155].forEach((f) => tone(f, 0, 1.7, 'sawtooth', .13, 0, f * .7)); noise(0, 1.2, .2, 300, 2400, 0, .8); },
    sting: () => { [880, 932, 1244].forEach((f) => tone(f, 0, .5, 'sawtooth', .13, 0, f * .9)); noise(0, .4, .25, 3200, 900); },
    out: () => { tone(120, 0, .25, 'square', .09, 0, 38); noise(0, .06, .3, 1800); },
    click: () => { noise(0, .03, .3, 3400, 2000); tone(1400, 0, .02, 'square', .05); },
    swing: () => noise(0, .18, .2, 500, 1500, 0, .05),
    thud: (pan = 0) => { tone(140, 0, .16, 'square', .3, pan, 50); noise(0, .12, .5, 900, 200, pan); },
    staple: () => { noise(0, .05, .6, 2600, 900); tone(420, 0, .05, 'square', .2, 0, 120); },
    empty: () => tone(900, 0, .03, 'square', .06),
    hiss: (pan, v = 1) => noise(0, .5, .3 * v, 5200, 2600, pan, .02, 1.4),
    legs: (v, pan) => { for (let i = 0; i < 3; i++) noise(i * .05, .025, v, 2600 + rnd(900), 1900, pan); },
    bite: () => { noise(0, .1, .6, 1300, 300); tone(210, 0, .14, 'sawtooth', .2, 0, 70); },
    door: (pan = 0, bang) => { if (bang) { tone(70, 0, .4, 'sine', .6, pan, 28); noise(0, .2, .6, 500, 120, pan); } else tone(150, 0, .7, 'sawtooth', .06, pan, 230); },
    lever: () => { tone(90, 0, .2, 'square', .25, 0, 45); noise(0, .08, .4, 1500, 500); tone(100, .1, 1.2, 'sawtooth', .05, 0, 140); },
    turn: () => tone(230 + rnd(60), 0, .25, 'sawtooth', .06, 0, 170),
    scrape: (pan, v) => noise(0, .35, .3 * v, 700, 420, pan, .06, 3),
    pant: () => noise(0, .5, .07, 900, 1500, 0, .2),
    beep: (ok) => (ok ? [880, 1175] : [220, 196]).forEach((f, i) => tone(f, i * .1, .12, 'square', .1)),
  };

  const keys = {};
  const mark = (v) => ({ KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyA: 'sl', KeyD: 'sr', ShiftLeft: 'run', ShiftRight: 'run', KeyE: 'use', Enter: 'use', Space: 'hit' }[v]);
  const letGo = () => Object.keys(keys).forEach((k) => { keys[k] = 0; });
  const memo = (k, v) => { try { if (v == null) return +localStorage.getItem(k) || 0; localStorage.setItem(k, v); } catch {} return 0; };
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const showBest = () => { $('best').textContent = memo('benta-horror') ? `Лучший побег на этом устройстве: ${clock(memo('benta-horror'))}.` : ''; };

  const done = (k) => {
    if (k === 'bar') return G.guns.includes(0) ? 1 : 0;
    if (k === 'gun') return G.guns.includes(1) ? 1 : 0;
    return G.did[k] || 0;
  };
  const ready = (k) => L().tasks.filter((t) => t[0] !== k && t[0] !== 'lift' && t[0] !== 'gate').every((t) => done(t[0]) >= t[1]);
  const tasks = () => {
    const now = L().tasks.map(([k, n, t]) => {
      const c = Math.min(n, done(k));
      let more = n > 1 ? ` ${c} из ${n}` : '';
      if (k === 'note') more = ': ' + G.code.map((q, i) => (G.notes[i] ? q : '_')).join(' ');
      return `<li${c >= n ? ' class="ok"' : ''}>${t}${more}</li>`;
    }).join('');
    if (now !== G.tasksWas) { G.tasksWas = now; $('task').innerHTML = now; open(); }
  };
  const open = () => {
    if (!L().tasks.some((t) => t[0] === 'lift') || !ready('lift') || G.did.open) return;
    G.did.open = 1;
    const s = G.spots.find((q) => q.tile === LIFT);
    G.map[s.w] = LIFTON;
    s.known = true;
    toast('Лифт приехал. Он мигает на карте.', 3600);
    G.did.rage = 1;
  };

  const enter = (level, fresh) => {
    G.level = level;
    if (fresh) Object.assign(G, { hp: 100, guns: level > 1 ? [0] : [], ammo: 0, clockAll: 0, whole: level === 1 });
    if (level > 1 && fresh) { G.power = 100; }
    if (fresh || G.power == null) G.power = 100;
    G.saved = { guns: [...G.guns], ammo: G.ammo };
    build();
    skin = skins[L().kind] ||= makeSkin(L().kind, L().signs);
    Object.assign(G, {
      x: 1.5, y: 1.5, a: cell(2, 1) ? Math.PI / 2 : 0, time: 0, bob: 0, flash: 0, cheer: 0, flick: 1, nextFlick: 2, light: 1, want: 1, lamp: true,
      safe: 6, seen: new Uint8Array(N * N), rooms: new Set(), said: {}, did: {}, notes: [], boo: null, show: null, dying: 0, next: 12 + Math.random() * 14,
      heart: 1, eerie: 5, had: [], log: G.log && !fresh ? G.log : [], shake: 0, pitch: 0, wind: 1, hide: null, hold: 0, swing: 0, reload: 0, hint: '', tasksWas: '',
      gun: G.guns.length ? G.guns[G.guns.length - 1] : -1, card: 2.6, bits: [], pad: false, dist: null, near: null, dm: 0, beat: 0,
    });
    G.log.push('level' + level);
    memo('benta-horror-level', level);
    letGo();
    $('pads').hidden = true;
    $('hint').textContent = '';
    $('card').innerHTML = `<b>УРОВЕНЬ ${level}</b><span>${L().name}</span><i>${L().hint}</i>`;
    $('card').hidden = false;
    tasks();
    if (!sprites.foe) return;
    draw();
  };
  const begin = (level = 1) => {
    wake();
    G.mode = 'play';
    $('cover').hidden = true;
    $('pause').disabled = false;
    $('pause').textContent = 'Пауза';
    enter(level, true);
    humTo(.035);
    darkTo(.06, 2);
    cv.focus({ preventScroll: true });
    grab();
    last = 0;
    if (!big()) {
      const b = $('game').getBoundingClientRect();
      if (b.bottom > innerHeight || b.top < 0) $('game').scrollIntoView({ block: b.height > innerHeight ? 'start' : 'end' });
    }
    requestAnimationFrame(tick);
  };
  const cover = (title, text, button) => {
    $('cTitle').textContent = title;
    $('cText').textContent = text;
    $('warn').hidden = true;
    $('start').textContent = button;
    $('cover').hidden = false;
    $('wide').hidden = big();
    $('fresh').hidden = G.mode === 'pause' || G.mode === 'win' || G.level === 1;
    $('toast').textContent = '';
    $('hint').textContent = '';
    humTo(0);
    darkTo(0, .1);
    hush();
  };
  const big = () => (document.fullscreenElement || document.webkitFullscreenElement) === $('game') || $('game').classList.contains('fake');
  const fit = () => {
    const on = big();
    $('game').classList.toggle('full', on);
    document.documentElement.classList.toggle('stuck', on);
    $('full').textContent = on ? 'Свернуть' : 'На весь экран';
    size(on && innerHeight <= innerWidth ? Math.max(320, Math.min(500, Math.round(innerWidth / innerHeight * (H + HUD) / 2) * 2)) : 320);
    $('game').style.setProperty('--w', W);
    if (G.map) draw();
  };
  const widen = async (on = !big()) => {
    const b = $('game');
    if (!on) { b.classList.remove('fake'); if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); return fit(); }
    const ask = b.requestFullscreen || b.webkitRequestFullscreen;
    try { await ask.call(b, { navigationUI: 'hide' }); } catch { b.classList.add('fake'); }
    if (!document.fullscreenElement && !document.webkitFullscreenElement) b.classList.add('fake');
    try { await screen.orientation?.lock?.('landscape'); } catch {}
    fit();
  };
  let mouse = false;
  document.addEventListener('pointerdown', (e) => { mouse = e.pointerType === 'mouse'; $('game').classList.toggle('mouse', mouse); }, true);
  const locked = () => document.pointerLockElement === cv;
  const grab = () => {
    if (!mouse || locked() || G.mode !== 'play' || G.pad) return;
    try { const p = cv.requestPointerLock(); p?.catch?.(() => {}); } catch {}
  };
  const free = () => { if (locked()) document.exitPointerLock(); };
  const stop = (mode, why) => {
    if (G.mode !== 'play') return;
    G.mode = mode;
    G.halt = performance.now();
    G.pad = false;
    $('pads').hidden = true;
    free();
    letGo();
    $('pause').disabled = mode !== 'pause';
    if (mode === 'pause') {
      cover('ПАУЗА', 'Он тоже ждёт.', 'Дальше');
      $('pause').textContent = 'Дальше';
      return;
    }
    $('card').hidden = true;
    if (mode === 'win') {
      const t = G.clockAll;
      const rec = G.whole && (!memo('benta-horror') || t < memo('benta-horror'));
      if (rec) memo('benta-horror', t.toFixed(1));
      memo('benta-horror-level', 1);
      G.level = 1;
      showBest();
      cover('ВЫЛЕЗ!', `Три уровня позади, Вась. ${G.whole ? `Время ${clock(t)}.` : 'Теперь попробуй с первого.'}${rec ? ' Это рекорд.' : ''}`, 'Ещё раз');
      tune.win();
    } else {
      const text = { foe: 'Сосед больше не подглядывает. Он рядом.', crab: 'Капуста была голодная.', pat: 'Патрик, капусточка? Нет. Вася.' }[why] || 'Темнота победила.';
      cover(why === 'foe' ? 'НАШЁЛ' : why === 'crab' ? 'СЪЕЛИ' : why === 'pat' ? 'ПАТРИК' : 'ТЕМНО', `${text} Уровень ${G.level} из 3.`, G.level > 1 ? `С уровня ${G.level}` : 'Ещё раз');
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

  const blocked = (x, y, r = .22) => cell(Math.floor(x - r), Math.floor(y - r)) || cell(Math.floor(x + r), Math.floor(y - r)) || cell(Math.floor(x - r), Math.floor(y + r)) || cell(Math.floor(x + r), Math.floor(y + r));
  const far = (t) => Math.hypot(t.x - G.x, t.y - G.y);
  const near = (t, r) => far(t) < r;
  const clear = (ax, ay, bx, by) => {
    const l = Math.hypot(bx - ax, by - ay), n = Math.ceil(l * 6);
    for (let i = 1; i < n; i++) if (cell(Math.floor(ax + (bx - ax) * i / n), Math.floor(ay + (by - ay) * i / n))) return false;
    return true;
  };
  const place = (t) => {
    const dx = t.x - G.x, dy = t.y - G.y;
    return [dx * Math.cos(G.a) + dy * Math.sin(G.a), -dx * Math.sin(G.a) + dy * Math.cos(G.a)];
  };
  const inView = (t, wide = .6) => { const [z, q] = place(t); return z > .2 && Math.abs(q / z) < wide && clear(G.x, G.y, t.x, t.y); };
  const ahead = (a, max) => {
    let l = 0;
    while (l < max && !cell(Math.floor(G.x + Math.cos(a) * (l + .35)), Math.floor(G.y + Math.sin(a) * (l + .35)))) l += .1;
    return l;
  };
  const spot = (a, l) => ({ type: 'foe', x: G.x + Math.cos(a) * l, y: G.y + Math.sin(a) * l });
  const banish = (e, min = 11) => {
    const d = flood(at(G));
    const list = [];
    d.forEach((v, i) => { if (v > min && !G.map[i]) list.push(i); });
    if (!list.length) d.forEach((v, i) => { if (v > 5 && !G.map[i]) list.push(i); });
    [e.x, e.y] = mid(any(list));
    Object.assign(e, { to: null, t: 0, lost: 0, hits: 0, stun: 0 });
    if (e === G.foe) e.act = 'roam';
  };
  const buzz = (v) => { if (loud() && !calm.matches) try { navigator.vibrate?.(v); } catch {} };
  const stomp = (v) => { G.shake = Math.min(1, Math.max(G.shake, v)); if (v > .16) buzz(Math.round(20 + v * 70)); };
  const beam = () => G.lamp && G.power > 0 && !G.hide;

  const boo = (n, then) => {
    G.boo = { n, t: 0, then };
    G.show = null;
    G.ghost = null;
    G.log.push('boo' + n);
    $('toast').textContent = '';
    hush();
    humTo(0);
    scream([1, 1.28, .8, 1.5][n]);
    buzz([220, 40, 320]);
  };
  const after = () => {
    G.light = 0;
    G.want = 1;
    G.safe = Math.max(G.safe, 5);
    G.next = L().eerie + Math.random() * 20;
    humTo(.035);
    noise(.2, 2.4, .1, 6000, 5200, 0, .05, 6);
  };
  const harm = (n, why, face, then) => {
    G.hp = Math.max(0, G.hp - n);
    G.flash = 1;
    G.hide = null;
    if (G.pad) closePad();
    const dead = G.hp <= 0;
    if (face == null && !dead) return;
    boo(face ?? 3, () => { if (dead) return stop('lose', why); after(); then?.(); });
  };
  const hear = (x, y, r) => {
    const e = G.foe;
    if (!e || e.act === 'wait' || e.act === 'hunt' || e.stun > 0) return;
    if (Math.hypot(e.x - x, e.y - y) > r) return;
    e.act = 'seek';
    e.goal = Math.floor(y) * N + Math.floor(x);
    e.map = flood(e.goal);
    e.t = 0;
    e.to = null;
  };

  const joke = ['', 'Патрик, капусточка?', 'Связь есть, Вась.', 'Приятного аппетита.'];
  const shows = {
    quiet: (s) => {
      if (!s.a) { s.a = 1; humTo(0); darkTo(0, .15); s.end = 2 + Math.random() * 2.6; }
      if (s.t > s.end) { darkTo(.06, 1); const n = 1 + rnd(3); boo(n, () => { after(); toast(joke[n]); }); }
    },
    blink: (s) => {
      if (!s.d) s.d = Math.min(5.5, ahead(G.a, 5.5));
      const k = Math.floor(s.t / 1.15);
      if (k !== s.k) {
        s.k = k;
        if (k % 2) {
          G.ghost = spot(G.a, Math.min([0, s.d, 0, s.d * .58, 0, .95][k], ahead(G.a, 6)));
          G.want = 1;
          tone(100, 0, .12, 'square', .05);
          if (k === 5) boo(0, after);
        } else { G.want = 0; G.ghost = null; tune.out(); }
      }
    },
    back: (s) => {
      if (!s.n) { s.n = 1; s.next = 0; }
      if (s.t > s.next && s.n < 8) { tune.foot(.1 + s.n * .07, 0); stomp(s.n * .08); s.next = s.t + .58 - s.n * .03; s.n++; }
      if (s.n >= 6 && !G.ghost) {
        const l = ahead(G.a + Math.PI, 1.5);
        if (l > .5) { G.ghost = spot(G.a + Math.PI, l); tune.breath(rnd(2) ? .7 : -.7); } else { s.n = 1; if (s.t > 9) G.show = null; }
      }
      if (G.ghost) {
        if (far(G.ghost) > 3.4) { G.ghost = null; G.show = null; return; }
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
      }
      if (G.ghost && (s.t - s.t0 > 2.4 || far(G.ghost) < 1.9)) { G.want = 0; s.done = s.t; tune.out(); G.ghost = null; tune.whisper(rnd(2) ? .8 : -.8); }
      if (s.done && s.t - s.done > 1.3) { G.want = 1; G.show = null; }
    },
    knock: (s) => {
      if (!s.n) { s.n = 0; s.next = 0; s.pan = rnd(2) ? .9 : -.9; }
      if (s.t > s.next && s.n < 3) { tune.thud(s.pan); stomp(.25); s.n++; s.next = s.t + .42; if (s.n === 3) s.next = s.t + 1.6; }
      if (s.n === 3 && s.t > s.next) { tune.door(s.pan, true); stomp(.5); G.show = null; }
    },
  };
  const direct = (dt) => {
    const s = G.show;
    if (s) { s.t += dt; shows[s.kind](s); if (!G.show && !G.boo) G.next = Math.max(G.next, 10 + Math.random() * 12); return; }
    G.next -= dt;
    if (G.next > 0 || G.foe.act === 'hunt' || G.hide || G.pad || G.hold || (G.pat && far(G.pat) < 5)) return;
    let pool = ['quiet', 'back', 'stand', 'blink', 'knock'].filter((k) => k !== G.had[G.had.length - 1]);
    if (ahead(G.a, 6) < 2.6) pool = pool.filter((k) => k !== 'blink' && k !== 'stand');
    if (!beam()) pool = pool.filter((k) => k !== 'blink');
    const kind = G.force || any(pool);
    G.had.push(kind);
    G.log.push(kind);
    G.show = { kind, t: 0 };
  };

  const walk = (e, d, speed, dt, doors) => {
    const i = at(e);
    if (e.to == null) {
      const ways = SIDES().map((q) => i + q).filter((q) => !G.map[q] || (doors && G.map[q] === DOOR));
      if (!ways.length) return;
      if (d) {
        const good = ways.filter((q) => d[q] >= 0);
        if (!good.length) return;
        e.to = good.reduce((m, q) => (d[q] < d[m] ? q : m), good[0]);
      } else { const fresh = ways.filter((q) => q !== e.from); e.to = any(fresh.length ? fresh : ways); }
      e.from = i;
    }
    if (G.map[e.to] === DOOR) { G.map[e.to] = 0; tune.door(side(e), true); if (far(e) < 7) stomp(.45); }
    const [tx, ty] = mid(e.to);
    const l = Math.hypot(tx - e.x, ty - e.y), k = Math.min(l, speed * dt);
    if (l > .02) { e.x += (tx - e.x) / l * k; e.y += (ty - e.y) / l * k; }
    if (l - k < .03) e.to = null;
  };
  const rush = (e, speed, dt) => { const d = far(e); if (d > .3) { e.x += (G.x - e.x) / d * speed * dt; e.y += (G.y - e.y) / d * speed * dt; } e.to = null; };
  const shove = (e, l) => {
    const a = Math.atan2(e.y - G.y, e.x - G.x);
    for (let i = 0; i < 8; i++) { const x = e.x + Math.cos(a) * l / 8, y = e.y + Math.sin(a) * l / 8; if (blocked(x, y, .15)) break; e.x = x; e.y = y; }
    e.to = null;
  };

  const runFoe = (dt) => {
    const e = G.foe;
    const v = L();
    const d = far(e);
    e.t += dt;
    e.hurt = Math.max(0, e.hurt - dt);
    if (e.stun > 0) {
      e.stun -= dt;
      if (e.stun <= 0) { banish(e); G.safe = Math.max(G.safe, 16); toast('Уполз. Ненадолго.'); tune.whisper(side(e)); }
      return;
    }
    if (e.act === 'wait') { if (e.t > v.wake) { e.act = 'roam'; e.t = 0; tune.door(side(e), true); stomp(.4); toast('Кто-то вошёл.'); } return; }
    const line = d < 10 && clear(e.x, e.y, G.x, G.y);
    const reach = G.hide ? 0 : beam() ? 9 : keys.run && G.moved ? 5 : 2.4;
    const sees = line && d < reach;
    const hunt = (why) => { e.act = 'hunt'; e.t = 0; e.lost = 0; e.to = null; G.log.push('hunt'); tune.hunt(); toast(why, 2200); };
    if (e.act !== 'hunt' && G.safe <= 0 && !G.show && sees) hunt('Он тебя увидел.');
    if (e.act === 'roam' && !G.hide && G.safe <= 0 && !G.show && e.t > (G.did.rage ? 10 : 34)) hunt('Он идёт.');
    if (e.act === 'hunt') {
      e.lost = sees || (line && d < 4 && !G.hide) ? 0 : e.lost + dt;
      if (G.hide && !G.hide.seen) { e.act = 'seek'; e.goal = at(G); e.map = flood(e.goal); e.t = 0; e.sniff = 0; } else if (e.lost > 5 && d > 4 && e.t > 8) { e.act = 'roam'; e.t = 0; G.safe = Math.max(G.safe, 7); banish(e, 8); toast('Отстал. Кажется.'); tune.whisper(side(e)); }
    }
    const speed = e.act === 'hunt' ? v.chase + (G.did.rage ? .15 : 0) : e.act === 'seek' ? 1.8 : 1.25;
    if (e.act === 'hunt' && line && d < 1.1) rush(e, speed, dt);
    else if (e.act === 'hunt') walk(e, G.dist, speed, dt, true);
    else if (e.act === 'seek') {
      if (at(e) === e.goal || e.map[at(e)] <= 1) {
        e.sniff = (e.sniff || 0) + dt;
        if (e.sniff < .1) tune.breath(side(e) * .5);
        if (e.sniff > 3.4) { e.act = 'roam'; e.t = 0; e.sniff = 0; if (G.hide) { banish(e, 7); toast('Ушёл. Можно выдохнуть.'); } }
      } else walk(e, e.map, speed, dt, true);
      if (e.t > 25) { e.act = 'roam'; e.t = 0; }
    } else walk(e, G.dist[at(e)] > 9 && !G.hide ? G.dist : null, speed, dt, true);
    e.step += dt * speed;
    if (e.step > .95 && !e.sniff) { e.step = 0; const q = Math.max(0, .75 - d * .075); if (q > .02) { tune.foot(q, side(e) * .9); stomp(e.act === 'hunt' ? q * 1.1 : q * .5); } }
    if (d < .62 && G.safe <= 0 && (!G.hide || G.hide.seen)) harm(34, 'foe', 0, () => { banish(e); G.safe = 11; toast('Он забрал 34 жизни.', 3000); });
  };
  const runCrab = (e, dt) => {
    const d = far(e);
    e.hurt = Math.max(0, e.hurt - dt);
    e.cool -= dt;
    if (e.act === 'sleep') {
      if (d < 1.55 && !G.hide && clear(e.x, e.y, G.x, G.y)) { e.act = 'rise'; e.t = 0; tune.hiss(side(e)); if (!G.said.mimic) { G.said.mimic = 1; toast('Эта капуста не еда!'); } }
      return;
    }
    e.t += dt;
    if (e.act === 'rise') { if (e.t > .45) { e.act = 'chase'; e.t = 0; } return; }
    const line = d < 6 && clear(e.x, e.y, G.x, G.y);
    if (e.act === 'roam' && line && !G.hide && d < (beam() ? 5 : 2)) { e.act = 'chase'; e.t = 0; tune.hiss(side(e)); }
    if (e.act === 'chase' && (G.hide || G.close[at(e)] < 0 || G.close[at(e)] > 9)) { e.act = 'roam'; e.to = null; }
    const speed = e.act === 'chase' ? 2.35 + G.level * .12 : .9;
    if (e.act === 'chase' && e.cool > .55) return;
    if (e.act === 'chase' && line && d < 1.3) rush(e, speed, dt);
    else walk(e, e.act === 'chase' ? G.close : null, speed, dt, false);
    e.step += dt * speed;
    if (e.step > .55) { e.step = 0; if (d < 7) tune.legs(Math.max(0, .28 - d * .04), side(e)); }
    if (d < .58 && e.cool <= 0 && !G.hide && G.safe < 5) {
      e.cool = 1.25;
      tune.bite();
      buzz(90);
      stomp(.6);
      harm(9 + G.level * 2, 'crab', Math.random() < .12 && !G.said.face ? (G.said.face = 1, 3) : null);
    }
  };
  const runPat = (dt) => {
    const e = G.pat;
    const d = far(e);
    if (e.rest > 0) { e.rest -= dt; return; }
    if (G.time < 14 || G.hide) return;
    const held = beam() && G.light > .5 && d < 8 && inView(e, .62);
    if (held) { if (d < 6 && !G.said.pat) { G.said.pat = 1; tune.sting(); toast('Патрик боится света. Свети и отходи.', 3600); } e.still = 1; return; }
    e.still = 0;
    if (d < 1.1 && clear(e.x, e.y, G.x, G.y)) rush(e, 2.3, dt); else walk(e, G.dist, 1.75, dt, true);
    e.step += dt;
    if (e.step > .42) { e.step = 0; const q = Math.max(0, 1 - d * .11); if (q > 0) tune.scrape(side(e), q); }
    if (d < .62 && G.safe <= 0) harm(30, 'pat', 1, () => { banish(e); e.rest = 9; G.safe = 5; toast('Патрик, капусточка?'); });
  };

  const kill = (e) => {
    G.things = G.things.filter((t) => t !== e);
    tune.thud(side(e));
    tune.hiss(side(e), .6);
    for (let i = 0; i < 9; i++) G.bits.push({ x: e.x, y: e.y, z: .3, vx: (Math.random() - .5) * 2.4, vy: (Math.random() - .5) * 2.4, vz: 1 + Math.random() * 1.6, t: 1.1 });
    if (Math.random() < .5) G.things.push({ type: 'cab', x: e.x, y: e.y });
    G.did.kills = (G.did.kills || 0) + 1;
  };
  const strike = (e, n) => {
    e.hurt = .3;
    if (e.type === 'crab') { e.hp -= n; if (e.act === 'sleep') e.act = 'chase'; if (e.hp <= 0) return kill(e); shove(e, .7); e.cool = .5; tune.thud(side(e)); return; }
    if (e.type === 'pat') { shove(e, .5); tune.thud(side(e)); return; }
    if (e.stun > 0) return;
    e.hits += n;
    tune.thud(side(e));
    shove(e, .95);
    if (e.act === 'wait') e.act = 'roam';
    if (e.hits >= L().tough * 2) { e.stun = 2.2; e.hits = 0; G.log.push('stun'); tone(330, 0, 1.4, 'sawtooth', .2, side(e), 70); noise(0, 1.2, .3, 1800, 300, side(e)); toast('Попал! Сосед отстал.'); G.cheer = 1.5; } else if (e.act !== 'hunt' && !G.hide) { e.act = 'hunt'; e.t = 0; e.lost = 0; }
  };
  const targets = () => G.things.filter((t) => t.type === 'crab' || t.type === 'foe' || t.type === 'pat').map((t) => { const [z, q] = place(t); return { t, z, q: Math.abs(q) }; }).filter((o) => o.z > 0).sort((a, b) => a.z - b.z);
  const hit = () => {
    if (G.reload > 0 || G.hide || G.boo || G.card > 0 || G.gun < 0) return;
    if (G.gun === 0) {
      if (G.wind < .16) { tune.pant(); G.reload = .3; return; }
      G.wind -= .2;
      G.reload = .52;
      G.swing = 1;
      tune.swing();
      G.later = .12;
      hear(G.x, G.y, 5);
    } else {
      if (G.ammo <= 0) { tune.empty(); G.reload = .3; toast('Скобы кончились.', 1200); if (G.guns.includes(0)) swap(0); return; }
      G.ammo--;
      G.reload = .34;
      G.swing = 1;
      tune.staple();
      hear(G.x, G.y, 7);
      const o = targets().find((q) => q.z < 9 && q.q < (q.t.type === 'foe' ? .3 : .34) && clear(G.x, G.y, q.t.x, q.t.y));
      if (o) strike(o.t, 1);
    }
  };
  const land = () => {
    const o = targets().find((q) => q.z < 1.65 && q.q < .75 && clear(G.x, G.y, q.t.x, q.t.y));
    if (o) { strike(o.t, 2); stomp(.35); buzz(40); }
  };
  const swap = (n) => {
    if (n == null) n = G.guns[(G.guns.indexOf(G.gun) + 1) % G.guns.length];
    if (!G.guns.includes(n) || n === G.gun) return;
    G.gun = n;
    G.reload = .25;
    tune.click();
  };
  const torch = () => {
    if (G.mode !== 'play' || G.hide) return;
    tune.click();
    if (G.power <= 0 && !G.lamp) return toast('Фонарик сел. Нужна батарейка.', 1600);
    G.lamp = !G.lamp;
  };
  const look = () => {
    const ca = Math.cos(G.a), sa = Math.sin(G.a);
    for (let l = .1; l < 1.35; l += .05) {
      const x = Math.floor(G.x + ca * l), y = Math.floor(G.y + sa * l);
      const c = cell(x, y);
      if (c) return c >= DOOR ? { c, i: y * N + x } : null;
    }
    return null;
  };
  const verbs = () => {
    if (G.hide) return 'выйти из шкафа';
    const o = G.near;
    if (!o) return '';
    return { [DOOR]: 'открыть дверь', [LOCKER]: 'спрятаться в шкаф', [OFF]: 'включить рубильник', [PANEL]: done('fuse') >= 3 ? 'держать: запустить щиток' : 'щиток, нужны 3 предохранителя', [VALVE]: 'держать: закрутить вентиль', [LIFT]: 'лифт без питания', [LIFTON]: 'уехать', [CODE]: 'ввести код' }[o.c] || '';
  };
  const swapTile = (i, tile) => { G.map[i] = tile; const s = G.spots.find((q) => q.w === i); if (s) { s.tile = tile; s.known = true; } };
  const use = () => {
    if (G.hide) {
      G.hide = null;
      G.lamp = G.wasLamp;
      tune.door();
      return;
    }
    const o = G.near;
    if (!o) return;
    if (o.c === DOOR) { G.map[o.i] = 0; tune.door(); hear(G.x, G.y, 4); }
    if (o.c === LOCKER) {
      const e = G.foe;
      const seen = e.act === 'hunt' && far(e) < 3.6 && clear(e.x, e.y, G.x, G.y);
      G.hide = { seen, t: 0 };
      G.wasLamp = G.lamp;
      const [mx, my] = mid(o.i);
      const f = SIDES().map((s) => o.i + s).filter((k) => !cell(k % N, Math.floor(k / N))).sort((a, b) => Math.hypot(mid(a)[0] - G.x, mid(a)[1] - G.y) - Math.hypot(mid(b)[0] - G.x, mid(b)[1] - G.y))[0];
      [G.x, G.y] = mid(f);
      G.a = Math.atan2(G.y - my, G.x - mx);
      G.pitch = 0;
      tune.door();
      if (!G.said.hide) { G.said.hide = 1; toast('Сиди тихо. В шкафу он тебя не видит, если не заметил, как ты залез.', 4000); }
    }
    if (o.c === OFF) {
      swapTile(o.i, ON);
      G.did.switch = (G.did.switch || 0) + 1;
      G.lit ||= {};
      const [mx, my] = mid(o.i);
      for (let i = 0; i < N * N; i++) if (Math.hypot(i % N + .5 - mx, Math.floor(i / N) + .5 - my) < 5) G.lit[i] = 1;
      lamps();
      tune.lever();
      G.cheer = 1.4;
      toast('Щёлкнуло на весь этаж.');
      hear(G.x, G.y, 12);
      open();
    }
    if (o.c === PANEL && done('fuse') < 3) toast(`Предохранителей: ${done('fuse')} из 3.`);
    if (o.c === LIFT) toast('Лифт без питания. Сначала задания.');
    if (o.c === CODE) openPad();
    if (o.c === LIFTON) {
      tune.good();
      G.hp = Math.min(100, G.hp + 25);
      G.power = Math.min(100, G.power + 30);
      enter(G.level + 1);
    }
  };
  const holding = (dt) => {
    const o = G.near;
    const can = keys.use && o && ((o.c === PANEL && done('fuse') >= 3) || o.c === VALVE);
    if (!can) { G.hold = Math.max(0, G.hold - dt * 1.5); return; }
    if (!G.hold) hear(G.x, G.y, o.c === PANEL ? 99 : 14);
    G.hold += dt / (o.c === PANEL ? 4 : 2.6);
    G.tick = (G.tick || 0) - dt;
    if (G.tick <= 0) { G.tick = .3; tune.turn(); G.shake = Math.max(G.shake, .12); }
    if (G.hold < 1) return;
    G.hold = 0;
    G.cheer = 1.4;
    if (o.c === PANEL) { swapTile(o.i, PANELON); G.did.panel = 1; tune.lever(); toast('Гудит. Он точно это слышал.'); } else { swapTile(o.i, VALVEON); G.did.valve = (G.did.valve || 0) + 1; tune.good(); toast(`Вентилей закручено: ${G.did.valve} из 2.`); }
    open();
  };
  const paintPad = () => { $('typed').textContent = G.typed.padEnd(4, '_').split('').join(' '); $('known').textContent = 'Записки: ' + G.code.map((q, i) => (G.notes[i] ? q : '_')).join(' '); };
  const openPad = () => {
    G.pad = true;
    G.typed = '';
    letGo();
    free();
    paintPad();
    $('pads').hidden = false;
    toast('Он не ждёт, пока ты набираешь.', 1800);
  };
  const closePad = () => { G.pad = false; $('pads').hidden = true; cv.focus({ preventScroll: true }); grab(); };
  const press = (k) => {
    if (!G.pad) return;
    if (k === 'x') return closePad();
    tone(700 + +k * 40, 0, .06, 'square', .07);
    G.typed += k;
    paintPad();
    if (G.typed.length < 4) return;
    if (G.typed === G.code.join('')) {
      const s = G.spots.find((q) => q.tile === CODE);
      swapTile(s.w, CODEON);
      G.did.code = 1;
      G.did.rage = 1;
      G.gate.shut = false;
      tune.beep(true);
      tune.hunt();
      closePad();
      G.foe.act = 'roam';
      G.foe.t = 6;
      G.safe = 0;
      toast('Тоннель открыт и мигает на карте. БЕГИ.', 5000);
    } else { tune.beep(false); G.typed = ''; hear(G.x, G.y, 10); setTimeout(paintPad, 200); }
  };

  const grabItem = (t) => {
    const say = (s, ms) => toast(s, ms);
    if (t.type === 'cab') { if (G.hp >= 100) return true; G.hp = Math.min(100, G.hp + 20); tune.item(); say('Капусточка. Плюс 20 жизни.'); }
    if (t.type === 'bat') { if (G.power >= 97) return true; G.power = Math.min(100, G.power + 38); tune.item(); say('Батарейка. Фонарик доволен.'); }
    if (t.type === 'clip') { G.ammo += 7; tune.item(); say('Скобы. Плюс 7.'); }
    if (t.type === 'bar') { G.guns.push(0); G.gun = 0; tune.good(); say('Труба. Бей на клик или на пробел.', 4000); }
    if (t.type === 'gun') { G.guns.push(1); G.gun = 1; G.ammo += 12; tune.good(); say('Степлер, 12 скоб. Менять оружие: 1 и 2.', 4000); }
    if (t.type === 'fuse') { G.did.fuse = (G.did.fuse || 0) + 1; tune.good(); say(`Предохранитель: ${G.did.fuse} из 3.`); hear(G.x, G.y, 6); }
    if (t.type === 'note') { G.notes[t.n] = 1; G.did.note = (G.did.note || 0) + 1; tune.good(); say(`Цифра ${t.n + 1} это ${G.code[t.n]}.`, 3200); hear(G.x, G.y, 6); }
    G.cheer = 1;
    return false;
  };

  const update = (dt) => {
    G.shake = Math.max(0, G.shake - dt * 2.6);
    G.light += Math.max(-dt * 6, Math.min(dt * 2.6, G.want - G.light));
    if (G.card > 0) { G.card -= dt; if (G.card <= 0) { $('card').hidden = true; toast(L().hint, 4200); } return; }
    if (G.boo) {
      G.boo.t += dt;
      if (G.boo.t > 1.05) { const f = G.boo.then; G.boo = null; f(); }
      return;
    }
    G.time += dt;
    G.clockAll += dt;
    G.flash = Math.max(0, G.flash - dt * 1.4);
    G.cheer = Math.max(0, G.cheer - dt);
    G.safe = Math.max(0, G.safe - dt);
    G.reload = Math.max(0, G.reload - dt);
    G.swing = Math.max(0, G.swing - dt * 3.4);
    if (G.later > 0) { G.later -= dt; if (G.later <= 0) land(); }
    if (beam()) {
      G.power = Math.max(0, G.power - dt * .72);
      if (G.power <= 0) { G.lamp = false; tune.out(); toast('Фонарик сел.', 2600); }
      if (G.power < 20 && !G.said.low) { G.said.low = 1; toast('Фонарик садится. Гаси его, когда можно.'); }
    }
    if (G.power > 40) G.said.low = 0;
    G.nextFlick -= dt;
    if (!calm.matches && G.nextFlick <= 0) { G.flick = .6; G.nextFlick = (G.power < 20 ? 1.1 : 2.4) + Math.random() * 4; }
    G.flick = Math.min(1, G.flick + dt * 2.2);
    G.eerie -= dt;
    if (G.eerie <= 0) { G.eerie = 6 + Math.random() * 9; any([tune.creak, tune.whisper, tune.breath])(Math.random() < .5 ? -.8 : .8); }

    const f = (keys.up ? 1 : 0) - (keys.down ? .75 : 0), s = (keys.sr ? 1 : 0) - (keys.sl ? 1 : 0);
    G.moved = (f || s) && !G.hide && !G.pad;
    const run = G.moved && keys.run && G.wind > 0 && !G.tired;
    G.wind = Math.max(0, Math.min(1, G.wind + (run ? -dt / 3.6 : dt / (G.moved ? 6 : 3.6))));
    if (G.wind <= 0 && !G.tired) { G.tired = true; tune.pant(); }
    if (G.wind > .35) G.tired = false;
    if (!G.pad) G.a += ((keys.right ? 1 : 0) - (keys.left ? 1 : 0)) * 2.5 * dt;
    if (G.moved) {
      const k = (run ? 3.5 : 2.35) * dt / Math.max(1, Math.hypot(f, s));
      const dx = (Math.cos(G.a) * f - Math.sin(G.a) * s) * k, dy = (Math.sin(G.a) * f + Math.cos(G.a) * s) * k;
      if (!blocked(G.x + dx, G.y)) G.x += dx;
      if (!blocked(G.x, G.y + dy)) G.y += dy;
      const was = Math.floor(G.bob / Math.PI);
      G.bob += dt * (run ? 12 : 8);
      if (Math.floor(G.bob / Math.PI) !== was) { tune.step(run ? 1.7 : .8); if (run) hear(G.x, G.y, 7.5); }
    }
    G.rooms.add(at(G));
    G.dm -= dt;
    if (G.dm <= 0 || !G.dist) { G.dm = .15; G.dist = flood(at(G)); G.close = flood(at(G), false); }
    G.things = G.things.filter((t) => {
      if (!['cab', 'bat', 'clip', 'bar', 'gun', 'fuse', 'note'].includes(t.type) || G.hide || !near(t, .52)) return true;
      return grabItem(t);
    });
    G.near = G.hide || G.pad ? null : look();
    if (keys.hit) hit();
    holding(dt);
    if (G.gate && !G.gate.shut && near(G.gate, .7)) { G.did.gate = 1; G.log.push('win'); return boo(any([0, 1, 3]), () => stop('win')); }
    if (G.gate && G.gate.shut && near(G.gate, .8) && !G.said.gate) { G.said.gate = 1; toast('Тоннель закрыт. Нужен код.'); }

    direct(dt);
    if (!G.boo) runFoe(dt);
    if (!G.boo && G.pat) runPat(dt);
    if (!G.boo) for (const t of G.things) { if (t.type === 'crab') runCrab(t, dt); if (G.boo || G.mode !== 'play') break; }
    G.bits = G.bits.filter((b) => { b.t -= dt; b.vz -= dt * 6; b.x += b.vx * dt; b.y += b.vy * dt; b.z = Math.max(0, b.z + b.vz * dt); return b.t > 0; });
    if (G.hide) G.hide.t += dt;

    G.heart -= dt;
    const e = G.foe;
    const close = Math.min(e.act === 'wait' || e.stun > 0 ? 99 : e.act === 'hunt' ? far(e) : far(e) + 2, G.pat && !G.pat.rest ? far(G.pat) + 2 : 99, G.hp < 30 ? 5 : 99);
    if (G.heart <= 0) { G.heart = Math.max(.4, Math.min(1.5, close * .16)); if (close < 9) { tune.heart(Math.max(.08, .5 - close * .05)); G.beat = 1; } }
    G.beat = Math.max(0, G.beat - dt * 3);
    const h = verbs();
    if (h !== G.hint) { G.hint = h; $('hint').textContent = h ? (mouse || !matchMedia('(pointer:coarse)').matches ? 'E: ' : 'Действие: ') + h : ''; }
    tasks();
  };

  const scare = () => {
    const { n, t } = G.boo;
    const still = calm.matches;
    const z = (still ? 1.06 : 1.02 + Math.min(.42, t * t * .5)) * W / 320;
    const j = still ? 0 : 7 * Math.max(0, 1 - t * .7);
    const w = 320 * z, h = (H + HUD) * z;
    box(g, '#000', 0, 0, W, H + HUD);
    if (t > .97) return;
    g.imageSmoothingEnabled = false;
    g.drawImage(pics['boo' + n], Math.round((W - w) / 2 + Math.sin(t * 71) * j), Math.round((H + HUD - h) * .42 + Math.cos(t * 57) * j), Math.round(w), Math.round(h));
  };
  const LOOK = { foe: .98, crab: .52, pat: .92, cab: .36, bat: .3, fuse: .2, note: .3, clip: .22, gun: .24, bar: .2, gate: .9 };
  const draw = () => {
    if (G.boo) return scare();
    if (G.card > 0) { box(g, '#000', 0, 0, W, H + HUD); return hud(); }
    const plane = W / 2 / PROJ;
    const shake = calm.matches ? 0 : G.shake;
    const yaw = G.a + Math.sin(G.time * 39) * shake * .03;
    const ca = Math.cos(yaw), sa = Math.sin(yaw);
    const mid0 = Math.round(H / 2 + G.pitch + (calm.matches ? 0 : Math.sin(G.bob) * 2.2) + Math.sin(G.time * 47) * shake * 9);
    const on = beam();
    const glow = on ? (.62 + .38 * Math.min(1, G.power / 35)) * G.flick * G.light : 0;
    const amb = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : G.amb[y * N + x] * G.light * G.flick);
    const red = Math.max(G.flash * .5, G.hp < 30 && G.beat ? G.beat * .14 : 0);
    const [tr, tg, tb] = L().tint;
    const lit = (c, l) => {
      let r = (c & 255) * l * tr, q = (c >> 8 & 255) * l * tg, b = (c >> 16 & 255) * l * tb;
      if (red) { r += (170 - r) * red; q *= 1 - red; b *= 1 - red; }
      return rgb(r > 255 ? 255 : r, q > 255 ? 255 : q, b > 255 ? 255 : b);
    };
    const level = (l, x, y) => Math.max(.012, Math.round((l + BAYER[(y & 3) * 4 + (x & 3)]) * 18) / 18);
    const own = (d) => Math.max(0, .17 - d * .075);

    for (let y = 0; y < H; y++) {
      const up = y < mid0;
      const row = up ? mid0 - y - .5 : y - mid0 + .5;
      const dist = PROJ * .5 / Math.max(.5, row);
      if (dist > 16) { px.fill(rgb(3, 2, 1), y * W, y * W + W); continue; }
      const base = Math.max(0, 1.02 - dist * .2) * glow, bit = own(dist);
      let wx = G.x + dist * (ca + sa * plane), wy = G.y + dist * (sa - ca * plane);
      const sx = -dist * sa * plane * 2 / W, sy = dist * ca * plane * 2 / W;
      for (let x = 0; x < W; x++, wx += sx, wy += sy) {
        const mx = Math.floor(wx), my = Math.floor(wy);
        const fx = wx - mx, fy = wy - my;
        if (up && lampAt(mx, my) && fx > .2 && fx < .8 && fy > .32 && fy < .68) {
          const l = live(mx, my) ? G.light * G.flick * Math.max(.35, 1 - dist * .06) : .05 + base * cone[y * W + x] * .4;
          px[y * W + x] = rgb(255 * l, 250 * l * tg, 215 * l * tb);
          continue;
        }
        const t = (Math.floor(fy * TEX) & 63) * 64 + (Math.floor(fx * TEX) & 63);
        px[y * W + x] = lit((up ? skin.ceil : skin.floor)[t], level(base * cone[y * W + x] + amb(mx, my) + bit, x, y));
      }
    }

    for (let x = 0; x < W; x++) {
      const k = (2 * (x + .5) / W - 1) * plane;
      const rx = ca - sa * k, ry = sa + ca * k;
      let mx = Math.floor(G.x), my = Math.floor(G.y);
      const ddx = Math.abs(1 / rx), ddy = Math.abs(1 / ry);
      const ix = rx < 0 ? -1 : 1, iy = ry < 0 ? -1 : 1;
      let tx = (rx < 0 ? G.x - mx : mx + 1 - G.x) * ddx, ty = (ry < 0 ? G.y - my : my + 1 - G.y) * ddy;
      let sd = 0, w = 0, px0 = mx, py0 = my;
      for (let i = 0; i < 60 && !w; i++) {
        px0 = mx;
        py0 = my;
        if (tx < ty) { tx += ddx; mx += ix; sd = 0; } else { ty += ddy; my += iy; sd = 1; }
        w = cell(mx, my);
        if (i < (on ? 5 : 2) && mx >= 0 && my >= 0 && mx < N && my < N) G.seen[my * N + mx] = 1;
      }
      const dist = Math.max(.05, sd ? ty - ddy : tx - ddx);
      zbuf[x] = dist;
      const h = PROJ / dist;
      const top = mid0 - h / 2;
      const y0 = Math.max(0, Math.ceil(top)), y1 = Math.min(H, Math.ceil(mid0 + h / 2));
      let u = sd ? G.x + dist * rx : G.y + dist * ry;
      u -= Math.floor(u);
      if ((!sd && rx < 0) || (sd && ry > 0)) u = 1 - u;
      const tu = Math.min(63, Math.floor(u * 64));
      const base = Math.max(0, 1.06 - dist * .19) * glow * (sd ? .82 : 1);
      const by = amb(px0, py0) * (sd ? .8 : 1) + own(dist);
      const tex = skin.w[w || 1] || skin.w[1];
      const shine = Math.max(.25, 1 - dist * .09) * (.4 + .6 * G.light);
      for (let y = y0; y < y1; y++) {
        const v = Math.min(63, Math.max(0, Math.floor((y - top) / h * 64)));
        const c = tex[v * 64 + tu];
        px[y * W + x] = c >>> 24 === 254 ? lit(c, shine) : lit(c, level(base * cone[y * W + x] * (1.1 - v / 210) + by, x, y));
      }
    }

    const list = G.ghost ? [...G.things, G.ghost] : G.things;
    list.map((t) => { const dx = t.x - G.x, dy = t.y - G.y; return { t, z: dx * ca + dy * sa, s: -dx * sa + dy * ca }; }).filter((q) => q.z > .18).sort((a, b) => b.z - a.z).forEach(({ t, z, s }) => {
      if (t.type === 'foe' && t.act === 'wait') return;
      const asleep = t.type === 'crab' && t.act === 'sleep';
      const im = sprites[asleep ? 'cab' : t.type];
      if (!im) return;
      const cols = t.type === 'crab' && !asleep ? 2 : 1;
      const iw = im.w / cols;
      const from = cols > 1 && Math.floor((t.x + t.y) * 5 + (t.act === 'chase' ? G.time * 9 : 0)) % 2 ? iw : 0;
      let tall = LOOK[asleep ? 'cab' : t.type];
      if (t.act === 'rise') tall *= .6 + t.t * .9;
      const h = PROJ / z * tall, w = h * iw / im.h;
      const cx = W / 2 + s / z * PROJ + (t.hurt > 0 || t.stun > 0 ? Math.sin(G.time * 60) * 4 / z : 0);
      const foot = mid0 + PROJ / z * .5;
      const x0 = Math.max(0, Math.ceil(cx - w / 2)), x1 = Math.min(W, Math.ceil(cx + w / 2));
      const y0 = Math.max(0, Math.ceil(foot - h)), y1 = Math.min(H, Math.ceil(foot));
      const by = amb(Math.floor(t.x), Math.floor(t.y)) + own(z);
      const foe = t.type === 'foe';
      const eyes = foe ? .2 : t.type === 'pat' ? .52 : 0;
      const item = LOOK[t.type] < .4;
      const base = Math.max(0, 1.25 - z * (foe ? .27 : .2)) * glow * (t.type === 'gate' && t.shut ? .5 : 1);
      const least = item && z < 5 ? .1 : 0;
      for (let x = x0; x < x1; x++) {
        if (zbuf[x] < z) continue;
        const u = Math.min(iw - 1, Math.floor((x - (cx - w / 2)) / w * iw)) + from;
        for (let y = y0; y < y1; y++) {
          const c = im.d[Math.min(im.h - 1, Math.floor((y - (foot - h)) / h * im.h)) * im.w + u];
          if (c >>> 24 < 129) continue;
          const eye = eyes && (c & 255) > 205 && (c >> 8 & 255) > 170 && y < foot - h * (1 - eyes);
          px[y * W + x] = lit(c, eye ? Math.max(.75 * (.35 + .65 * G.light), base) : Math.max(least, level(base * cone[y * W + x] + by, x, y)) * (t.hurt > 0 ? 1.7 : 1));
        }
      }
    });
    G.bits.forEach((b) => {
      const dx = b.x - G.x, dy = b.y - G.y;
      const z = dx * ca + dy * sa;
      if (z < .2) return;
      const x = Math.round(W / 2 + (-dx * sa + dy * ca) / z * PROJ), y = Math.round(mid0 + PROJ / z * (.5 - b.z)), r = Math.max(1, Math.round(7 / z));
      for (let j = y - r; j < y; j++) for (let i = x; i < x + r; i++) if (i >= 0 && i < W && j >= 0 && j < H && zbuf[i] > z) px[j * W + i] = lit(rgb(110, 190, 60), .15 + glow * .7);
    });
    g.putImageData(frame, 0, 0);

    if (G.hide) {
      box(g, '#050608', 0, 0, W, 34);
      box(g, '#050608', 0, H - 40, W, 40);
      for (let y = 34; y < H - 40; y += 22) box(g, '#0b0e12', 0, y, W, 11);
      box(g, '#050608', 0, 0, W * .16, H);
      box(g, '#050608', W * .84, 0, W * .16, H);
    } else if (G.gun >= 0) {
      const im = pics['arm' + G.gun];
      const q = Math.sin(Math.min(1, G.swing) * Math.PI);
      const sway = calm.matches ? 0 : Math.sin(G.bob * .5) * 5, dip = calm.matches ? 0 : Math.abs(Math.cos(G.bob * .5)) * 4;
      g.save();
      g.imageSmoothingEnabled = false;
      g.beginPath();
      g.rect(0, 0, W, H);
      g.clip();
      g.filter = `brightness(${Math.min(1, .16 + glow * .75 + amb(Math.floor(G.x), Math.floor(G.y)) * 1.4).toFixed(2)})`;
      if (G.gun === 0) { g.translate(W - 46 - q * 70 + sway, H + 22 + dip); g.rotate(-q * .75); g.drawImage(im, -im.width * .62, -im.height * .9); } else { g.translate(W - 112 + sway, H - 92 + dip + q * 7); g.drawImage(im, 0, 0); }
      g.restore();
    }
    if (!G.hide) box(g, G.near ? '#ffd800' : 'rgba(255,255,255,.55)', Math.floor(W / 2) - 1, Math.floor(H / 2) - 1, 2, 2);
    if (G.hold > 0) { box(g, '#000', W / 2 - 41, H / 2 + 12, 82, 8); box(g, '#ffd800', W / 2 - 40, H / 2 + 13, 80 * G.hold, 6); }
    hud();
  };

  const digits = (t, cx, y) => {
    const set = '0123456789%/';
    let x = Math.round(cx - t.length * 6);
    for (const c of t) { g.drawImage(pics.num, set.indexOf(c) * 12, 0, 12, 18, x, y, 12, 18); x += 12; }
  };
  const hud = () => {
    const left = Math.round((W - 320) / 2);
    if (left) { box(g, '#c0c0c0', 0, H, W, HUD); box(g, '#fff', 0, H, W, 2); }
    g.save();
    g.translate(left, 0);
    g.drawImage(pics.hud, 0, H);
    digits(String(Math.ceil(G.hp)), 37, H + 18);
    digits(Math.ceil(G.power) + '%', 103, H + 18);
    box(g, '#000', 9, H + 37, 56, 3);
    box(g, G.tired ? '#ff3020' : '#40ff40', 9, H + 37, Math.round(56 * G.wind), 3);
    box(g, G.lamp && G.power > 0 ? '#ffff60' : '#303060', 75, H + 37, 56, 3);
    if (G.gun === 0) g.drawImage(pics.bar, 185 + (64 - pics.bar.width * .8) / 2, H + 14, pics.bar.width * .8, pics.bar.height * .8);
    if (G.gun === 1) { g.drawImage(pics.gun, 190, H + 5, 54, 26); digits(String(G.ammo), 217, H + 23); }
    const e = G.foe;
    const mood = G.mode === 'win' || G.cheer > 0 ? 3 : e.act === 'hunt' || G.ghost || G.show || G.flash > 0 || G.hp < 30 ? 2 : G.hp < 60 || (e.act !== 'wait' && far(e) < 6) ? 1 : 0;
    G.mood = mood;
    g.drawImage(pics.face, mood * 40, 0, 40, 36, 140, H + 5, 40, 36);
    const ox = 252, oy = H + 5, cw = 31, ch = 18;
    const vx = Math.max(0, Math.min(N - Math.min(N, cw), Math.floor(G.x) - (cw >> 1))), vy = Math.max(0, Math.min(N - ch, Math.floor(G.y) - (ch >> 1)));
    const pad = Math.floor((cw - Math.min(cw, N)) / 2);
    const dot = (x, y, c, r = 2) => { x = Math.floor(x) - vx + pad; y = Math.floor(y) - vy; if (x < 0 || y < 0 || x >= cw || y >= ch) return; box(g, c, ox + x * 2 - (r > 2 ? 1 : 0), oy + y * 2 - (r > 2 ? 1 : 0), r, r); };
    const back = { yellow: ['#d8bc42', '#5a4a18'], stone: ['#8b938c', '#383e38'], rack: ['#7a5058', '#2c1c20'] }[L().kind];
    for (let y = vy; y < Math.min(N, vy + ch); y++) for (let x = vx; x < Math.min(N, vx + cw); x++) {
      const i = y * N + x;
      if (!G.seen[i] && !G.rooms.has(i)) continue;
      dot(x, y, G.map[i] === DOOR ? '#a06020' : G.map[i] ? back[0] : back[1]);
    }
    const tint = { [LOCKER]: '#4f8dc4', [OFF]: '#ff3020', [ON]: '#208030', [PANEL]: '#ff3020', [PANELON]: '#208030', [VALVE]: '#ff3020', [VALVEON]: '#208030', [CODE]: '#ff3020', [CODEON]: '#208030', [LIFT]: '#ffffff' };
    const wink = calm.matches || Math.floor(G.time * 2.5) % 2;
    G.spots.forEach((s) => { const x = s.w % N, y = Math.floor(s.w / N); if (s.tile === LIFT && G.map[s.w] === LIFTON) { if (wink) dot(x, y, '#00ffff', 4); } else if (G.seen[s.w]) dot(x, y, tint[s.tile]); });
    G.things.forEach((t) => {
      const known = G.seen[at(t)];
      if (t.type === 'gate' && !t.shut && wink) return dot(t.x, t.y, '#00ffff', 4);
      const c = { cab: '#60ff40', bat: '#ffff40', clip: '#ff80ff', bar: '#ffa000', gun: '#ffa000', fuse: '#ff3020', note: '#ffffff', gate: '#606060' }[t.type] || (t.type === 'crab' && t.act === 'sleep' ? '#60ff40' : '');
      if (known && c) dot(t.x, t.y, c);
    });
    dot(G.x, G.y, '#ffffff');
    box(g, '#ff60ff', Math.round(ox + (Math.floor(G.x) - vx + pad) * 2 + .5 + Math.cos(G.a) * 2.4), Math.round(oy + (Math.floor(G.y) - vy) * 2 + .5 + Math.sin(G.a) * 2.4), 1, 1);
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

  const go = (level) => { if (G.mode === 'pause') resume(); else if (G.ready) begin(level); };
  const stage = () => Math.max(1, Math.min(3, memo('benta-horror-level') || 1));
  $('start').addEventListener('click', () => go(stage()));
  $('fresh').addEventListener('click', () => { if (G.ready) begin(1); });
  $('pause').addEventListener('click', () => { if (G.mode === 'play') stop('pause'); else if (G.mode === 'pause') resume(); });
  const mute = () => { if (window.bentaSound.toggle() && G.mode === 'play') { humTo(.035); darkTo(.06); } };
  window.bentaSound.bind($('sound'));
  addEventListener('keydown', (e) => {
    if (G.mode === 'pause' && e.code === 'Escape' && !big()) { e.preventDefault(); if (performance.now() - G.halt > 500) resume(); return; }
    if (G.mode !== 'play' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (G.pad) {
      if (e.code === 'Escape' || e.code === 'KeyE') { e.preventDefault(); return closePad(); }
      if (/^[0-9]$/.test(e.key) && !e.repeat) { e.preventDefault(); press(e.key); }
      return;
    }
    if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); return stop('pause'); }
    if (e.code === 'KeyM' && !e.repeat) return mute();
    if (e.code === 'KeyF' && !e.repeat) return torch();
    if (e.code === 'Digit1') return swap(0);
    if (e.code === 'Digit2') return swap(1);
    const k = mark(e.code);
    if (!k) return;
    e.preventDefault();
    if (k === 'use' && !e.repeat && !G.boo && !(G.card > 0)) use();
    keys[k] = 1;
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
      if (G.mode !== 'play') return;
      if (k === 'use' && !G.boo && !(G.card > 0)) use();
      keys[k] = 1;
      b.style.borderStyle = 'inset';
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => b.addEventListener(n, off));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('click', (e) => {
      if (e.detail || G.mode !== 'play') return;
      if (k === 'use') use();
      keys[k] = 1;
      setTimeout(off, 260);
    });
  });
  $('torch').addEventListener('click', torch);
  $('swap').addEventListener('click', () => { if (G.mode === 'play' && G.guns.length) swap(); });
  $('pads').addEventListener('click', (e) => { const k = e.target.dataset?.n; if (k) press(k); });
  $('full').addEventListener('click', async () => { G.moving = true; await widen(); setTimeout(() => { G.moving = false; grab(); }, 350); });
  $('wide').addEventListener('click', async () => { G.moving = true; go(stage()); await widen(true); setTimeout(() => { G.moving = false; grab(); }, 350); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach((n) => document.addEventListener(n, () => { if (!document.fullscreenElement && !document.webkitFullscreenElement) $('game').classList.remove('fake'); fit(); }));
  addEventListener('resize', () => { if (big()) fit(); });
  let held = false;
  document.addEventListener('pointerlockchange', () => {
    if (locked()) { held = true; return; }
    if (held && G.mode === 'play' && !G.moving && !G.pad) stop('pause');
    held = false;
    keys.hit = 0;
  });
  document.addEventListener('mousemove', (e) => {
    if (!locked() || G.mode !== 'play' || G.boo || Math.abs(e.movementX) > 400) return;
    G.a += e.movementX * .0026;
    G.pitch = Math.max(-55, Math.min(55, G.pitch - e.movementY * .32));
  });
  let drag = null;
  cv.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') {
      if (!locked()) return grab();
      if (e.button === 2) torch(); else if (e.button === 0) keys.hit = 1;
      return;
    }
    drag = [e.clientX, e.clientY];
    try { cv.setPointerCapture(e.pointerId); } catch {}
  });
  addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') keys.hit = 0; });
  cv.addEventListener('mousedown', (e) => { if (locked() && e.button === 2 && e.buttons > 2) torch(); });
  cv.addEventListener('wheel', (e) => { if (locked()) { e.preventDefault(); if (G.reload <= 0 && G.guns.length) swap(); } }, { passive: false });
  cv.addEventListener('pointermove', (e) => {
    if (!drag || G.mode !== 'play' || G.hide) return;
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
    i.src = `img/g-${n}.png?v=9`;
    pics[n] = i;
  });
  const solid = ['foe', 'crab', 'pat', 'cab', 'bat', 'fuse', 'note', 'clip', 'gun', 'bar', 'gate'];
  $('start').disabled = true;
  $('wide').disabled = true;
  const arm = () => {
    if (G.ready || G.loading || !$('backrooms').classList.contains('on')) return;
    G.loading = true;
    Promise.all(['hud', 'num', 'face', 'arm0', 'arm1', 'boo0', 'boo1', 'boo2', 'boo3', ...solid].map(load)).then(() => {
      solid.forEach((n) => {
        const i = pics[n];
        if (i.width) sprites[n] = { w: i.width, h: i.height, d: canvasTex(i.width, i.height, (x) => x.drawImage(i, 0, 0)) };
      });
      G.ready = true;
      $('start').disabled = false;
      $('wide').disabled = false;
    });
  };
  if (stage() > 1) { $('start').textContent = `С уровня ${stage()}`; $('fresh').hidden = false; }
  addEventListener('hashchange', arm);
  arm();
  showBest();
})();
