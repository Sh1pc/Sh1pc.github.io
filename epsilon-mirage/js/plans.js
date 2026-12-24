import { DEVICES, TERMS, devicesText, monthsText, priceOf, rub, savingOf } from './data.js';

const terms = () => TERMS.map((months, index) => `
  <label class="arch" style="--h:clamp(${206 + index * 22}px,${14.8 + index * 2.7}vw,${290 + index * 52}px)">
    <input type="radio" name="term" value="${months}">
    <span class="arch-in"><span class="term">${monthsText(months)}</span><b></b><small></small></span>
  </label>`).join('');

const devices = () => DEVICES.map((n) => `
  <label class="pick"><input type="radio" name="devices" value="${n}" aria-label="${devicesText(n)}"><span>${n}</span></label>`).join('');

function paintArch(label, count) {
  const months = Number(label.querySelector('input').value);
  const saving = savingOf(count, months);
  const perMonth = Math.round(priceOf(count, months) / months);
  label.querySelector('b').textContent = rub(priceOf(count, months));
  label.querySelector('small').innerHTML = saving > 0 ? `${rub(perMonth)} в месяц,<br>выгода ${rub(saving)}` : 'Удобно, чтобы<br>присмотреться';
}

// До настройки главная кнопка ведёт в пробу, после неё – сразу к оплате.
function paintTotal(section, { devices: count, months }, used) {
  const cost = rub(priceOf(count, months));
  const go = section.querySelector('#total-go');
  section.querySelector('#total').innerHTML = `<b>${devicesText(count)}, ${monthsText(months)}: ${cost}.</b> ${used ? 'Проверь заказ перед оплатой.' : 'Сначала 3 дня бесплатно, потом решишь, оставаться ли.'}`;
  go.dataset.open = used ? 'pay' : 'setup';
  go.querySelector('b').textContent = used ? `Оплатить ${cost}` : 'Попробовать 3 дня бесплатно';
  go.querySelector('small').textContent = used ? `${devicesText(count)}, ${monthsText(months)}` : `Потом ${cost} за ${monthsText(months)}`;
  section.querySelector('#total-pay').hidden = used;
}

export function mountPlans(section, order, setup) {
  const used = () => setup.get().done >= 3;
  const arches = section.querySelector('#terms');
  const counts = section.querySelector('#devices');
  arches.insertAdjacentHTML('beforeend', terms());
  counts.insertAdjacentHTML('beforeend', devices());
  arches.addEventListener('change', (event) => order.set({ months: Number(event.target.value) }));
  counts.addEventListener('change', (event) => order.set({ devices: Number(event.target.value) }));
  order.on(({ devices: count, months }) => {
    arches.querySelector(`[value="${months}"]`).checked = true;
    counts.querySelector(`[value="${count}"]`).checked = true;
    arches.querySelectorAll('.arch').forEach((label) => paintArch(label, count));
    paintTotal(section, order.get(), used());
  });
  setup.on(() => paintTotal(section, order.get(), used()));
}
