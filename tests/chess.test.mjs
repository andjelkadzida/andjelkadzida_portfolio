import assert from 'node:assert/strict';
import test from 'node:test';
import { ChessGame } from '../public/js/features/chess/ChessGame.js';
import { PUZZLES } from '../public/js/features/chess/puzzles.js';

const puzzles = [
  { difficulty: 'easy', pieces: { 0: '♖' }, from: 0, to: 1, solution: 'First mate' },
  { difficulty: 'easy', pieces: { 2: '♖' }, from: 2, to: 3, solution: 'Second mate' },
  { difficulty: 'hard', pieces: { 4: '♖' }, from: 4, to: 5, solution: 'Third mate' },
];

function createGame() {
  const storage = { get: () => null, set: () => {} };
  const bus = { emit: () => {} };
  return new ChessGame({ puzzles, storage, bus, random: () => 0 });
}

test('a solved puzzle shows the move before automatically advancing', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const game = createGame();

  game.select(7);
  assert.equal(game.isSolved, false);
  assert.equal(game.hasGuessed, true);
  game.select(1);
  assert.equal(game.isSolved, true);
  assert.equal(game.position[1], '♖');
  assert.equal(game.solution, 'First mate');
  assert.equal(game.solvedCount, 1);
  t.mock.timers.tick(4999);
  assert.equal(game.number, 1);
  t.mock.timers.tick(1);
  assert.equal(game.number, 2);
  assert.equal(game.isSolved, false);
  assert.equal(game.hasGuessed, false);
  assert.equal(game.solvedCount, 1);
});

test('manual navigation cancels a pending advance', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const game = createGame();
  game.select(1);
  game.next();
  t.mock.timers.tick(5000);
  assert.equal(game.number, 2);
  assert.equal(game.position[2], '♖');
});

test('pausing and resuming the solved countdown prevents or restarts auto-advance', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const game = createGame();
  game.select(1);
  t.mock.timers.tick(2000);
  game.pauseAutoAdvance();
  t.mock.timers.tick(5000);
  assert.equal(game.number, 1);
  assert.equal(game.advancePaused, true);
  game.resumeAutoAdvance();
  assert.equal(game.advancePaused, false);
  t.mock.timers.tick(5000);
  assert.equal(game.number, 2);
});

test('changing difficulty cancels a pending advance and respects the filter', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const game = createGame();
  game.select(1);
  t.mock.timers.tick(1000);
  game.setDifficulty('hard');
  game.select(5);
  t.mock.timers.tick(4000);
  assert.equal(game.number, 1);
  assert.equal(game.total, 1);
  assert.equal(game.isSolved, true);
  assert.equal(game.solvedCount, 1);
  t.mock.timers.tick(1000);
  assert.equal(game.isSolved, false);
  assert.equal(game.position[4], '♖');
});

test('a multi-move puzzle plays the reply and waits for the final move', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const multiMove = {
    difficulty: 'hard', pieces: { 0: '♖', 2: '♚' }, from: 0, to: 1,
    continuation: [{ from: 2, to: 3 }, { from: 1, to: 3 }], solution: 'Mate',
  };
  const storage = { get: () => null, set: () => {} };
  const game = new ChessGame({ puzzles: [multiMove, puzzles[0]], storage, bus: { emit: () => {} }, random: () => 0 });

  assert.equal(game.movesRemaining, 2);
  game.select(1);
  assert.equal(game.isSolved, false);
  assert.equal(game.hasProgress, true);
  assert.equal(game.movesRemaining, 1);
  assert.equal(game.position[1], '♖');
  assert.equal(game.position[3], '♚');
  game.showHint();
  assert.equal(game.hintSquare, 1);
  assert.deepEqual(game.hintSquares, [1, 3]);
  t.mock.timers.tick(5000);
  assert.equal(game.number, 1);
  game.select(3);
  assert.equal(game.isSolved, true);
  assert.equal(game.position[3], '♖');
  assert.equal(game.solvedCount, 1);
  t.mock.timers.tick(5000);
  assert.equal(game.number, 2);
});

test('a three-move puzzle advances through both forced replies', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const game = new ChessGame({
    puzzles: [PUZZLES.find((puzzle) => puzzle.continuation?.length === 4), puzzles[0]],
    storage: { get: () => null, set: () => {} }, bus: { emit: () => {} }, random: () => 0,
  });
  assert.equal(game.movesRemaining, 3);
  game.select(27);
  assert.equal(game.movesRemaining, 2);
  assert.equal(game.position[48], '♚');
  game.select(33);
  assert.equal(game.movesRemaining, 1);
  assert.equal(game.position[56], '♚');
  game.select(40);
  assert.equal(game.isSolved, true);
  assert.equal(game.position[40], '♖');
  t.mock.timers.tick(5000);
  assert.equal(game.number, 2);
});
