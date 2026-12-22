const STORAGE_KEY = 'analyticsConsent';
const GRANTED = 'granted';
const DENIED = 'denied';

/**
 * Asks once whether analytics may run and remembers the answer. The "Cookie
 * settings" button in the footer opens the same question again.
 */
export class CookieConsent {
  #document;
  #storage;
  #analytics;
  #messages;
  #privacyHref;
  #banner = null;

  constructor({ document, storage, analytics, messages, privacyHref }) {
    this.#document = document;
    this.#storage = storage;
    this.#analytics = analytics;
    this.#messages = messages;
    this.#privacyHref = privacyHref;
  }

  /** `onDecided` runs straight away for a remembered answer, and after every new one. */
  start({ onDecided = () => {} } = {}) {
    this.#document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
      button.addEventListener('click', () => this.#open({ opener: button, onDecided }));
    });

    const choice = this.#storage.get(STORAGE_KEY);
    if (choice === GRANTED) this.#analytics.enable();
    if (choice === GRANTED || choice === DENIED) onDecided();
    else this.#open({ onDecided });
  }

  #open({ opener = null, onDecided }) {
    this.#banner?.remove();
    const banner = this.#element('section', { className: 'consent' });
    banner.setAttribute('aria-label', this.#messages.label);
    banner.tabIndex = -1;

    const text = this.#element('p', { className: 'consent__text', text: `${this.#messages.text} ` });
    const privacy = this.#element('a', { className: 'consent__link', text: this.#messages.privacy });
    privacy.href = this.#privacyHref;
    text.append(privacy);

    const actions = this.#element('div', { className: 'consent__actions' });
    for (const [choice, label] of [[GRANTED, this.#messages.accept], [DENIED, this.#messages.decline]]) {
      const button = this.#element('button', { className: 'chip consent__button', text: label });
      button.type = 'button';
      button.addEventListener('click', () => {
        this.#decide(choice);
        opener?.focus();
        onDecided();
      });
      actions.append(button);
    }

    banner.append(text, actions);
    this.#document.querySelector('header').before(banner);
    this.#banner = banner;
    if (opener) banner.focus({ preventScroll: true });
  }

  #decide(choice) {
    this.#storage.set(STORAGE_KEY, choice);
    if (choice === GRANTED) this.#analytics.enable();
    else this.#analytics.disable();
    this.#banner.remove();
    this.#banner = null;
  }

  #element(tag, { className, text }) {
    const element = this.#document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
  }
}
