export function registerMobileMenu() {
  const button = document.querySelector('[data-menu-toggle]');
  const controls = document.querySelector('[data-header-controls]');
  if (!button || !controls) return;

  const close = () => {
    button.setAttribute('aria-expanded', 'false');
    controls.classList.remove('is-open');
  };

  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    controls.classList.toggle('is-open', !expanded);
  });

  controls.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      close();
      button.focus();
    }
  });
}
