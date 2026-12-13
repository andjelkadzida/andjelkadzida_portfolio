/**
 * Singleton wrapper around localStorage that never throws.
 * Private browsing modes and embedded contexts can block storage; callers
 * should not have to care.
 */
export class SafeStorage {
  static #instance = null;

  static getInstance() {
    if (!SafeStorage.#instance) SafeStorage.#instance = new SafeStorage();
    return SafeStorage.#instance;
  }

  constructor() {
    if (SafeStorage.#instance) throw new Error('Use SafeStorage.getInstance()');
  }

  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  set(key, value) {
    try {
      window.localStorage.setItem(key, String(value));
    } catch {
      /* storage unavailable: the value just isn't remembered */
    }
  }
}
