import { VIEWS } from './views.js';

const BAR = '<div class="flow-bar"><span class="logo"><svg aria-hidden="true"><use href="#mark"/></svg>Epsilon</span><button type="button" class="flow-x" data-close aria-label="Закрыть"></button></div>';

// Окно рисуется из состояния: setup хранит устройство и шаг, order – тариф.
export function mountFlow(dialog, setup, order) {
  let view = 'setup';
  const render = () => {
    dialog.innerHTML = `${BAR}<div class="flow-main">${VIEWS[view]({ ...setup.get(), ...order.get() })}</div>`;
    dialog.scrollTop = 0;
    dialog.querySelector('#flow-title').focus({ preventScroll: true });
  };
  const show = (next, lit = false) => {
    view = next;
    dialog.classList.toggle('lit', lit);
    if (!dialog.open) dialog.showModal();
    render();
  };
  const goto = (id) => {
    dialog.close();
    document.getElementById(id).scrollIntoView();
  };
  const back = () => setup.set(setup.get().done ? { done: setup.get().done - 1 } : { os: null });
  const act = (data) => {
    if ('close' in data) dialog.close();
    else if (data.goto) goto(data.goto);
    else if (data.view) show(data.view);
    else if (data.os) setup.set({ os: data.os, done: 0 });
    else if ('next' in data) setup.set({ done: setup.get().done + 1 });
    else if ('back' in data) back();
    else if ('add' in data) { order.set({ devices: Math.max(2, order.get().devices) }); goto('price'); }
  };
  dialog.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) act(button.dataset);
  });
  setup.on((state, previous) => {
    if (dialog.open && (state.os !== previous.os || state.done !== previous.done)) render();
  });
  return show;
}
