const FEEDBACK_MS = 2000;

/** A button that copies its `data-copy` value and briefly confirms it. */
export class CopyButton {
  #button;
  #label;
  #copiedLabel;
  #timer = null;

  constructor(button, { copiedLabel = 'Copied' } = {}) {
    this.#button = button;
    this.#label = button.textContent;
    this.#copiedLabel = copiedLabel;
    button.addEventListener('click', () => this.#copy(button.dataset.copy));
  }

  async #copy(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      if (!this.#copyWithSelection(value)) return;
    }
    this.#confirm();
  }

  /** Fallback for browsers or contexts without the async clipboard API. */
  #copyWithSelection(value) {
    const field = document.createElement('textarea');
    field.value = value;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    field.remove();
    return copied;
  }

  #confirm() {
    this.#button.textContent = this.#copiedLabel;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      this.#button.textContent = this.#label;
    }, FEEDBACK_MS);
  }
}
