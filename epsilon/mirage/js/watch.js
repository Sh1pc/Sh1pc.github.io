const TEXT = {
  off: 'Без VPN он видит адреса сайтов, которые ты открываешь. Страницы на https прочитать не сможет, но сами адреса заметит.',
  on: 'С Epsilon он видит только подключение к VPN и сколько данных прошло. Какие сайты ты открываешь, ему не видно.',
};

// Каждое слово летит точно в дверь, где бы она ни стояла на этом экране.
function aim(section) {
  const door = section.querySelector('.door').getBoundingClientRect();
  section.querySelectorAll('.sites li').forEach((word) => {
    word.style.removeProperty('--tx');
    const box = word.getBoundingClientRect();
    word.style.setProperty('--tx', `${Math.round(door.left + door.width / 2 - box.left - box.width / 2)}px`);
    word.style.setProperty('--ty', `${Math.round(door.top + door.height * 0.62 - box.top - box.height / 2)}px`);
  });
}

export function mountWatch(section) {
  const button = section.querySelector('#vpn');
  const verdict = section.querySelector('#verdict');
  const paint = (on) => {
    button.setAttribute('aria-checked', String(on));
    button.querySelector('span').textContent = on ? 'Epsilon включён' : 'Включить Epsilon';
    section.classList.toggle('on', on);
    section.querySelector('#sites').setAttribute('aria-hidden', String(on));
    section.querySelector('.hidden-sites').setAttribute('aria-hidden', String(!on));
    verdict.textContent = on ? TEXT.on : TEXT.off;
  };
  button.addEventListener('click', () => {
    const on = button.getAttribute('aria-checked') !== 'true';
    if (on) aim(section);
    paint(on);
  });
  paint(false);
}
