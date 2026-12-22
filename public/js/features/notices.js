import { ANALYTICS } from '../config/analytics.js';
import { DEFAULT_LANGUAGE, MESSAGES } from '../config/messages.js';
import { Analytics } from './analytics/Analytics.js';
import { CookieConsent } from './analytics/CookieConsent.js';
import { LanguageHint } from './language/LanguageHint.js';

/**
 * The notices at the bottom of the screen, on every page. They share one
 * spot, so the language hint waits until the cookie question is answered.
 */
export function registerNotices({ window, storage, language }) {
  const { document, navigator } = window;
  const languageHint = new LanguageHint({ document, storage });
  let hintOffered = false;

  new CookieConsent({
    document,
    storage,
    analytics: new Analytics({ window, config: ANALYTICS }),
    messages: MESSAGES[language].consent,
    privacyHref: language === DEFAULT_LANGUAGE ? '/privacy.html' : `/${language}/privacy.html`,
  }).start({
    onDecided: () => {
      if (hintOffered) return;
      hintOffered = true;
      languageHint.show({
        pageLanguage: language,
        browserLanguages: navigator.languages ?? [navigator.language],
        messages: MESSAGES,
      });
    },
  });
}
