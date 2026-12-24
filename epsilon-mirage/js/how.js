import { SYSTEMS, isPhone, stepsFor } from './data.js';

export function mountHow(section, setup) {
  const tabs = section.querySelector('#systems');
  const steps = section.querySelector('#steps');
  tabs.insertAdjacentHTML('beforeend', SYSTEMS.map((name) => `<label class="pick"><input type="radio" name="system" value="${name}"><span>${name}</span></label>`).join(''));
  tabs.addEventListener('change', (event) => setup.set({ shown: event.target.value }));
  setup.on(({ shown }) => {
    tabs.querySelector(`[value="${shown}"]`).checked = true;
    steps.innerHTML = stepsFor(shown).map(({ title, text }, index) => `<li><b aria-hidden="true">${index + 1}</b><div><h3>${title}</h3><p>${text}</p></div></li>`).join('');
    section.querySelector('#how-cta').textContent = `Начать на ${shown}`;
    section.querySelector('#gadget-phone').hidden = !isPhone(shown);
    section.querySelector('#gadget-laptop').hidden = isPhone(shown);
  });
}
