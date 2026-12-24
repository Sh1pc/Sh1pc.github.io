import { reducedMotion } from './system.js';

const PASS_MS = 720;

// Слои сцены чуть расходятся за курсором. Кадры считаются только пока есть движение.
function mountParallax(hero) {
  let target = { x: 0, y: 0 };
  let now = { x: 0, y: 0 };
  let frame = 0;
  const step = () => {
    now = { x: now.x + (target.x - now.x) * 0.09, y: now.y + (target.y - now.y) * 0.09 };
    hero.style.setProperty('--px', now.x.toFixed(4));
    hero.style.setProperty('--py', now.y.toFixed(4));
    const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002;
    frame = moving ? requestAnimationFrame(step) : 0;
  };
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    target = { x: (event.clientX / innerWidth) * 2 - 1, y: (event.clientY / innerHeight) * 2 - 1 };
    if (!frame) frame = requestAnimationFrame(step);
  });
}

export function mountHero(hero) {
  if (!reducedMotion()) mountParallax(hero);
  document.querySelectorAll('.hero,.last').forEach((scene) => {
    new IntersectionObserver(([entry]) => scene.classList.toggle('paused', !entry.isIntersecting)).observe(scene);
  });
}

// Камера проходит сквозь арку, после чего открывается окно подключения.
export async function passThrough(hero) {
  if (reducedMotion() || hero.getBoundingClientRect().bottom < innerHeight * 0.5) return false;
  hero.classList.add('pass');
  await new Promise((resolve) => { setTimeout(resolve, PASS_MS); });
  setTimeout(() => hero.classList.remove('pass'), 400);
  return true;
}
