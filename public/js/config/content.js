/**
 * Site content used by the interactive features, one entry per language.
 * Page copy lives in the HTML pages (index.html, sr/index.html, de/index.html).
 */

// The case studies, relative to the home page of each language. They link on to the stores.
const LINKS = Object.freeze({
  devflip: 'projects/devflip.html',
  fluentTts: 'projects/fluent-tts.html',
  vapp: 'projects/vapp.html',
  kvizPliz: 'projects/kviz-pliz.html',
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
      typingPhrases: ['Salesforce Developer', 'Mobile developer'],
    }),
    EDUCATION: Object.freeze([
      'Master\'s degree in Information Technologies and Systems, ITS Belgrade (Oct 2020 – Apr 2024)',
      'Bachelor\'s degree in Information Technologies and Systems, ITS Belgrade (Sep 2017 – Oct 2020)',
    ]),
    EXPERIENCE: Object.freeze([
      'Clarivate: Salesforce Developer (Nov 2023 – present)',
      'Comtrade 360: Software Engineer, Software Developer, Junior Software Developer (Sep 2021 – Nov 2023)',
      'HYCU Inc.: Junior Software Developer, Software Developer Intern (Sep 2020 – Sep 2021)',
    ]),
    ABOUT_SECTION: { label: 'About me', href: '#about' },
    CAREER_PAGE: { label: 'Education and experience', href: 'experience.html' },
    PHOTO_PAGE: { label: 'Photography', href: 'photography.html' },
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
      typingPhrases: ['Salesforce Developer', 'Mobile developer'],
    }),
    EDUCATION: Object.freeze([
      'Strukovni master inženjer informacionih tehnologija i sistema, ITS Beograd (okt. 2020 – apr. 2024)',
      'Strukovni inženjer informacionih tehnologija i sistema, ITS Beograd (sept. 2017 – okt. 2020)',
    ]),
    EXPERIENCE: Object.freeze([
      'Clarivate: Salesforce Developer (nov. 2023 – danas)',
      'Comtrade 360: Software Engineer, Software Developer, Junior Software Developer (sept. 2021 – nov. 2023)',
      'HYCU Inc.: Junior Software Developer, Software Developer Intern (sept. 2020 – sept. 2021)',
    ]),
    ABOUT_SECTION: { label: 'O meni', href: '#about' },
    CAREER_PAGE: { label: 'Obrazovanje i iskustvo', href: 'experience.html' },
    PHOTO_PAGE: { label: 'Fotografija', href: 'photography.html' },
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
      typingPhrases: ['Salesforce Developer', 'Mobile-Entwicklerin'],
    }),
    EDUCATION: Object.freeze([
      'Masterabschluss in Informationstechnologien und Systemen, ITS Belgrad (Okt. 2020 – Apr. 2024)',
      'Bachelorabschluss in Informationstechnologien und Systemen, ITS Belgrad (Sept. 2017 – Okt. 2020)',
    ]),
    EXPERIENCE: Object.freeze([
      'Clarivate: Salesforce Developer (Nov. 2023 – heute)',
      'Comtrade 360: Software Engineer, Software Developer, Junior Software Developer (Sept. 2021 – Nov. 2023)',
      'HYCU Inc.: Junior Software Developer, Software Developer Intern (Sept. 2020 – Sept. 2021)',
    ]),
    ABOUT_SECTION: { label: 'Über mich', href: '#about' },
    CAREER_PAGE: { label: 'Studium und Erfahrung', href: 'experience.html' },
    PHOTO_PAGE: { label: 'Fotografie', href: 'photography.html' },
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
