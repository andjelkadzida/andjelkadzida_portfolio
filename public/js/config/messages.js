/**
 * Interface text for the interactive features, one entry per language.
 * Every language must define the same keys; tests/i18n.test.mjs checks this.
 */

export const LANGUAGES = Object.freeze(['en']);
export const DEFAULT_LANGUAGE = 'en';

/** Reads the page language from <html lang>, e.g. "sr-Latn" gives "sr". */
export function languageOf(lang) {
  const base = String(lang ?? '').toLowerCase().split('-')[0];
  return LANGUAGES.includes(base) ? base : DEFAULT_LANGUAGE;
}

export const MESSAGES = Object.freeze({
  en: Object.freeze({
    languageHint: Object.freeze({ available: 'This page is also available in English.', switch: 'Switch to English', close: 'Close' }),
    greetings: Object.freeze({ night: 'Hello, night owl!', morning: 'Good morning!', afternoon: 'Good afternoon!', evening: 'Good evening!' }),
    copied: 'Copied',
    themes: Object.freeze({ night: 'night', day: 'day', forest: 'forest' }),
    terminal: Object.freeze({
      notFound: (name) => `Command not found: ${name}. Type help.`,
      suggestions: (names) => `Suggestions: ${names}`,
      describe: Object.freeze({
        whoami: 'who I am',
        projects: 'apps and packages I built',
        stack: 'what I work with',
        contact: 'how to reach me',
        theme: (names) => `switch colours (${names})`,
        chess: 'jump to the puzzle',
        puzzle: 'load another chess puzzle',
        clear: 'clear the screen',
      }),
      themeSet: (theme) => `Theme set to ${theme}.`,
      chess: 'White to move. Good luck.',
      puzzle: 'New puzzle loaded. White to move.',
      sudo: 'Permission denied. Emailing me works better.',
      hello: 'Hey! Type contact if you want to say more than that.',
      date: (date) => date.toString(),
    }),
    chess: Object.freeze({
      title: (number, total) => `Chess [${number}/${total}]`,
      progress: 'Correct! Black replied. ',
      prompt: (moves) => `White to move, mate in ${moves} ${moves === 1 ? 'move' : 'moves'}. Tap the destination square.`,
      solved: (solution) => `Solved! ${solution} Next puzzle in 5 seconds.`,
      wrong: 'Not that one. Try another square.',
      tally: (solved, total) => `Solved this session: ${solved}/${total}`,
      pause: 'Pause auto-advance',
      resume: 'Resume auto-advance',
    }),
  }),
});
