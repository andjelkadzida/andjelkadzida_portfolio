/**
 * Interface text for the interactive features, one entry per language.
 * Every language must define the same keys; tests/i18n.test.mjs checks this.
 */

export const LANGUAGES = Object.freeze(['en', 'sr', 'de']);
export const DEFAULT_LANGUAGE = 'en';

/** Reads the page language from <html lang>, e.g. "sr-Latn" gives "sr". */
export function languageOf(lang) {
  const base = String(lang ?? '').toLowerCase().split('-')[0];
  return LANGUAGES.includes(base) ? base : DEFAULT_LANGUAGE;
}

export const MESSAGES = Object.freeze({
  en: Object.freeze({
    languageHint: Object.freeze({ available: 'This page is also available in English.', switch: 'Switch to English', close: 'Close' }),
    consent: Object.freeze({
      label: 'Cookie choice',
      text: 'I\'d like to use Google Analytics cookies to see how people use this site. Nothing is loaded from Google unless you accept.',
      privacy: 'Privacy policy',
      accept: 'Accept',
      decline: 'Decline',
    }),
    greetings: Object.freeze({ night: 'Hello, night owl!', morning: 'Good morning!', afternoon: 'Good afternoon!', evening: 'Good evening!' }),
    copied: 'Copied',
    themes: Object.freeze({ night: 'night', day: 'day', forest: 'forest' }),
    terminal: Object.freeze({
      notFound: (name) => `Command not found: ${name}. Type help.`,
      suggestions: (names) => `Suggestions: ${names}`,
      describe: Object.freeze({
        whoami: 'who I am',
        education: 'what I studied',
        experience: 'where I\'ve worked',
        projects: 'apps and packages I built',
        stack: 'what I work with',
        hobbies: 'what I do outside work',
        contact: 'how to reach me',
        theme: (names) => `switch colours (${names})`,
        chess: 'jump to the puzzle',
        puzzle: 'load another chess puzzle',
        clear: 'clear the screen',
      }),
      themeSet: (theme) => `Theme set to ${theme}.`,
      chess: (side) => `${side} to move. Good luck.`,
      puzzle: (side) => `New puzzle loaded. ${side} to move.`,
      sudo: 'Permission denied. Emailing me works better.',
      hello: 'Hey! Type contact if you want to say more than that.',
      date: (date) => date.toString(),
    }),
    chess: Object.freeze({
      // The player's pieces use the theme's accent colour, so they are named by it.
      sides: Object.freeze({ night: 'Orange', day: 'Blue', forest: 'Green' }),
      title: (number, total) => `Chess [${number}/${total}]`,
      progress: 'Correct! Your opponent replied. ',
      prompt: (side, moves) => `${side} to move, mate in ${moves} ${moves === 1 ? 'move' : 'moves'}. Tap the destination square.`,
      solved: (solution) => `Solved! ${solution} Next puzzle in 5 seconds.`,
      wrong: 'Not that one. Try another square.',
      tally: (solved, total) => `Solved this session: ${solved}/${total}`,
      pause: 'Pause auto-advance',
      resume: 'Resume auto-advance',
    }),
  }),
  sr: Object.freeze({
    languageHint: Object.freeze({ available: 'Ova stranica postoji i na srpskom.', switch: 'Pređi na srpski', close: 'Zatvori' }),
    consent: Object.freeze({
      label: 'Izbor kolačića',
      text: 'Volela bih da uz kolačiće Google Analytics-a vidim kako posetioci koriste ovaj sajt. Ništa se ne učitava sa Google-a dok ne prihvatite.',
      privacy: 'Politika privatnosti',
      accept: 'Prihvatite',
      decline: 'Odbijte',
    }),
    greetings: Object.freeze({ night: 'Zdravo, noćna ptico!', morning: 'Dobro jutro!', afternoon: 'Dobar dan!', evening: 'Dobro veče!' }),
    copied: 'Kopirano',
    themes: Object.freeze({ night: 'noć', day: 'dan', forest: 'šuma' }),
    terminal: Object.freeze({
      notFound: (name) => `Komanda nije pronađena: ${name}. Ukucaj help.`,
      suggestions: (names) => `Predlozi: ${names}`,
      describe: Object.freeze({
        whoami: 'ko sam ja',
        education: 'šta sam studirala',
        experience: 'gde sam radila',
        projects: 'aplikacije i paketi koje sam napravila',
        stack: 'sa čim radim',
        hobbies: 'šta radim van posla',
        contact: 'kako da me kontaktiraš',
        theme: (names) => `promeni boje (${names})`,
        chess: 'idi na šahovski zadatak',
        puzzle: 'učitaj novi šahovski zadatak',
        clear: 'očisti ekran',
      }),
      themeSet: (theme) => `Tema je promenjena: ${theme}.`,
      chess: (side) => `${side} je na potezu. Srećno!`,
      puzzle: (side) => `Novi zadatak je učitan. ${side} je na potezu.`,
      sudo: 'Pristup odbijen. Bolje mi pošalji mejl.',
      hello: 'Zdravo! Ukucaj contact ako želiš da kažeš nešto više.',
      date: (date) => date.toLocaleString('sr-Latn-RS', { dateStyle: 'full', timeStyle: 'long' }),
    }),
    chess: Object.freeze({
      sides: Object.freeze({ night: 'Narandžasti', day: 'Plavi', forest: 'Zeleni' }),
      title: (number, total) => `Šah [${number}/${total}]`,
      progress: 'Tačno! Protivnik je odgovorio. ',
      prompt: (side, moves) => `${side} je na potezu, mat u ${moves} ${moves === 1 ? 'potez' : 'poteza'}. Dodirni ciljno polje.`,
      solved: (solution) => `Rešeno! ${solution} Sledeći zadatak za 5 sekundi.`,
      wrong: 'Nije to. Probaj drugo polje.',
      tally: (solved, total) => `Rešeno u ovoj sesiji: ${solved}/${total}`,
      pause: 'Pauziraj automatski prelaz',
      resume: 'Nastavi automatski prelaz',
    }),
  }),
  de: Object.freeze({
    languageHint: Object.freeze({ available: 'Diese Seite gibt es auch auf Deutsch.', switch: 'Auf Deutsch lesen', close: 'Schließen' }),
    consent: Object.freeze({
      label: 'Cookie-Auswahl',
      text: 'Ich möchte mit Cookies von Google Analytics sehen, wie diese Website genutzt wird. Ohne deine Zustimmung wird nichts von Google geladen.',
      privacy: 'Datenschutzerklärung',
      accept: 'Akzeptieren',
      decline: 'Ablehnen',
    }),
    greetings: Object.freeze({ night: 'Hallo, Nachteule!', morning: 'Guten Morgen!', afternoon: 'Guten Tag!', evening: 'Guten Abend!' }),
    copied: 'Kopiert',
    themes: Object.freeze({ night: 'Nacht', day: 'Tag', forest: 'Wald' }),
    terminal: Object.freeze({
      notFound: (name) => `Befehl nicht gefunden: ${name}. Tippe help.`,
      suggestions: (names) => `Vorschläge: ${names}`,
      describe: Object.freeze({
        whoami: 'wer ich bin',
        education: 'was ich studiert habe',
        experience: 'wo ich gearbeitet habe',
        projects: 'Apps und Pakete, die ich gebaut habe',
        stack: 'womit ich arbeite',
        hobbies: 'was ich neben der Arbeit mache',
        contact: 'wie du mich erreichst',
        theme: (names) => `Farben wechseln (${names})`,
        chess: 'zum Schachrätsel springen',
        puzzle: 'ein neues Schachrätsel laden',
        clear: 'Bildschirm leeren',
      }),
      themeSet: (theme) => `Farbschema: ${theme}.`,
      chess: (side) => `${side} am Zug. Viel Glück!`,
      puzzle: (side) => `Neues Rätsel geladen. ${side} am Zug.`,
      sudo: 'Zugriff verweigert. Eine E-Mail an mich funktioniert besser.',
      hello: 'Hallo! Tippe contact, wenn du mehr sagen möchtest.',
      date: (date) => date.toLocaleString('de-DE', { dateStyle: 'full', timeStyle: 'long' }),
    }),
    chess: Object.freeze({
      sides: Object.freeze({ night: 'Orange', day: 'Blau', forest: 'Grün' }),
      title: (number, total) => `Schach [${number}/${total}]`,
      progress: 'Richtig! Dein Gegner hat geantwortet. ',
      prompt: (side, moves) => `${side} am Zug, Matt in ${moves} ${moves === 1 ? 'Zug' : 'Zügen'}. Tippe auf das Zielfeld.`,
      solved: (solution) => `Gelöst! ${solution} Nächstes Rätsel in 5 Sekunden.`,
      wrong: 'Das ist es nicht. Versuch es mit einem anderen Feld.',
      tally: (solved, total) => `In dieser Sitzung gelöst: ${solved}/${total}`,
      pause: 'Automatisch weiter: Pause',
      resume: 'Automatisch weiter: fortsetzen',
    }),
  }),
});
