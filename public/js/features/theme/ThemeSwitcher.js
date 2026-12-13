import { EVENTS } from '../../core/EventBus.js';

/** The header buttons: forwards clicks to ThemeManager and mirrors its state. */
export class ThemeSwitcher {
  #options;

  constructor(container, { themeManager, bus }) {
    this.#options = [...container.querySelectorAll('[data-theme-option]')];
    this.#options.forEach((button) => {
      button.addEventListener('click', () => themeManager.set(button.dataset.themeOption));
    });
    bus.on(EVENTS.THEME_CHANGED, (theme) => this.#render(theme));
    this.#render(themeManager.current);
  }

  #render(theme) {
    this.#options.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
    });
  }
}
