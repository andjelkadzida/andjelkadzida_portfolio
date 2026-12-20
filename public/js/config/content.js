/** Site content used by the interactive features. Page copy lives in index.html. */

export const PROFILE = Object.freeze({
  summary: 'Anđelka Džida. Software engineer, currently working as a Salesforce Developer.',
  typingPhrases: ['Salesforce Developer', 'Mobile developer', 'Always learning something new'],
});

export const PROJECTS = Object.freeze([
  { label: 'DevFlip for Salesforce: one-keystroke dev setup for Salesforce orgs (Chrome, Firefox, Safari)', href: 'https://chromewebstore.google.com/detail/devflip-for-salesforce/amkhlhlkmfhnphokpmkegfeoegomfoic' },
  { label: 'fluent_tts: text-to-speech plugin for Flutter', href: 'https://pub.dev/packages/fluent_tts' },
  { label: 'VApp: tour guide app for Valjevo (Android, iOS)', href: 'https://play.google.com/store/apps/details?id=com.andjelkadzida.vodic_kroz_valjevo' },
  { label: 'Kviz, pliz!: quiz game (Android)', href: 'https://play.google.com/store/apps/details?id=andjelka.kvizpliz' },
]);

export const STACK = Object.freeze([
  'Daily:  Apex, Lightning Web Components, SOQL, Flows',
  'Also:   Java, Spring Boot, React, TypeScript',
  'Fun:    Flutter, Dart, Android, iOS',
]);

export const CONTACT = Object.freeze([
  { label: 'andjelkadzida@gmail.com', href: 'mailto:andjelkadzida@gmail.com' },
  { label: 'linkedin.com/in/andjelkadzida', href: 'https://linkedin.com/in/andjelkadzida' },
  { label: 'github.com/andjelkadzida', href: 'https://github.com/andjelkadzida' },
  { label: 'View résumé', href: 'resume.html' },
]);
