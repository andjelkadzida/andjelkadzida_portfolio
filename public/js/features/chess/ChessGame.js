import { EVENTS } from '../../core/EventBus.js';

const STORAGE_KEY = 'puzzle';
const SOLVED_DELAY = 5000;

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
  #nextTimer = null;
  #position;
  #moveIndex = 0;
  #isSolved = false;
  #advancePaused = false;

  constructor({ puzzles, storage, bus, random = Math.random }) {
    this.#puzzles = puzzles;
    this.#storage = storage;
    this.#bus = bus;
    this.#index = this.#pickStartingPuzzle(random);
    this.#position = { ...this.#puzzle.pieces };
    this.#storage.set(STORAGE_KEY, this.#index);
  }

  get number() { return this.#matchingIndexes.indexOf(this.#index) + 1; }
  get total() { return this.#matchingIndexes.length; }
  get solvedCount() { return this.#matchingIndexes.filter((index) => this.#solved.has(index)).length; }
  get selected() { return this.#selected; }
  get isSolved() { return this.#isSolved; }
  get hasGuessed() { return this.#selected !== null; }
  get solution() { return this.#puzzle.solution; }
  get movesRemaining() { return Math.ceil((this.#moves.length - this.#moveIndex) / 2); }
  get hasProgress() { return this.#moveIndex > 0 && !this.isSolved; }
  get advancePaused() { return this.#advancePaused; }

  /** The square to outline as a hint, or null. */
  get hintSquare() {
    return this.#hintVisible && !this.isSolved ? this.#moves[this.#moveIndex].from : null;
  }

  get hintSquares() {
    if (!this.#hintVisible || this.isSolved) return [];
    const move = this.#moves[this.#moveIndex];
    return [move.from, move.to];
  }

  get position() {
    return { ...this.#position };
  }

  select(square) {
    if (this.isSolved) return;
    this.#selected = square;
    if (square === this.#moves[this.#moveIndex].to) {
      this.#play(this.#moves[this.#moveIndex++]);
      if (this.#moveIndex < this.#moves.length) {
        this.#play(this.#moves[this.#moveIndex++]);
        this.#selected = null;
        this.#hintVisible = false;
      } else {
        this.#isSolved = true;
        this.#solved.add(this.#index);
        this.#nextTimer = setTimeout(() => this.next(), SOLVED_DELAY);
      }
    }
    this.#changed();
  }

  showHint() {
    this.#hintVisible = true;
    this.#changed();
  }

  pauseAutoAdvance() {
    if (!this.isSolved || this.#advancePaused) return;
    clearTimeout(this.#nextTimer);
    this.#nextTimer = null;
    this.#advancePaused = true;
    this.#changed();
  }

  resumeAutoAdvance() {
    if (!this.isSolved || !this.#advancePaused) return;
    this.#advancePaused = false;
    this.#nextTimer = setTimeout(() => this.next(), SOLVED_DELAY);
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
    clearTimeout(this.#nextTimer);
    this.#nextTimer = null;
    this.#index = index;
    this.#selected = null;
    this.#hintVisible = false;
    this.#position = { ...this.#puzzle.pieces };
    this.#moveIndex = 0;
    this.#isSolved = false;
    this.#advancePaused = false;
    this.#storage.set(STORAGE_KEY, this.#index);
    this.#changed();
  }

  #play({ from, to }) {
    this.#position[to] = this.#position[from];
    delete this.#position[from];
  }

  get #puzzle() {
    return this.#puzzles[this.#index];
  }

  get #moves() {
    return [this.#puzzle, ...(this.#puzzle.continuation ?? [])];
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
