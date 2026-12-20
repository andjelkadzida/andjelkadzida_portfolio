import { LANGUAGES } from '../../config/messages.js';

const STORAGE_KEY = 'languageHint';
const DISMISSED = 'dismissed';
// Visitors whose browser asks for these languages read Serbian in Latin script comfortably.
const ALIASES = Object.freeze({ hr: 'sr', bs: 'sr', sh: 'sr', cnr: 'sr' });

/** The first browser language the site has, or null. */
export function preferredLanguage(browserLanguages = []) {
  for (const tag of browserLanguages) {
    const base = String(tag).toLowerCase().split('-')[0];
    const language = ALIASES[base] ?? base;
    if (LANGUAGES.includes(language)) return language;
  }
  return null;
}

/**
 * Suggests the visitor's own language when the page is in another one. It
 * never redirects: it shows one line with a link, and stays away once the
 * visitor closes it or picks a language in the switcher.
 */
export class LanguageHint {
  #document;
  #storage;

  constructor({ document, storage }) {
    this.#document = document;
    this.#storage = storage;
    document.querySelectorAll('.language-switcher__option').forEach((link) => {
      link.addEventListener('click', () => this.#dismiss());
    });
  }

  show({ pageLanguage, browserLanguages, messages }) {
    const language = preferredLanguage(browserLanguages);
    if (!language || language === pageLanguage || this.#storage.get(STORAGE_KEY) === DISMISSED) return null;
    const target = this.#document.querySelector(`.language-switcher__option[hreflang="${language}"]`);
    const header = this.#document.querySelector('header');
    if (!target || !header) return null;

    const text = messages[language].languageHint;
    const hint = this.#element('div', { className: 'language-hint', lang: target.lang });
    hint.setAttribute('role', 'note');
    const sentence = this.#element('p', { className: 'language-hint__text', text: text.available });
    const link = this.#element('a', { className: 'link link--arrow', text: text.switch });
    link.href = target.getAttribute('href');
    link.hreflang = language;
    link.addEventListener('click', () => this.#dismiss());
    const close = this.#element('button', { className: 'chip language-hint__close', text: '×' });
    close.type = 'button';
    close.setAttribute('aria-label', text.close);
    close.addEventListener('click', () => {
      this.#dismiss();
      hint.remove();
    });

    hint.append(sentence, link, close);
    header.before(hint);
    return hint;
  }

  #dismiss() {
    this.#storage.set(STORAGE_KEY, DISMISSED);
  }

  #element(tag, { className, text, lang }) {
    const element = this.#document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    if (lang) element.lang = lang;
    return element;
  }
}
