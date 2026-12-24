// Цены и факты взяты из Epsilon-D.html.
export const PRICES = Object.freeze({
  1: [149, 379, 699, 1199],
  2: [279, 699, 1299, 2299],
  3: [399, 999, 1899, 3299],
  5: [599, 1499, 2799, 4899],
  7: [749, 1899, 3499, 4999],
});
export const TERMS = Object.freeze([1, 3, 6, 12]);
export const DEVICES = Object.freeze([1, 2, 3, 5, 7]);
export const SYSTEMS = Object.freeze(['iPhone', 'Android', 'Windows', 'macOS']);
const NB = '\u00a0';

const plural = (n, one, few, many) => {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d > 1 && d < 5 && (h < 10 || h > 20)) return few;
  return many;
};
export const monthsText = (n) => n + NB + plural(n, 'месяц', 'месяца', 'месяцев');
export const devicesText = (n) => n + NB + plural(n, 'устройство', 'устройства', 'устройств');
export const rub = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, NB) + NB + '₽';
export const priceOf = (devices, months) => PRICES[devices][TERMS.indexOf(months)];
export const savingOf = (devices, months) => PRICES[devices][0] * months - priceOf(devices, months);
export const isPhone = (system) => system === 'iPhone' || system === 'Android';

const STORE = { iPhone: 'App Store', Android: 'магазин приложений', Windows: 'страницу загрузки', macOS: 'App Store' };
const PLACE = { iPhone: 'iPhone', Android: 'Android', Windows: 'компьютере', macOS: 'Mac' };

export const placeOf = (system) => PLACE[system];

// Три шага одинаковы на странице и в окне подключения.
export const stepsFor = (system) => [
  { title: 'Включи пробу', text: 'Открой Epsilon в Telegram или в браузере. Первые 3 дня бесплатны.' },
  { title: 'Поставь VPN-приложение', text: `Скачай его на ${system === 'Windows' ? 'компьютер' : PLACE[system]}. VPN включается в этом приложении.`, action: `Открыть ${STORE[system]}` },
  { title: 'Добавь профиль Epsilon', text: `Подтверди профиль в приложении и включи VPN на ${PLACE[system]}.`, action: 'Добавить профиль' },
];

export const FAQ = Object.freeze([
  ['Что будет через 3 дня?', 'Бесплатная проба закончится. Чтобы пользоваться дальше, выбери тариф: от 149 ₽ за месяц на одно устройство.'],
  ['Где включать VPN?', 'В отдельном VPN-приложении на телефоне или компьютере. Ты один раз добавляешь туда профиль Epsilon и дальше просто включаешь его. Подписка, устройства и инструкции живут в личном кабинете.'],
  ['Обязательно ли нужен Telegram?', 'Нет. Начать можно в браузере, а подпиской и устройствами управлять в личном кабинете на сайте.'],
  ['Как добавить второе устройство?', 'Выбери тариф, где хватает мест: на 1, 2, 3, 5 или 7 устройств. Потом открой кабинет на новом устройстве и пройди ту же настройку.'],
  ['Что видит владелец Wi‑Fi, когда VPN включён?', 'Что ты подключён к VPN и сколько данных прошло. Какие сайты ты открываешь, ему не видно.'],
]);
