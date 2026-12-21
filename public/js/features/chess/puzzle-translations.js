import { PIECE_NAMES, PUZZLES } from './puzzles.js';

/*
 * Translated solutions and piece names, one entry per language, in the same
 * order as PUZZLES. German and Serbian notation use their own piece letters:
 * K king, D queen, T rook, L bishop, S knight.
 */
const SOLUTIONS = Object.freeze({
  sr: Object.freeze([
    'Ta8#: top kontroliše poslednji red, a protivnički pešaci zatvaraju kralju put za bekstvo.',
    'Sf7#: skakač daje šah kralju, kome sopstveni top i pešaci zatvaraju sva polja za bekstvo. Ovo je ugušeni mat.',
    'Tb8#: jedan top daje šah po osmom redu, a drugi kontroliše sedmi red, pa kralj nema kuda.',
    'Dg7#: dama daje šah i pokriva polja za bekstvo; lovac štiti damu od uzimanja.',
    'Tg8#: top daje šah i pokriva g7, a skakač štiti topa i kontroliše h7. Ovo je arapski mat.',
    'g7#: pešak daje šah kralju na h8, tvoj kralj ga štiti, a protivničke figure same zatvaraju preostala polja.',
    'Dg7#: dama daje šah i pokriva polja za bekstvo, a tvoj kralj štiti damu.',
    'Th1#: top daje šah po h-liniji; lovac kontroliše g8, a tvoj kralj g7.',
    'Dg7#: dama napada g7, a štiti je lovac.',
    'Sf7#: mat skakačem podržava lovac, a protivničke figure same zatvaraju kralja.',
    'Da8#: dama daje šah po a-liniji, a kralj pokriva polja za bekstvo na b-liniji.',
    'Th2#: top daje šah po h-liniji, a kralj kontroliše susedna polja na g-liniji.',
    'Tf8#: top daje šah po poslednjem redu, a kralj pokriva a7 i b7.',
    'La3#: lovci i kralj zajedno pokrivaju sva polja za bekstvo.',
    'Lb3#: lovac daje šah po dijagonali, a skakač i kralj pokrivaju polja za bekstvo.',
    'Ta5#: top daje šah po a-liniji, a kralj kontroliše polja za bekstvo na b-liniji.',
    'Sf6+ Kh8 Tg8#: skakač tera kralja u ugao, a zatim štiti topa na g8.',
    'Th1+ Th2 Txh2#: protivnik mora da se zakloni od šaha, ali top uzima tu figuru i daje mat.',
    'Le4+ Ka1 Ld4#: lovci zajedno zarobljavaju kralja u uglu.',
    'Sc2+ Ka2 Ld5#: skakač tera kralja napred, a zatim lovac daje mat.',
    'Sd5+ Ka2 Sb4+ Ka1 Ta3#: skakač tera kralja u ugao, a onda top daje mat.',
    'Dd8+ Te8 Df6+ Kg8 Dg7#: pošto se protivnik zakloni od prvog šaha, dama i kralj završavaju napad.',
  ]),
  de: Object.freeze([
    'Ta8#: Der Turm beherrscht die Grundreihe, und die gegnerischen Bauern versperren dem König die Flucht.',
    'Sf7#: Der Springer gibt Schach, und der eigene Turm und die Bauern versperren dem König jedes Fluchtfeld. Das ist ein ersticktes Matt.',
    'Tb8#: Ein Turm gibt Schach auf der achten Reihe, der andere beherrscht die siebte, sodass der König nicht entkommen kann.',
    'Dg7#: Die Dame gibt Schach und deckt die Fluchtfelder; der Läufer deckt die Dame.',
    'Tg8#: Der Turm gibt Schach und deckt g7, während der Springer den Turm deckt und h7 beherrscht. Das ist ein arabisches Matt.',
    'g7#: Der Bauer gibt dem König auf h8 Schach, dein König schützt ihn, und die eigenen Figuren des Gegners versperren die übrigen Fluchtfelder.',
    'Dg7#: Die Dame gibt Schach und deckt die Fluchtfelder, während dein König die Dame deckt.',
    'Th1#: Der Turm gibt Schach auf der h-Linie; der Läufer beherrscht g8 und dein König g7.',
    'Dg7#: Die Dame setzt auf g7 matt, gedeckt vom Läufer.',
    'Sf7#: Das Springermatt wird vom Läufer unterstützt, während die eigenen Figuren des Gegners den König einsperren.',
    'Da8#: Die Dame gibt Schach auf der a-Linie, während der König die Fluchtfelder auf der b-Linie deckt.',
    'Th2#: Der Turm gibt Schach auf der h-Linie, und der König beherrscht die benachbarten Felder auf der g-Linie.',
    'Tf8#: Der Turm gibt Schach auf der Grundreihe, während der König a7 und b7 deckt.',
    'La3#: Die Läufer und der König decken gemeinsam jedes Fluchtfeld.',
    'Lb3#: Der Läufer gibt Schach auf der Diagonale, Springer und König decken die Fluchtfelder.',
    'Ta5#: Der Turm gibt Schach auf der a-Linie, während der König die Fluchtfelder auf der b-Linie beherrscht.',
    'Sf6+ Kh8 Tg8#: Der Springer treibt den König in die Ecke und deckt dann den Turm auf g8.',
    'Th1+ Th2 Txh2#: Dein Gegner muss einen Turm dazwischenziehen, doch dein Turm schlägt ihn und setzt matt.',
    'Le4+ Ka1 Ld4#: Die Läufer arbeiten zusammen und fangen den König in der Ecke.',
    'Sc2+ Ka2 Ld5#: Der Springer treibt den König nach vorn, dann setzt der Läufer matt.',
    'Sd5+ Ka2 Sb4+ Ka1 Ta3#: Der Springer treibt den König in die Ecke, bevor der Turm mattsetzt.',
    'Dd8+ Te8 Df6+ Kg8 Dg7#: Nachdem dein Gegner das erste Schach abgeblockt hat, beenden Dame und König den Angriff.',
  ]),
});

const PIECE_NAMES_BY_LANGUAGE = Object.freeze({
  en: PIECE_NAMES,
  sr: Object.freeze({
    '♚': 'protivnički kralj', '♟': 'protivnički pešak', '♜': 'protivnički top', '♝': 'protivnički lovac',
    '♔': 'tvoj kralj', '♕': 'tvoja dama', '♖': 'tvoj top', '♗': 'tvoj lovac', '♘': 'tvoj skakač', '♙': 'tvoj pešak',
  }),
  de: Object.freeze({
    '♚': 'gegnerischer König', '♟': 'gegnerischer Bauer', '♜': 'gegnerischer Turm', '♝': 'gegnerischer Läufer',
    '♔': 'dein König', '♕': 'deine Dame', '♖': 'dein Turm', '♗': 'dein Läufer', '♘': 'dein Springer', '♙': 'dein Bauer',
  }),
});

/** The puzzles with solutions in the given language; positions are unchanged. */
export function puzzlesFor(language) {
  const solutions = SOLUTIONS[language];
  if (!solutions) return PUZZLES;
  return Object.freeze(PUZZLES.map((puzzle, index) => Object.freeze({ ...puzzle, solution: solutions[index] })));
}

export function pieceNamesFor(language) {
  return PIECE_NAMES_BY_LANGUAGE[language] ?? PIECE_NAMES;
}

export const TRANSLATED_SOLUTIONS = SOLUTIONS;
