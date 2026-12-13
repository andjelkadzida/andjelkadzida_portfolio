/**
 * Singleton publish/subscribe hub. Features announce state changes here so
 * that views can react without the features knowing about each other.
 */
export class EventBus {
  static #instance = null;

  #listeners = new Map();

  static getInstance() {
    if (!EventBus.#instance) EventBus.#instance = new EventBus();
    return EventBus.#instance;
  }

  constructor() {
    if (EventBus.#instance) throw new Error('Use EventBus.getInstance()');
  }

  /** Subscribes and returns a function that removes the subscription. */
  on(event, listener) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(listener);
    return () => this.#listeners.get(event)?.delete(listener);
  }

  emit(event, payload) {
    this.#listeners.get(event)?.forEach((listener) => listener(payload));
  }
}

export const EVENTS = Object.freeze({
  THEME_CHANGED: 'theme:changed',
  CHESS_CHANGED: 'chess:changed',
});
