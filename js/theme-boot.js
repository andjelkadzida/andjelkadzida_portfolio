/*
 * Runs before first paint (classic, blocking script) so a returning visitor
 * never sees a flash of the wrong theme. ThemeManager takes over afterwards
 * and applies the same rules; keep the two in sync.
 */
(function () {
  var themes = ['night', 'day', 'forest'];
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (error) { /* storage blocked */ }
  if (themes.indexOf(theme) === -1) {
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    theme = prefersLight ? 'day' : 'night';
  }
  document.documentElement.dataset.theme = theme;
})();
