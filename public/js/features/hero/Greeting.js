/** Picks a greeting from the visitor's local time. */
export function greetingFor(date = new Date()) {
  const hour = date.getHours();
  if (hour < 5) return 'Hello, night owl!';
  if (hour < 12) return 'Good morning!';
  if (hour < 18) return 'Good afternoon!';
  return 'Good evening!';
}

export function renderGreeting(element, date) {
  if (element) element.textContent = greetingFor(date);
}
