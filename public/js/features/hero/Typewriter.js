const TICK_MS = 70;
const HOLD_TICKS = 22;
const GAP_TICKS = 4;

/** Types and erases a list of phrases in one element, on a loop. */
export class Typewriter {
  #element;
  #phrases;
  #timer = null;

  constructor(element, phrases) {
    this.#element = element;
    this.#phrases = phrases;
  }

  /** With `animate` false the first phrase is shown and nothing moves. */
  start({ animate = true } = {}) {
    this.#element.textContent = this.#phrases[0];
    if (!animate || this.#timer) return;

    let phrase = 0;
    let length = this.#phrases[0].length;
    let direction = -1;
    let wait = HOLD_TICKS;

    this.#timer = setInterval(() => {
      if (wait > 0) {
        wait -= 1;
        return;
      }
      length += direction;
      const text = this.#phrases[phrase];
      if (length >= text.length) {
        length = text.length;
        direction = -1;
        wait = HOLD_TICKS;
      } else if (length <= 0) {
        length = 0;
        direction = 1;
        phrase = (phrase + 1) % this.#phrases.length;
        wait = GAP_TICKS;
      }
      this.#element.textContent = this.#phrases[phrase].slice(0, length);
    }, TICK_MS);
  }

  stop() {
    clearInterval(this.#timer);
    this.#timer = null;
  }
}
