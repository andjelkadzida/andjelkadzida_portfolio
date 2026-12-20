/**
 * Composition root for the photography and case-study pages. They need only
 * the language hint; everything else on them is static HTML.
 */
import { MESSAGES, languageOf } from './config/messages.js';
import { SafeStorage } from './core/SafeStorage.js';
import { LanguageHint } from './features/language/LanguageHint.js';

function start() {
  new LanguageHint({ document, storage: SafeStorage.getInstance() }).show({
    pageLanguage: languageOf(document.documentElement.lang),
    browserLanguages: navigator.languages ?? [navigator.language],
    messages: MESSAGES,
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
