import { PIECE_NAMES, PUZZLES } from './puzzles.js';

/*
 * Translated solutions and piece names, one entry per language, in the same
 * order as PUZZLES. German and Serbian notation use their own piece letters:
 * K king, D queen, T rook, L bishop, S knight.
 */
const SOLUTIONS = Object.freeze({
  de: Object.freeze([
    'Ta8#: Der Turm beherrscht die Grundreihe, und die schwarzen Bauern versperren dem König die Flucht.',
    'Sf7#: Der Springer gibt Schach, und der eigene Turm und die Bauern versperren dem König jedes Fluchtfeld. Das ist ein ersticktes Matt.',
    'Tb8#: Ein Turm gibt Schach auf der achten Reihe, der andere beherrscht die siebte, sodass der König nicht entkommen kann.',
    'Dg7#: Die Dame gibt Schach und deckt die Fluchtfelder; der Läufer schützt die Dame vor dem Schlagen.',
    'Tg8#: Der Turm gibt Schach und deckt g7, während der Springer den Turm schützt und h7 beherrscht. Das ist ein Arabisches Matt.',
    'g7#: Der Bauer gibt dem König auf h8 Schach, der weiße König schützt ihn, und die eigenen schwarzen Figuren versperren die übrigen Fluchtfelder.',
    'Dg7#: Die Dame gibt Schach und deckt die Fluchtfelder, während der weiße König die Dame schützt.',
    'Th1#: Der Turm gibt Schach auf der h-Linie; der Läufer beherrscht g8 und der weiße König g7.',
    'Dg7#: Die Dame greift g7 an und wird vom Läufer gedeckt.',
    'Sf7#: Das Springermatt wird vom Läufer unterstützt, während die eigenen schwarzen Figuren den König einsperren.',
    'Da8#: Die Dame gibt Schach auf der a-Linie, während der König die Fluchtfelder auf der b-Linie deckt.',
    'Th2#: Der Turm gibt Schach auf der h-Linie, und der König beherrscht die benachbarten Felder auf der g-Linie.',
    'Tf8#: Der Turm gibt Schach auf der Grundreihe, während der König a7 und b7 deckt.',
    'La3#: Die Läufer und der König decken gemeinsam jedes Fluchtfeld.',
    'Lb3#: Der Läufer gibt Schach auf der Diagonale, Springer und König decken die Fluchtfelder.',
    'Ta5#: Der Turm gibt Schach auf der a-Linie, während der König die Fluchtfelder auf der b-Linie beherrscht.',
    'Sf6+ Kh8 Tg8#: Der Springer treibt den König in die Ecke und schützt dann den Turm auf g8.',
    'Th1+ Th2 Txh2#: Schwarz muss das Schach abblocken, doch der Turm schlägt den Blocker mit Matt.',
    'Le4+ Ka1 Ld4#: Die Läufer arbeiten zusammen und fangen den König in der Ecke.',
    'Sc2+ Ka2 Ld5#: Der Springer treibt den König nach vorn, dann setzt der Läufer matt.',
    'Sd5+ Ka2 Sb4+ Ka1 Ta3#: Der Springer treibt den König in die Ecke, bevor der Turm mattsetzt.',
    'Dd8+ Te8 Df6+ Kg8 Dg7#: Nachdem Schwarz das erste Schach abgeblockt hat, beenden Dame und König den Angriff.',
  ]),
});

const PIECE_NAMES_BY_LANGUAGE = Object.freeze({
  en: PIECE_NAMES,
  de: Object.freeze({
    '♚': 'schwarzer König', '♟': 'schwarzer Bauer', '♜': 'schwarzer Turm', '♝': 'schwarzer Läufer',
    '♔': 'weißer König', '♕': 'weiße Dame', '♖': 'weißer Turm', '♗': 'weißer Läufer', '♘': 'weißer Springer', '♙': 'weißer Bauer',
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
