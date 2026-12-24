// Состояние неизменяемое: set создаёт новый объект и сообщает подписчикам.
export function createStore(initial) {
  let state = Object.freeze({ ...initial });
  const listeners = new Set();
  return {
    get: () => state,
    set(patch) {
      const previous = state;
      state = Object.freeze({ ...state, ...patch });
      listeners.forEach((fn) => fn(state, previous));
    },
    on(fn) {
      listeners.add(fn);
      fn(state, state);
      return () => listeners.delete(fn);
    },
  };
}

const KEY = 'epsilon-setup';

// В приватном режиме хранилище может быть закрыто: тогда прогресс живёт до закрытия вкладки.
export function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

export function save(value) {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
