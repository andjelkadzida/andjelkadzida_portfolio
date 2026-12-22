/**
 * Site content used by the interactive features, one entry per language.
 * Page copy lives in the HTML pages (index.html, sr/index.html, de/index.html).
 */

const LINKS = Object.freeze({
  devflip: 'https://chromewebstore.google.com/detail/devflip-for-salesforce/amkhlhlkmfhnphokpmkegfeoegomfoic',
  fluentTts: 'https://pub.dev/packages/fluent_tts',
  vapp: 'https://play.google.com/store/apps/details?id=com.andjelkadzida.vodic_kroz_valjevo',
  kvizPliz: 'https://play.google.com/store/apps/details?id=andjelka.kvizpliz',
});

const CONTACT = Object.freeze([
  { label: 'andjelkadzida@gmail.com', href: 'mailto:andjelkadzida@gmail.com' },
  { label: 'linkedin.com/in/andjelkadzida', href: 'https://linkedin.com/in/andjelkadzida' },
  { label: 'github.com/andjelkadzida', href: 'https://github.com/andjelkadzida' },
]);

const STACK_VALUES = Object.freeze([
  'Apex, Lightning Web Components, SOQL, Flows',
  'Java, Spring Boot, React, TypeScript, Flutter, Dart, Android, iOS',
]);

/** Lines up "Label:  value" rows the way a terminal would. */
function stackLines(labels) {
  const width = Math.max(...labels.map((label) => label.length)) + 3;
  return Object.freeze(labels.map((label, index) => `${label}:`.padEnd(width) + STACK_VALUES[index]));
}

export const CONTENT = Object.freeze({
  en: Object.freeze({
    PROFILE: Object.freeze({
      summary: 'Anđelka Džida. Software engineer, currently working as a Salesforce Developer.',
      typingPhrases: ['Salesforce Developer', 'Mobile developer', 'Open-source developer'],
    }),
    PROJECTS: Object.freeze([
      { label: 'DevFlip for Salesforce: one-keystroke dev setup for Salesforce orgs (Chrome, Firefox, Safari)', href: LINKS.devflip },
      { label: 'fluent_tts: text-to-speech plugin for Flutter', href: LINKS.fluentTts },
      { label: 'VApp: tour guide app for Valjevo (Android, iOS)', href: LINKS.vapp },
      { label: 'Kviz, pliz!: quiz game (Android)', href: LINKS.kvizPliz },
    ]),
    STACK: stackLines(['Daily', 'Also']),
    HOBBIES: 'Arduino, photography, chess, Lego',
    CONTACT,
  }),
  sr: Object.freeze({
    PROFILE: Object.freeze({
      summary: 'Anđelka Džida. Softver inženjer, trenutno radim kao Salesforce Developer.',
      typingPhrases: ['Salesforce Developer', 'Mobile developer', 'Open-source developer'],
    }),
    PROJECTS: Object.freeze([
      { label: 'DevFlip for Salesforce: priprema Salesforce orga za razvoj jednom prečicom (Chrome, Firefox, Safari)', href: LINKS.devflip },
      { label: 'fluent_tts: Flutter plugin za pretvaranje teksta u govor', href: LINKS.fluentTts },
      { label: 'VApp: turistički vodič kroz Valjevo (Android, iOS)', href: LINKS.vapp },
      { label: 'Kviz, pliz!: kviz igra (Android)', href: LINKS.kvizPliz },
    ]),
    STACK: stackLines(['Svakodnevno', 'Takođe']),
    HOBBIES: 'Arduino, fotografija, šah, Lego',
    CONTACT,
  }),
  de: Object.freeze({
    PROFILE: Object.freeze({
      summary: 'Anđelka Džida. Softwareentwicklerin, derzeit als Salesforce Developer tätig.',
      typingPhrases: ['Salesforce Developer', 'Mobile-Entwicklerin', 'Open-Source-Entwicklerin'],
    }),
    PROJECTS: Object.freeze([
      { label: 'DevFlip for Salesforce: Salesforce-Orgs mit einem Tastenkürzel für die Entwicklung vorbereiten (Chrome, Firefox, Safari)', href: LINKS.devflip },
      { label: 'fluent_tts: Text-to-Speech-Plugin für Flutter', href: LINKS.fluentTts },
      { label: 'VApp: Stadtführer-App für Valjevo (Android, iOS)', href: LINKS.vapp },
      { label: 'Kviz, pliz!: Quizspiel (Android)', href: LINKS.kvizPliz },
    ]),
    STACK: stackLines(['Täglich', 'Außerdem']),
    HOBBIES: 'Arduino, Fotografie, Schach, Lego',
    CONTACT,
  }),
});
