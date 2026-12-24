window.bentaSound = (() => {
  let ac = null;
  let master = null;
  let hum = null;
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
  const humTo = (v) => { if (hum && ac) hum.gain.setTargetAtTime(v, ac.currentTime, .15); };
  const toggle = () => {
    loud = !loud;
    try { localStorage.setItem('benta-mute', loud ? '' : '1'); } catch {}
    if (loud) wake();
    else ac?.suspend?.();
    paint();
    return loud;
  };
  const bind = (b) => { buttons.push(b); b.addEventListener('click', toggle); paint(); };
  return { wake, tone, humTo, toggle, bind };
})();
