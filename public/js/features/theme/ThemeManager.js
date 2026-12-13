import { EVENTS } from '../../core/EventBus.js';

export const THEMES = Object.freeze(['night', 'day', 'forest']);

const STORAGE_KEY = 'theme';

/**
 * Singleton owner of the active colour theme: resolves the starting theme,
 * applies it to the document, remembers the visitor's choice and announces
 * changes. It knows nothing about buttons or commands.
 */
export class ThemeManager {
  static #instance = null;

  #storage;
  #bus;
  #root;
  #prefersLight;
  #current;

  /** Dependencies are needed on the first call only. */
  static getInstance(dependencies) {
    if (!ThemeManager.#instance) {
      if (!dependencies) throw new Error('ThemeManager needs its dependencies on first use');
      ThemeManager.#instance = new ThemeManager(dependencies);
    }
    return ThemeManager.#instance;
  }

  constructor({ storage, bus, root = document.documentElement, prefersLight = false }) {
    if (ThemeManager.#instance) throw new Error('Use ThemeManager.getInstance()');
    this.#storage = storage;
    this.#bus = bus;
    this.#root = root;
    this.#prefersLight = prefersLight;
  }

  get current() {
    return this.#current;
  }

  /** Applies the saved theme, or one matching the visitor's system setting. */
  init() {
    const saved = this.#storage.get(STORAGE_KEY);
    const fallback = this.#prefersLight ? 'day' : 'night';
    this.#apply(THEMES.includes(saved) ? saved : fallback);
  }

  /** Switches theme and remembers it. Returns false for an unknown name. */
  set(theme) {
    if (!THEMES.includes(theme)) return false;
    this.#apply(theme);
    this.#storage.set(STORAGE_KEY, theme);
    return true;
  }

  /** Moves to the next theme in the list and returns its name. */
  cycle() {
    const next = THEMES[(THEMES.indexOf(this.#current) + 1) % THEMES.length];
    this.set(next);
    return next;
  }

  #apply(theme) {
    this.#current = theme;
    this.#root.dataset.theme = theme;
    this.#bus.emit(EVENTS.THEME_CHANGED, theme);
  }
}
