import { createElement } from '../../utils/dom.js';

const MAX_ENTRIES = 4;
const MAX_HISTORY = 20;

/**
 * The terminal pane: reads input, looks the command up in the registry and
 * renders the output. It has no knowledge of what any command does.
 */
export class Terminal {
  #registry;
  #log;
  #input;
  #suggestions;
  #messages;
  #entries = [];
  #history = [];
  #historyIndex = 0;
  #draft = '';

  constructor(container, registry, { messages }) {
    this.#registry = registry;
    this.#messages = messages;
    container.querySelector('[data-terminal-ui]').hidden = false;
    container.querySelector('[data-terminal-fallback]').hidden = true;
    this.#log = container.querySelector('[data-terminal-log]');
    this.#input = container.querySelector('[data-terminal-input]');
    this.#suggestions = container.querySelector('[data-terminal-suggestions]');

    container.querySelector('[data-terminal-form]').addEventListener('submit', (event) => {
      event.preventDefault();
      this.execute(this.#input.value);
    });
    this.#input.addEventListener('keydown', (event) => this.#handleKey(event));
    this.#input.addEventListener('input', () => this.#updateSuggestions());
    container.querySelectorAll('[data-command]').forEach((button) => {
      button.addEventListener('click', () => this.execute(button.dataset.command));
    });
  }

  /** Runs one line of input and shows the result. */
  execute(rawInput, { recordHistory = true } = {}) {
    const input = String(rawInput ?? '').trim();
    if (!input) return;

    this.#input.value = '';
    if (recordHistory) this.#history = [...this.#history, input].slice(-MAX_HISTORY);
    this.#historyIndex = this.#history.length;
    this.#draft = '';
    this.#updateSuggestions();

    const [name, ...args] = input.toLowerCase().split(/\s+/);
    const command = this.#registry.find(name);
    const lines = command ? command.run(args) : [{ text: this.#messages.notFound(name) }];
    if (lines === null) return;

    this.#entries = [...this.#entries, { input, lines }].slice(-MAX_ENTRIES);
    this.#render();
  }

  clear() {
    this.#entries = [];
    this.#render();
  }

  #handleKey(event) {
    if (event.key === 'Tab' && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
      const matches = this.#matchingCommands();
      if (matches.length === 1 && this.#input.value.toLowerCase() !== matches[0]) {
        event.preventDefault();
        this.#input.value = matches[0];
        this.#updateSuggestions();
      }
      return;
    }

    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || this.#history.length === 0) return;
    event.preventDefault();
    if (step === -1 && this.#historyIndex === this.#history.length) this.#draft = this.#input.value;
    this.#historyIndex = Math.max(0, Math.min(this.#history.length, this.#historyIndex + step));
    this.#input.value = this.#history[this.#historyIndex] ?? this.#draft;
    this.#updateSuggestions();
  }

  #matchingCommands() {
    const input = this.#input.value;
    return /^[a-z]+$/i.test(input) ? this.#registry.suggestions(input) : [];
  }

  #updateSuggestions() {
    const matches = this.#matchingCommands();
    this.#suggestions.textContent = matches.length ? this.#messages.suggestions(matches.join(', ')) : '';
  }

  #render() {
    this.#log.replaceChildren(...this.#entries.map((entry) => this.#renderEntry(entry)));
  }

  #renderEntry({ input, lines }) {
    const head = createElement('div', {}, [
      createElement('span', { className: 'accent', text: '$ ' }),
      document.createTextNode(input),
    ]);
    return createElement('div', {}, [head, ...lines.map((line) => this.#renderLine(line))]);
  }

  #renderLine({ text, href }) {
    if (!href) return createElement('div', { className: 'terminal__line', text });
    const anchor = createElement('a', { className: 'link link--arrow terminal__link', text, attrs: { href } });
    return createElement('div', {}, [anchor]);
  }
}
