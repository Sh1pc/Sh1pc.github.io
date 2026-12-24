window.bentaSound = (() => {
  let ac = null;
  let master = null;
  let hum = null;
  let bus = null;
  let dark = null;
  let yell = null;
  let shout = null;
  let hiss = null;
  let loud = true;
  try { loud = localStorage.getItem('benta-mute') !== '1'; } catch {}
  const buttons = [];
  const paint = () => buttons.forEach((b) => {
    b.textContent = loud ? 'Звук: вкл' : 'Звук: выкл';
    b.setAttribute('aria-pressed', loud);
  });
  const wake = () => {
    if (!loud) return;
    if (ac) { ac.resume?.(); return; }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    ac = new A();
    master = ac.createGain();
    master.gain.value = .5;
    const cap = ac.createDynamicsCompressor();
    cap.threshold.value = -9;
    cap.ratio.value = 10;
    cap.attack.value = .002;
    yell = ac.createGain();
    yell.gain.value = 1.3;
    master.connect(cap).connect(ac.destination);
    yell.connect(ac.destination);
    hush();
    hiss = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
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
    dark = ac.createGain();
    dark.gain.value = 0;
    const deep = ac.createBiquadFilter();
    deep.type = 'lowpass';
    deep.frequency.value = 170;
    [41, 43.4, 61.7].forEach((v) => {
      const q = ac.createOscillator();
      q.type = 'sawtooth';
      q.frequency.value = v;
      q.connect(deep);
      q.start();
    });
    deep.connect(dark).connect(master);
  };
  const hush = () => {
    if (!ac) return;
    bus?.disconnect();
    bus = ac.createGain();
    bus.connect(master);
    shout?.disconnect();
    shout = ac.createDynamicsCompressor();
    shout.threshold.value = -12;
    shout.ratio.value = 14;
    shout.attack.value = .001;
    shout.connect(yell);
  };
  const out = (pan, to = bus) => {
    if (!pan || !ac.createStereoPanner) return to;
    const p = ac.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    p.connect(to);
    return p;
  };
  const tone = (freq, at, len, type = 'square', vol = .12, pan = 0, to = 0) => {
    if (!ac || !loud) return;
    const o = ac.createOscillator();
    const v = ac.createGain();
    const t = ac.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    v.gain.setValueAtTime(vol, t);
    v.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(v).connect(out(pan));
    o.start(t);
    o.stop(t + len);
  };
  const noise = (at, len, vol, from, to = from, pan = 0, soft = .004, q = .9, to2 = bus) => {
    if (!ac || !loud) return;
    const o = ac.createBufferSource();
    const f = ac.createBiquadFilter();
    const v = ac.createGain();
    const t = ac.currentTime + at;
    o.buffer = hiss;
    o.loop = true;
    f.type = 'bandpass';
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + len);
    v.gain.setValueAtTime(.0001, t);
    v.gain.exponentialRampToValueAtTime(vol, t + soft);
    v.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(f).connect(v).connect(out(pan, to2));
    o.start(t, Math.random());
    o.stop(t + len);
  };
  const wail = (freq, peak, end, vol, pan) => {
    if (!ac || !loud) return;
    const o = ac.createOscillator();
    const v = ac.createGain();
    const t = ac.currentTime;
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(peak, t + .12);
    for (let i = 1; i < 14; i++) o.frequency.linearRampToValueAtTime(peak * (i % 2 ? 1.09 : .95) * (1 - i * .018), t + .12 + i * .05);
    o.frequency.exponentialRampToValueAtTime(end, t + 1.05);
    v.gain.setValueAtTime(vol, t);
    v.gain.setValueAtTime(vol, t + .72);
    v.gain.exponentialRampToValueAtTime(.001, t + 1.05);
    o.connect(v).connect(out(pan, shout));
    o.start(t);
    o.stop(t + 1.05);
  };
  const scream = (pitch = 1) => {
    [610, 653, 927, 1310, 1391].forEach((f, i) => wail(f * pitch, f * pitch * 1.5, f * pitch * .6, .17, i % 2 ? .4 : -.4));
    wail(82, 74, 36, .3, 0);
    noise(0, 1.05, .8, 2600, 900, 0, .003, .5, shout);
    noise(0, .5, .6, 1500, 700, 0, .003, .5, shout);
  };
  const darkTo = (v, s = .4) => { if (dark && ac) dark.gain.setTargetAtTime(v, ac.currentTime, s); };
  const humTo = (v) => { if (hum && ac) hum.gain.setTargetAtTime(v, ac.currentTime, .15); };
  const toggle = () => {
    loud = !loud;
    try { localStorage.setItem('benta-mute', loud ? '' : '1'); } catch {}
    if (loud) wake();
    else { hush(); ac?.suspend?.(); }
    paint();
    return loud;
  };
  const bind = (b) => { buttons.push(b); b.addEventListener('click', toggle); paint(); };
  return { loud: () => loud, wake, tone, noise, scream, hush, darkTo, humTo, toggle, bind };
})();
