(() => {
  const C = window.BENTA;
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const value = (v, blank) => (v ? el('span', v) : el('span', blank, 'none'));
  const web = (u) => /^https:\/\//.test(u);

  document.documentElement.classList.add('js');

  const sections = [...document.querySelectorAll('main > section')];
  const show = () => {
    const id = location.hash.slice(1);
    if (id === 'content') return;
    const cur = sections.find((s) => s.id === id) || (id ? $('backrooms') : sections[0]);
    sections.forEach((s) => s.classList.toggle('on', s === cur));
    document.querySelectorAll('.bar a').forEach((a) => {
      if (a.hash === '#' + cur.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = cur.id === 'home' ? 'BentaVpn' : cur.dataset.title + ' | BentaVpn';
    return cur;
  };
  addEventListener('hashchange', () => {
    if (location.hash === '#content') return;
    show();
    scrollTo(0, 0);
    $('content').focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-jump]');
    if (!a) return;
    e.preventDefault();
    const go = () => $(a.dataset.jump).scrollIntoView();
    if (location.hash !== a.hash && !(a.hash === '#home' && !location.hash)) {
      addEventListener('hashchange', () => setTimeout(go), { once: true });
      location.hash = a.hash;
    } else go();
  });
  if (location.hash === '#content') history.replaceState(null, '', ' ');
  show();

  $('opened').textContent = C.opened;
  C.news.forEach(([d, t]) => {
    const r = $('news').insertRow();
    r.append(el('td', d), el('td', t));
  });

  const seen = Math.min(999999, (parseInt(store.get('benta-count'), 10) || 0) + 1);
  store.set('benta-count', seen);
  String(seen).padStart(6, '0').split('').forEach((d) => $('count').append(el('b', d)));
  $('countText').textContent = 'Счётчик только ваш: сколько раз вы открыли эту страницу. Чужих визитов мы не считаем.';

  C.plans.forEach((p) => {
    const r = $('plans').tBodies[0].insertRow();
    [[p.name, 'название?'], [p.term, 'срок?'], [p.devices, 'сколько?'], [p.price, 'цена?']].forEach(([v, b]) => {
      r.insertCell().append(value(v, b));
    });
  });
  $('planWork').hidden = C.plans.every((p) => p.price);
  $('planWork').style.display = $('planWork').hidden ? 'none' : '';
  $('payment').append(value(C.payment, 'Способы оплаты ещё не указаны.'));

  C.downloads.forEach((f) => {
    const r = $('files').tBodies[0].insertRow();
    r.append(el('th', f.system));
    r.cells[0].scope = 'row';
    r.insertCell().append(value(f.version, 'нет'));
    r.insertCell().append(value(f.size, 'нет'));
    const c = r.insertCell();
    if (web(f.url)) {
      const a = el('a', 'Скачать');
      a.href = f.url;
      c.append(a);
    } else c.append(el('span', 'скоро', 'none'));
  });
  $('getWork').style.display = C.downloads.some((f) => web(f.url)) ? 'none' : '';

  const blank = {
    logs: 'Ответ ещё не вписан.',
    countries: 'Список ещё не вписан.',
    protocol: 'Ещё не указан.',
    refund: 'Правила возврата ещё не вписаны.',
  };
  document.querySelectorAll('[data-service]').forEach((p) => p.append(value(C.service[p.dataset.service], blank[p.dataset.service])));

  document.querySelectorAll('#answers h2').forEach((h, i) => {
    h.id = 'q' + (i + 1);
    const li = el('li');
    const a = el('a', h.textContent);
    a.href = '#faq';
    a.dataset.jump = h.id;
    li.append(a);
    $('toc').append(li);
  });

  const k = C.contacts;
  const row = (name, v, href, none) => {
    const r = $('contacts').tBodies[0].insertRow();
    r.append(el('th', name));
    r.cells[0].scope = 'row';
    const c = r.insertCell();
    if (v && href) {
      const a = el('a', v);
      a.href = href;
      c.append(a);
    } else c.append(value(v, none));
  };
  row('Почта', k.email, 'mailto:' + k.email, 'адреса пока нет');
  row('Telegram', k.telegram, 'https://t.me/' + k.telegram.replace(/^@/, ''), 'пока нет');
  row('Кто отвечает за сайт', k.owner, '', 'не указано');

  const base = C.siteUrl || 'АДРЕС-САЙТА/';
  $('code').value = `<a href="${base}"><img src="${base}img/banner.gif" width="88" height="31" alt="BentaVpn"></a>`;
  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('code').value);
      $('copied').textContent = 'Скопировано.';
    } catch {
      $('code').focus();
      $('code').select();
      $('copied').textContent = 'Код выделен, скопируйте его вручную.';
    }
  });

  document.querySelectorAll('img[alt]:not([alt=""])').forEach((i) => {
    (i.closest('picture') || i).after(el('span', i.alt, 'alt'));
  });
  document.querySelectorAll('.alt').forEach((a) => a.setAttribute('aria-hidden', 'true'));
  const plain = (on) => {
    document.body.classList.toggle('noimg', on);
    document.querySelectorAll('.alt').forEach((a) => { if (on) a.removeAttribute('aria-hidden'); else a.setAttribute('aria-hidden', 'true'); });
    $('noimg').textContent = on ? 'Вернуть картинки' : 'Показать без картинок';
    $('noimg').setAttribute('aria-pressed', on);
    store.set('benta-noimg', on ? '1' : '');
  };
  plain(store.get('benta-noimg') === '1');
  $('noimg').addEventListener('click', () => plain(!document.body.classList.contains('noimg')));

  const line = $('msgline');
  const say = (t) => { line.textContent = t || 'Готово'; };
  document.addEventListener('mouseover', (e) => {
    const a = e.target.closest('a[href]');
    if (busy) return;
    say(a && (a.getAttribute('aria-label') || a.textContent.trim() || a.querySelector('img')?.alt));
  });

  let busy = false;
  const mapEl = $('map');
  const wipe = () => {
    const v = el('div', null, 'veil');
    mapEl.append(v);
    return v;
  };
  if (!calm.matches && !store.get('benta-seen')) {
    store.set('benta-seen', '1');
    const v = wipe();
    v.addEventListener('animationend', () => v.remove());
    setTimeout(() => v.remove(), 2500);
  }
  $('modem').addEventListener('click', (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    const link = $('modem');
    const img = mapEl.querySelector('img');
    const hit = performance.getEntriesByName(img.currentSrc)[0];
    const bytes = hit?.encodedBodySize || (img.currentSrc.includes('tall') ? SIZE.tall : SIZE.hero);
    const real = bytes / 3600;
    const fast = 25;
    const v = wipe();
    v.style.animation = 'none';
    const t0 = performance.now();
    const words = (s) => {
      const m = Math.floor(s / 60);
      const r = Math.round(s % 60);
      return (m ? m + ' мин ' : '') + r + ' с';
    };
    const tick = (t) => {
      const p = Math.min(1, ((t - t0) / 1000) * fast / real);
      const q = Math.floor(p * 60) / 60;
      v.style.transform = `translateY(${q * 100}%)`;
      const m = `Принято ${Math.round(bytes * p / 1024)} из ${Math.round(bytes / 1024)} КБ`;
      link.textContent = m;
      say(m + ', модем 28,8');
      if (p < 1) return requestAnimationFrame(tick);
      v.remove();
      busy = false;
      say();
      link.textContent = `В 1996 году это заняло бы ${words(real)}. Ещё раз`;
    };
    requestAnimationFrame(tick);
  });
  const SIZE = { hero: 633652, tall: 264218 };

  const facts = {
    off: ['На какой сайт вы пошли и сколько данных прошло.', 'Ничего, вы идёте мимо него.', 'Ваш настоящий IP-адрес.'],
    on: ['Только трубу: вы соединены с сервером VPN, и сколько данных прошло.', 'На какие сайты идёт ваш трафик.', 'IP-адрес сервера VPN вместо вашего.'],
  };
  const mode = () => document.querySelector('input[name=mode]:checked').value;
  const tell = () => facts[mode()].forEach((t, i) => { $('sees').tBodies[0].rows[i].cells[1].textContent = t; });
  tell();

  const cv = $('tunnel');
  const g = cv.getContext('2d');
  const pics = {};
  const load = (n, src) => new Promise((ok) => {
    const i = new Image();
    i.onload = ok;
    i.onerror = ok;
    i.src = src;
    pics[n] = i;
  });
  const labels = new Map();
  const label = (t, color, size = 11) => {
    const key = t + color + size;
    if (labels.has(key)) return labels.get(key);
    const c = document.createElement('canvas');
    const x = c.getContext('2d', { willReadFrequently: true });
    const font = `bold ${size}px Arial, "Liberation Sans", Helvetica, sans-serif`;
    x.font = font;
    c.width = Math.ceil(x.measureText(t).width) + 2;
    c.height = size + 5;
    x.font = font;
    x.textBaseline = 'middle';
    x.fillStyle = color;
    x.fillText(t, 1, c.height / 2);
    const d = x.getImageData(0, 0, c.width, c.height);
    for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 105 ? 255 : 0;
    x.putImageData(d, 0, 0);
    labels.set(key, c);
    return c;
  };
  const plate = (t, cx, y, fg, bg, edge) => {
    const l = label(t, fg);
    const w = l.width + 8;
    const x = Math.round(Math.max(1, Math.min(cv.width - w - 1, cx - w / 2)));
    g.fillStyle = edge;
    g.fillRect(x - 1, y - 1, w + 2, l.height + 2);
    g.fillStyle = bg;
    g.fillRect(x, y, w, l.height);
    g.drawImage(l, x + 4, y);
  };
  const shade = [[92, 60, 0], [176, 116, 0], [232, 158, 0], [255, 190, 30], [255, 232, 150], [255, 206, 70], [255, 182, 10], [240, 164, 0], [214, 144, 0], [184, 122, 0], [150, 98, 0], [112, 74, 0], [70, 46, 0]];
  const tubeRow = (x0, x1, y, grow = 0) => {
    const h = shade.length + grow * 2;
    for (let i = 0; i < h; i++) {
      g.fillStyle = `rgb(${shade[Math.floor(i * shade.length / h)]})`;
      g.fillRect(x0, y - Math.floor(h / 2) + i, x1 - x0, 1);
    }
  };
  const ringAt = (x, y) => {
    for (let i = 0; i < 19; i++) {
      const c = shade[Math.floor(i * shade.length / 19)];
      g.fillStyle = `rgb(${Math.round(c[0] * .92)},${Math.round(c[2] * .7)},${Math.round(c[2] * .7) + 16})`;
      g.fillRect(x - 2, y - 9 + i, 4, 1);
    }
  };
  const card = (x, y) => {
    x = Math.round(x);
    g.fillStyle = '#000';
    g.fillRect(x - 13, y - 9, 26, 18);
    g.fillStyle = '#fff';
    g.fillRect(x - 12, y - 8, 24, 16);
    g.fillStyle = '#1238d8';
    for (let i = 0; i < 12; i++) {
      g.fillRect(x - 12 + i, y - 8 + Math.floor(i * .6), 1, 1);
      g.fillRect(x + 11 - i, y - 8 + Math.floor(i * .6), 1, 1);
    }
    g.fillStyle = '#e8001c';
    g.fillRect(x - 2, y - 2, 4, 4);
  };

  let phase = 0;
  let running = !calm.matches;
  const draw = () => {
    const small = cv.clientWidth < 560;
    const W = small ? 320 : 440;
    const H = small ? 212 : 200;
    if (cv.width !== W) { cv.width = W; cv.height = H; }
    g.imageSmoothingEnabled = false;
    const on = mode() === 'on';
    const Y = 128;
    g.fillStyle = '#1030a0';
    g.fillRect(0, 0, W, H);
    if (pics.bg.width) g.drawImage(pics.bg, (440 - W) / 2, 0, W, 200, 0, 0, W, H);
    const X = small ? [36, 118, 204, 282] : [46, 164, 288, 394];
    const put = (n, x) => {
      const i = pics[n];
      if (i.width) g.drawImage(i, Math.round(x - i.width / 2), Y + 30 - i.height);
    };
    const s = phase * (X[3] - X[0]) + X[0];
    g.fillStyle = '#000';
    g.fillRect(on ? X[2] : X[0], Y, (on ? X[3] - X[2] : X[3] - X[0]), 2);
    put('server', X[1]);
    if (on) put('bee', X[2]);
    put('globe', X[3]);
    if (on) {
      const a = X[0] + 26;
      const b = X[2] - 14;
      tubeRow(a, b, Y);
      if (s > a + 18 && s < b - 18) [[17, 1], [15, 2], [12, 3], [8, 4]].forEach(([w, q]) => tubeRow(Math.round(s) - w, Math.round(s) + w, Y, q));
      for (let r = 0; r < 5; r++) {
        const x = a + ((r / 5 + phase * 2) % 1) * (b - a);
        if (x > a + 3 && x < b - 3) ringAt(Math.round(x), Y);
      }
      if (s > X[2]) { put('bee', X[2]); if (s > X[2] + 10) card(s, Y); }
    } else card(s, Y);
    put('pc', X[0]);
    const near = Math.abs(s - X[1]) < (small ? 40 : 58);
    const hit = s > X[3] - (small ? 34 : 46);
    if (near) plate(on ? 'вижу: трубу' : 'вижу: example.com', X[1], 52, '#000', on ? '#fff' : '#ffff00', '#000');
    if (hit) plate(on ? 'гость: сервер VPN' : 'гость: ваш IP', X[3], 52, '#000', on ? '#fff' : '#ffff00', '#000');
    const names = ['вы', small ? 'провайдер' : 'Wi-Fi, провайдер', 'BentaVpn', 'сайт'];
    names.forEach((n, i) => {
      if (i === 2 && !on) return;
      plate(n, X[i], H - 28, '#0ff', '#000060', '#5a6ed2');
    });
  };
  let last = 0;
  const loop = (t) => {
    requestAnimationFrame(loop);
    if (t - last < 66) return;
    const dt = Math.min(200, t - last);
    last = t;
    if (!running || !$('how').classList.contains('on') || document.hidden) return;
    phase = (phase + dt / 6500) % 1;
    draw();
  };
  const paint = () => { if ($('how').classList.contains('on')) draw(); };
  $('play').textContent = running ? 'Пауза' : 'Пуск';
  if (!running) phase = .3;
  $('play').addEventListener('click', () => {
    running = !running;
    $('play').textContent = running ? 'Пауза' : 'Пуск';
  });
  document.querySelectorAll('input[name=mode]').forEach((r) => r.addEventListener('change', () => {
    phase = running ? 0 : .3;
    tell();
    paint();
  }));
  Promise.all([load('bg', 'img/bg.gif'), ...['pc', 'server', 'bee', 'globe'].map((n) => load(n, `img/s-${n}.png`))]).then(() => {
    paint();
    addEventListener('hashchange', paint);
    addEventListener('resize', paint);
    requestAnimationFrame(loop);
  });

  $('back96').addEventListener('click', (e) => {
    e.preventDefault();
    if (location.hash && location.hash !== '#home') location.hash = 'home';
    setTimeout(() => {
      scrollTo(0, 0);
      if (!document.body.classList.contains('noimg')) $('modem').click();
    }, 60);
  });

  let steps = 1;
  const remarks = {
    2: 'Комната 2. Очень похожа на первую.',
    4: 'Комната 4. Лампа гудит на той же ноте.',
    6: 'Комната 6. Следующая будет седьмая.',
    7: 'Комната 7. Сикс-севен.',
    10: 'Комната 10. Вась, связи тут нет.',
    13: 'Комната 13. На полу лист капусты.',
    20: 'Комната 20. Хватит, выход внизу.',
  };
  document.querySelectorAll('[data-way]').forEach((b) => b.addEventListener('click', () => {
    steps++;
    const shift = { l: 1, f: 2, r: 1 }[b.dataset.way];
    const now = Number($('room').dataset.n || 0);
    const n = (now + shift) % 3;
    $('room').dataset.n = n;
    $('room').src = `img/room${n}.gif`;
    $('room').classList.toggle('flip', b.dataset.way === 'l' ? steps % 2 === 0 : steps % 3 === 0);
    $('where').textContent = remarks[steps] || `Комната ${steps}.`;
  }));

  const bun = $('bun');
  const spots = [[58, 66], [76, 58], [43, 77], [78, 76], [60, 44], [60, 79], [78, 36], [45, 58], [68, 25], [77, 15], [59, 11], [44, 40]];
  let pose = 0;
  let given = 0;
  let turn = 0;
  const pose2 = (n) => { pose = n; bun.style.backgroundPosition = `${n * 12.5}% 0`; };
  setInterval(() => {
    if (calm.matches || document.hidden || turn || pose > 3) return;
    pose2((pose + 1) % 4);
  }, 420);
  const swing = (to) => {
    clearInterval(turn);
    if (calm.matches) { pose2(to); turn = 0; return; }
    turn = setInterval(() => {
      if (pose === to) { clearInterval(turn); turn = 0; return; }
      pose2(pose + (to > pose ? 1 : -1));
    }, 80);
  };
  let back = 0;
  $('feed').addEventListener('click', () => {
    if (given === spots.length) {
      $('field').querySelectorAll('img').forEach((i) => i.remove());
      given = 0;
      $('call').hidden = true;
      $('feed').textContent = 'Дать капусточку';
      $('score').textContent = 'Предложено: 0. Съедено: 0.';
      swing(0);
      return;
    }
    const [x, y] = spots[given];
    const i = el('img');
    i.src = 'img/cabbage.png';
    i.alt = '';
    i.style.left = x + '%';
    i.style.top = y + '%';
    i.style.zIndex = y > 50 ? 2 : 1;
    $('field').append(i);
    given++;
    const done = given === spots.length;
    $('call').hidden = false;
    $('call').textContent = done ? 'Патрик...' : 'Патрик, капусточк' + 'а'.repeat(given);
    $('score').textContent = done ? 'Капуста кончилась. Патрик не дрогнул.' : `Предложено: ${given}. Съедено: 0.`;
    if (done) $('feed').textContent = 'Убрать капусту';
    clearTimeout(back);
    swing(8);
    if (!done) back = setTimeout(() => swing(0), 2600);
  });

  $('check').addEventListener('click', async () => {
    const b = $('check');
    b.disabled = true;
    $('ping').textContent = 'Алло, Вась?';
    const t = performance.now();
    let ok = false;
    try {
      const stop = new AbortController();
      const late = setTimeout(() => stop.abort(), 6000);
      ok = (await fetch('img/new.gif?' + Date.now(), { cache: 'no-store', signal: stop.signal })).ok;
      clearTimeout(late);
    } catch {}
    const ms = Math.max(1, Math.round(performance.now() - t));
    setTimeout(() => {
      $('ping').textContent = ok ? `Связь есть, Вась. ${ms} мс.` : 'Связи нет, Вась.';
      b.disabled = false;
    }, 500);
  });

  let sealed = null;
  $('lab').addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = $('msg').value;
    if (!text.trim()) { $('hex').textContent = 'Сначала напишите письмо.'; $('open').disabled = true; return; }
    if (!globalThis.crypto?.subtle) { $('hex').textContent = 'Этот браузер не даёт шифровать на такой странице.'; return; }
    const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text));
    sealed = { key, iv, data };
    const hex = [...new Uint8Array(data)].map((b) => b.toString(16).padStart(2, '0'));
    $('hex').textContent = hex.join(' ');
    const gab = ['фа', 'ватафа', 'пепе', 'шнейне'];
    const words = Math.max(4, text.trim().split(/\s+/).length);
    $('heard').hidden = false;
    $('heard').replaceChildren('Сосед читает вслух: ', el('b', Array.from({ length: Math.min(12, words) }, (_, i) => gab[i % 4]).join(' ') + '.'));
    $('open').disabled = false;
  });
  $('open').addEventListener('click', async () => {
    if (!sealed) return;
    const out = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: sealed.iv }, sealed.key, sealed.data);
    $('hex').textContent = new TextDecoder().decode(out);
    $('heard').hidden = true;
    $('open').disabled = true;
  });
})();
