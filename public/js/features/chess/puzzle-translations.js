import { PIECE_NAMES, PUZZLES } from './puzzles.js';

/*
 * Translated solutions and piece names, one entry per language, in the same
 * order as PUZZLES. German and Serbian notation use their own piece letters:
 * K king, D queen, T rook, L bishop, S knight.
 */
const SOLUTIONS = Object.freeze({
});

const PIECE_NAMES_BY_LANGUAGE = Object.freeze({
  en: PIECE_NAMES,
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
