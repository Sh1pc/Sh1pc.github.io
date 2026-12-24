// Угадывает устройство, с которого открыт сайт, чтобы не спрашивать лишнего.
export function detectSystem(agent = navigator.userAgent) {
  if (/iPhone|iPad|iPod/.test(agent)) return 'iPhone';
  if (/Android/.test(agent)) return 'Android';
  if (/Windows/.test(agent)) return 'Windows';
  if (/Macintosh/.test(agent)) return navigator.maxTouchPoints > 1 ? 'iPhone' : 'macOS';
  return null;
}
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
