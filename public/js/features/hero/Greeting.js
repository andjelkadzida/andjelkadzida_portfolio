import { MESSAGES } from '../../config/messages.js';

/** Picks a greeting from the visitor's local time. */
export function greetingFor(date = new Date(), greetings = MESSAGES.en.greetings) {
  const hour = date.getHours();
  if (hour < 5) return greetings.night;
  if (hour < 12) return greetings.morning;
  if (hour < 18) return greetings.afternoon;
  return greetings.evening;
}

export function renderGreeting(element, { date, greetings } = {}) {
  if (element) element.textContent = greetingFor(date, greetings);
}
