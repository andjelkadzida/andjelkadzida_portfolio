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
  #entries = [];
  #history = [];
  #historyIndex = 0;

  constructor(container, registry) {
    this.#registry = registry;
    this.#log = container.querySelector('[data-terminal-log]');
    this.#input = container.querySelector('[data-terminal-input]');

    container.querySelector('[data-terminal-form]').addEventListener('submit', (event) => {
      event.preventDefault();
      this.execute(this.#input.value);
    });
    this.#input.addEventListener('keydown', (event) => this.#browseHistory(event));
    container.querySelectorAll('[data-command]').forEach((button) => {
      button.addEventListener('click', () => this.execute(button.dataset.command));
    });
  }

  /** Runs one line of input and shows the result. */
  execute(rawInput) {
    const input = String(rawInput ?? '').trim();
    if (!input) return;

    this.#input.value = '';
    this.#history = [...this.#history, input].slice(-MAX_HISTORY);
    this.#historyIndex = this.#history.length;

    const [name, ...args] = input.toLowerCase().split(/\s+/);
    const command = this.#registry.find(name);
    const lines = command ? command.run(args) : [{ text: `Command not found: ${name}. Type help.` }];
    if (lines === null) return;

    this.#entries = [...this.#entries, { input, lines }].slice(-MAX_ENTRIES);
    this.#render();
  }

  clear() {
    this.#entries = [];
    this.#render();
  }

  #browseHistory(event) {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step || this.#history.length === 0) return;
    event.preventDefault();
    this.#historyIndex = Math.max(0, Math.min(this.#history.length, this.#historyIndex + step));
    this.#input.value = this.#history[this.#historyIndex] ?? '';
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
