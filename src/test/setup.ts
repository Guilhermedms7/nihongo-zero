import '@testing-library/jest-dom/vitest';

/**
 * localStorage robusto entre ambientes.
 *
 * Em Node 26 (e em qualquer ambiente onde o global `localStorage` do
 * Node esteja indefinido ou sem arquivo de suporte), o jsdom nem sempre
 * expõe um `localStorage` utilizável como global — os testes que chamam
 * `localStorage.clear()` quebravam com "localStorage is not defined",
 * embora no CI (Node 22) passassem. Aqui garantimos uma implementação
 * em memória quando a do ambiente não funciona, sem mascarar falha real:
 * se o localStorage do jsdom estiver saudável, ele é mantido.
 */
function localStorageWorks(): boolean {
  try {
    const storage = globalThis.localStorage;
    if (!storage) return false;
    const probe = '__nihongo_zero_probe__';
    storage.setItem(probe, '1');
    const ok = storage.getItem(probe) === '1';
    storage.removeItem(probe);
    return ok;
  } catch {
    return false;
  }
}

if (!localStorageWorks()) {
  const store = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    writable: true,
  });
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      writable: true,
    });
  }
}
