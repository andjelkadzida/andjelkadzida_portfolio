import { prefersReducedMotion } from '../utils/dom.js';

export function registerKeyboardShortcuts() {
  const targets = {
    KeyP: '#projects',
    KeyA: '#about',
    KeyC: '#contact',
    KeyT: '[data-terminal-input]',
  };

  document.addEventListener('keydown', (event) => {
    if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey || event.repeat || event.isComposing) return;
    if (event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;

    const selector = targets[event.code];
    if (!selector) return;
    const target = document.querySelector(selector);
    if (!target) return;

    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  });
}
