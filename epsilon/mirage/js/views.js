import { SYSTEMS, devicesText, isPhone, monthsText, placeOf, priceOf, rub, stepsFor } from './data.js';

const title = (text) => `<h2 id="flow-title" tabindex="-1">${text}</h2>`;
const demo = (text) => `<p class="demo">Это демо сайта. ${text}</p>`;

function device({ here }) {
  const ordered = here ? [here, ...SYSTEMS.filter((name) => name !== here)] : SYSTEMS;
  const card = (name) => `<button type="button" class="choice${name === here ? ' here' : ''}" data-os="${name}"><b>${name}</b><small>${name === here ? 'Это устройство' : isPhone(name) ? 'Телефон' : 'Компьютер'}</small></button>`;
  return `${title('Где включим VPN?')}<p>Выбери устройство. Дальше три шага, и всё работает.</p><div class="choices">${ordered.map(card).join('')}</div>`;
}

const phoneNote = (os) => `<div class="phone-note"><img src="img/qr-${os.toLowerCase()}.svg" width="132" height="132" alt="QR-код этой страницы"><p><b>Продолжи на ${os}</b>Наведи камеру, и эти же шаги откроются на телефоне.</p></div>`;

function actions(step, index) {
  if (index === 0) return '<button type="button" class="go" data-next><b>В Telegram</b></button><button type="button" class="go alt" data-next><b>В браузере</b></button>';
  return `<button type="button" class="go" data-next><b>${step.action}</b></button>${index === 2 ? '<button type="button" class="plain" data-view="help">Не открылось?</button>' : ''}`;
}

function steps({ os, done, here }) {
  const item = (step, index) => {
    const state = index < done ? 'done' : index === done ? 'now' : '';
    const body = state === 'now' ? `<p>${step.text}</p><div class="acts">${actions(step, index)}</div>` : '';
    return `<li class="${state}"${state === 'now' ? ' aria-current="step"' : ''}><span class="dot">${index + 1}</span><div><h3>${step.title}${state === 'done' ? '<span class="vh">, готово</span>' : ''}</h3>${body}</div></li>`;
  };
  const showCode = isPhone(os) && here && !isPhone(here) && done === 0;
  return `<button type="button" class="back-btn" data-back>${done ? 'На шаг назад' : 'Другое устройство'}</button>${title(`Epsilon на ${os}`)}${showCode ? phoneNote(os) : ''}<ol class="todo">${stepsFor(os).map(item).join('')}</ol>${demo('Кнопки отмечают шаг, а настоящие ссылки на бота, приложение и профиль добавим, когда они появятся.')}`;
}

const ready = ({ os }) => `${title('VPN готов')}<p>Включай и выключай его в VPN-приложении на ${placeOf(os)}. Бесплатно осталось:</p><p class="days">3 дня</p>
  <dl class="rows"><div><dt><b>${os}</b></dt><dd>Профиль добавлен</dd></div><button type="button" data-add><b>Добавить ещё устройство</b><span>Нужен тариф от 2 устройств</span></button></dl>
  <div class="acts"><button type="button" class="go" data-goto="price"><b>Выбрать тариф</b></button><button type="button" class="go alt" data-close><b>На сайт</b></button></div>${demo('Так будет выглядеть кабинет после настройки.')}`;

const pay = ({ devices, months, done }) => `${title('Проверь заказ')}<dl class="rows"><div><dt>Устройства</dt><dd><b>${devicesText(devices)}</b></dd></div><div><dt>Срок</dt><dd><b>${monthsText(months)}</b></dd></div><div><dt>К оплате</dt><dd><b>${rub(priceOf(devices, months))}</b></dd></div></dl>
  <div class="acts"><button type="button" class="go" data-goto="price"><b>Изменить тариф</b></button>${done < 3 ? '<button type="button" class="go alt" data-view="setup"><b>Сначала 3 дня бесплатно</b></button>' : ''}</div>${demo('Оплата ещё не подключена, деньги не спишутся.')}`;

const account = () => `${title('Личный кабинет')}<p>Здесь будут срок подписки, продление, устройства и инструкции.</p><div class="acts"><button type="button" class="go" data-view="setup"><b>Попробовать 3 дня бесплатно</b></button></div>${demo('Вход появится, когда подключим кабинет.')}`;

const HELP = [
  ['Проверь приложение', 'VPN-приложение должно стоять на том же устройстве, где открыт Epsilon.'],
  ['Добавь профиль ещё раз', 'Открой приложение вручную, вернись в Epsilon и повтори.'],
  ['Выбери профиль Epsilon', 'Он должен быть отмечен в приложении до включения.'],
];
const help = () => `${title('Не получается подключить?')}<ol class="help-list">${HELP.map(([name, text]) => `<li><b>${name}</b><span>${text}</span></li>`).join('')}</ol><div class="acts"><button type="button" class="go" data-view="setup"><b>Вернуться к шагам</b></button></div>${demo('Чат поддержки появится здесь, когда будет его адрес.')}`;

const setup = (state) => {
  if (!state.os) return device(state);
  return state.done >= 3 ? ready(state) : steps(state);
};

export const VIEWS = Object.freeze({ setup, pay, account: (state) => (state.done >= 3 ? ready(state) : account()), help });
