/** Small DOM helpers shared by the views. */

/**
 * Creates an element. Text is always set through textContent, never innerHTML.
 * @param {string} tag
 * @param {{className?: string, text?: string, attrs?: Record<string, string>}} [options]
 * @param {Node[]} [children]
 */
export function createElement(tag, { className, text, attrs } = {}, children = []) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  if (attrs) Object.entries(attrs).forEach(([name, value]) => element.setAttribute(name, value));
  children.forEach((child) => element.appendChild(child));
  return element;
}

export function prefersReducedMotion() {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function prefersLightScheme() {
  return Boolean(window.matchMedia?.('(prefers-color-scheme: light)').matches);
}

export function scrollIntoView(element) {
  element?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
}
