import assert from 'node:assert/strict';
import test from 'node:test';
import { CONTENT } from '../public/js/config/content.js';
import { LANGUAGES, MESSAGES, languageOf } from '../public/js/config/messages.js';
import { TRANSLATED_SOLUTIONS, pieceNamesFor, puzzlesFor } from '../public/js/features/chess/puzzle-translations.js';
import { PIECE_NAMES, PUZZLES } from '../public/js/features/chess/puzzles.js';
import { THEMES } from '../public/js/features/theme/ThemeManager.js';
import { greetingFor } from '../public/js/features/hero/Greeting.js';

/** The shape of a value: nested keys, with each leaf reduced to its type. */
function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])]));
  }
  return typeof value;
}

test('every language defines the same messages and content', () => {
  for (const language of LANGUAGES) {
    assert.deepEqual(shape(MESSAGES[language]), shape(MESSAGES.en), `messages: ${language}`);
    assert.deepEqual(shape(CONTENT[language]), shape(CONTENT.en), `content: ${language}`);
  }
});

test('project links are the same in every language', () => {
  for (const language of LANGUAGES) {
    assert.deepEqual(CONTENT[language].PROJECTS.map((project) => project.href), CONTENT.en.PROJECTS.map((project) => project.href));
  }
});

test('page language falls back to English', () => {
  for (const language of LANGUAGES) assert.equal(languageOf(`${language}-Latn`), language);
  assert.equal(languageOf('en'), 'en');
  assert.equal(languageOf('fr'), 'en');
  assert.equal(languageOf(undefined), 'en');
});

test('every puzzle has a translated solution with the same number of moves', () => {
  const moveCount = (solution) => solution.split(':')[0].trim().split(/\s+/).length;
  for (const language of LANGUAGES.filter((code) => code !== 'en')) {
    const solutions = TRANSLATED_SOLUTIONS[language];
    assert.ok(solutions, `${language} has no puzzle solutions`);
    assert.equal(solutions.length, PUZZLES.length, language);
    solutions.forEach((solution, index) => {
      assert.equal(moveCount(solution), moveCount(PUZZLES[index].solution), `${language} puzzle ${index}`);
    });
    const localized = puzzlesFor(language);
    localized.forEach((puzzle, index) => {
      assert.deepEqual({ ...puzzle, solution: '' }, { ...PUZZLES[index], solution: '' }, `${language} puzzle ${index}`);
    });
  }
  assert.equal(puzzlesFor('en'), PUZZLES);
});

test('every piece has a name in every language', () => {
  for (const language of LANGUAGES) {
    assert.deepEqual(Object.keys(pieceNamesFor(language)).sort(), Object.keys(PIECE_NAMES).sort(), language);
  }
});

test('chess text names the side to move by its colour in every theme', () => {
  for (const language of LANGUAGES) {
    const { chess, terminal } = MESSAGES[language];
    assert.deepEqual(Object.keys(chess.sides).sort(), [...THEMES].sort(), language);
    for (const side of Object.values(chess.sides)) {
      for (const message of [chess.prompt(side, 2), terminal.chess(side), terminal.puzzle(side)]) {
        assert.ok(message.includes(side), message);
      }
    }
  }
});

test('chess text never calls the pieces white or black', () => {
  const colours = /\b(white|black|schwarz\w*)\b|weiß|\b(bel[aei]|crn[aei])\b/i;
  for (const language of LANGUAGES) {
    const { chess, terminal } = MESSAGES[language];
    const texts = [
      chess.progress, chess.prompt('', 1), terminal.chess(''), terminal.puzzle(''),
      ...Object.values(pieceNamesFor(language)),
      ...puzzlesFor(language).map((puzzle) => puzzle.solution),
    ];
    for (const text of texts) assert.doesNotMatch(text, colours, language);
  }
});

test('greetings follow the time of day', () => {
  const at = (hour) => new Date(2026, 0, 1, hour);
  assert.equal(greetingFor(at(3)), 'Hello, night owl!');
  assert.equal(greetingFor(at(9)), 'Good morning!');
  assert.equal(greetingFor(at(14)), 'Good afternoon!');
  assert.equal(greetingFor(at(21)), 'Good evening!');
  for (const language of LANGUAGES) {
    const greetings = MESSAGES[language].greetings;
    assert.equal(greetingFor(at(9), greetings), greetings.morning, language);
    assert.equal(greetingFor(at(21), greetings), greetings.evening, language);
  }
});
