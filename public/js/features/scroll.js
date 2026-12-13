const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis;

function updateScrolling() {
  if (reducedMotion.matches) {
    lenis?.destroy();
    lenis = undefined;
  } else if (!lenis) {
    if (typeof window.Lenis !== 'function') {
      console.error('Lenis failed to load; using native scrolling.');
      return;
    }
    lenis = new window.Lenis({ autoRaf: true });
  }
}

reducedMotion.addEventListener('change', updateScrolling);
updateScrolling();
