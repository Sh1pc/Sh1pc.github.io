import { reducedMotion } from './system.js';

const root = document.documentElement;
const isNight = () => root.dataset.theme === 'night';

function remember(theme) {
  try {
    localStorage.setItem('epsilon-theme', theme);
  } catch {
    // Хранилище закрыто: тема просто не запомнится.
  }
}

function preload() {
  const shape = matchMedia('(max-aspect-ratio: 1/1)').matches ? 'tall' : 'wide';
  const next = isNight() ? 'day' : 'night';
  const files = [`${shape}-${next}-back`, `${shape}-${next}-front`, `man-${next}`];
  return Promise.allSettled(files.map((name) => {
    const image = new Image();
    image.src = new URL(`../img/${name}.webp`, import.meta.url).href;
    return image.decode();
  }));
}

export function mountTheme(button) {
  const paint = () => {
    button.setAttribute('aria-pressed', String(isNight()));
    document.querySelector('meta[name=theme-color]').content = isNight() ? '#15123a' : '#cbbcf3';
  };
  const swap = () => {
    if (isNight()) delete root.dataset.theme;
    else root.dataset.theme = 'night';
    remember(isNight() ? 'night' : 'day');
    paint();
  };
  button.addEventListener('pointerenter', preload, { once: true });
  button.addEventListener('click', async () => {
    await preload();
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(swap);
    else swap();
  });
  paint();
}
