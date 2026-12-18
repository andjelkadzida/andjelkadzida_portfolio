import { EVENTS } from '../../core/EventBus.js';
import { createElement } from '../../utils/dom.js';

const FILES = 'abcdefgh';
const SQUARES = 64;
// Forces the text glyph where a platform would draw a chess piece as emoji.
const TEXT_PRESENTATION = '︎';
const WRONG = 'Not that one. Try another square.';

/** Draws a ChessGame and turns clicks into calls on it. */
export class ChessBoardView {
  #game;
  #pieceNames;
  #title;
  #message;
  #board;
  #tally;
  #hintButton;
  #advanceButton;

  constructor(container, { game, bus, pieceNames }) {
    this.#game = game;
    this.#pieceNames = pieceNames;
    container.querySelector('[data-chess-ui]').hidden = false;
    container.querySelector('[data-chess-fallback]').hidden = true;
    this.#title = container.querySelector('[data-chess-title]');
    this.#message = container.querySelector('[data-chess-message]');
    this.#board = container.querySelector('[data-chess-board]');
    this.#tally = container.querySelector('[data-chess-tally]');
    this.#hintButton = container.querySelector('[data-chess-hint]');
    this.#advanceButton = container.querySelector('[data-chess-advance]');

    this.#hintButton.addEventListener('click', () => game.showHint());
    container.querySelector('[data-chess-next]').addEventListener('click', () => game.next());
    this.#advanceButton.addEventListener('click', (event) => {
      if (game.advancePaused) game.resumeAutoAdvance();
      else game.pauseAutoAdvance();
      event.currentTarget.focus({ preventScroll: true });
    });
    container.querySelector('[data-chess-difficulty]').addEventListener('change', (event) => {
      game.setDifficulty(event.target.value);
    });
    // One listener for all 64 squares.
    this.#board.addEventListener('click', (event) => {
      const square = event.target.closest('[data-square]');
      if (square) {
        const index = Number(square.dataset.square);
        game.select(index);
        this.#board.querySelector(`[data-square="${index}"]`).focus({ preventScroll: true });
      }
    });

    bus.on(EVENTS.CHESS_CHANGED, () => this.render());
    this.render();
  }

  render() {
    const game = this.#game;
    const position = game.position;
    const focusedSquare = this.#board.contains(document.activeElement)
      ? document.activeElement.dataset.square : null;
    const squares = Array.from({ length: SQUARES }, (_, index) => this.#renderSquare(index, position[index]));

    this.#board.replaceChildren(...squares);
    if (focusedSquare !== null) {
      this.#board.querySelector(`[data-square="${focusedSquare}"]`).focus({ preventScroll: true });
    }
    this.#title.textContent = `Chess [${game.number}/${game.total}]`;
    const prompt = `${game.hasProgress ? 'Correct! Black replied. ' : ''}White to move, mate in ${game.movesRemaining} ${game.movesRemaining === 1 ? 'move' : 'moves'}. Tap the destination square.`;
    this.#message.textContent = game.isSolved
      ? `Solved! ${game.solution} Next puzzle in 5 seconds.`
      : game.hasGuessed ? WRONG : prompt;
    this.#tally.textContent = `Solved this session: ${game.solvedCount}/${game.total}`;
    this.#hintButton.hidden = game.isSolved;
    this.#advanceButton.hidden = !game.isSolved;
    this.#advanceButton.textContent = game.advancePaused ? 'Resume auto-advance' : 'Pause auto-advance';
    this.#advanceButton.setAttribute('aria-pressed', String(game.advancePaused));
  }

  #renderSquare(index, piece) {
    const row = Math.floor(index / 8);
    const column = index % 8;
    const game = this.#game;

    const classes = ['chess__square'];
    if ((row + column) % 2 === 1) classes.push('chess__square--dark');
    if (piece && '♔♕♖♗♘♙'.includes(piece)) classes.push('chess__square--white-piece');
    if (game.selected === index) classes.push(game.isSolved ? 'chess__square--correct' : 'chess__square--wrong');
    if (game.hintSquares.includes(index)) classes.push('chess__square--hint');

    const name = FILES[column] + (8 - row);
    return createElement('button', {
      className: classes.join(' '),
      text: piece ? piece + TEXT_PRESENTATION : '',
      attrs: {
        type: 'button',
        'data-square': String(index),
        ...(column === 0 ? { 'data-rank': String(8 - row) } : {}),
        ...(row === 7 ? { 'data-file': FILES[column] } : {}),
        'aria-label': piece ? `${name}, ${this.#pieceNames[piece]}` : name,
      },
    });
  }
}
