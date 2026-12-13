import { EVENTS } from '../../core/EventBus.js';

const STORAGE_KEY = 'puzzle';

/**
 * Puzzle state and rules. No DOM in here: the view listens for
 * CHESS_CHANGED and reads the getters.
 */
export class ChessGame {
  #puzzles;
  #storage;
  #bus;
  #index;
  #difficulty = 'all';
  #selected = null;
  #hintVisible = false;
  #solved = new Set();

  constructor({ puzzles, storage, bus, random = Math.random }) {
    this.#puzzles = puzzles;
    this.#storage = storage;
    this.#bus = bus;
    this.#index = this.#pickStartingPuzzle(random);
    this.#storage.set(STORAGE_KEY, this.#index);
  }

  get number() { return this.#matchingIndexes.indexOf(this.#index) + 1; }
  get total() { return this.#matchingIndexes.length; }
  get solvedCount() { return this.#matchingIndexes.filter((index) => this.#solved.has(index)).length; }
  get selected() { return this.#selected; }
  get isSolved() { return this.#selected === this.#puzzle.to; }
  get hasGuessed() { return this.#selected !== null; }
  get solution() { return this.#puzzle.solution; }

  /** The square to outline as a hint, or null. */
  get hintSquare() {
    return this.#hintVisible && !this.isSolved ? this.#puzzle.from : null;
  }

  /** Pieces by square, with the winning move played once the puzzle is solved. */
  get position() {
    const pieces = { ...this.#puzzle.pieces };
    if (this.isSolved) {
      pieces[this.#puzzle.to] = pieces[this.#puzzle.from];
      delete pieces[this.#puzzle.from];
    }
    return pieces;
  }

  select(square) {
    if (this.isSolved) return;
    this.#selected = square;
    if (this.isSolved) this.#solved.add(this.#index);
    this.#changed();
  }

  showHint() {
    this.#hintVisible = true;
    this.#changed();
  }

  next() {
    const indexes = this.#matchingIndexes;
    this.#load(indexes[(indexes.indexOf(this.#index) + 1) % indexes.length]);
  }

  setDifficulty(difficulty) {
    if (!['all', 'easy', 'medium', 'hard'].includes(difficulty)) {
      throw new RangeError(`Unknown chess difficulty: ${difficulty}`);
    }
    if (difficulty === this.#difficulty) return;
    this.#difficulty = difficulty;
    this.#load(this.#matchingIndexes[0]);
  }

  #load(index) {
    this.#index = index;
    this.#selected = null;
    this.#hintVisible = false;
    this.#storage.set(STORAGE_KEY, this.#index);
    this.#changed();
  }

  get #puzzle() {
    return this.#puzzles[this.#index];
  }

  get #matchingIndexes() {
    return this.#puzzles.flatMap((puzzle, index) =>
      this.#difficulty === 'all' || puzzle.difficulty === this.#difficulty ? [index] : []);
  }

  /** Random, but never the puzzle shown on the previous visit. */
  #pickStartingPuzzle(random) {
    const previous = Number.parseInt(this.#storage.get(STORAGE_KEY), 10);
    const pick = Math.floor(random() * this.#puzzles.length);
    return pick === previous ? (pick + 1) % this.#puzzles.length : pick;
  }

  #changed() {
    this.#bus.emit(EVENTS.CHESS_CHANGED, this);
  }
}
