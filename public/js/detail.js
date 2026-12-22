/**
 * Composition root for the photography, case-study and privacy pages. They
 * need only the notices; everything else on them is static HTML.
 */
import { languageOf } from './config/messages.js';
import { SafeStorage } from './core/SafeStorage.js';
import { registerNotices } from './features/notices.js';

function start() {
  registerNotices({
    window,
    storage: SafeStorage.getInstance(),
    language: languageOf(document.documentElement.lang),
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
