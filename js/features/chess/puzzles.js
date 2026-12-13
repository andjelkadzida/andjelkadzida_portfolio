/**
 * Mate-in-one puzzles, white to move. Squares are numbered 0 to 63 from a8
 * (top left) to h1 (bottom right). `from` is the piece that moves, `to` is
 * the only square that gives mate.
 */
export const PUZZLES = Object.freeze([
  { pieces: { 6: '♚', 13: '♟', 14: '♟', 15: '♟', 62: '♔', 56: '♖' }, from: 56, to: 0, solution: 'Ra8#, a back-rank mate. Nice one.' },
  { pieces: { 7: '♚', 6: '♜', 14: '♟', 15: '♟', 30: '♘', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#, a smothered mate. Well played.' },
  { pieces: { 7: '♚', 8: '♖', 57: '♖', 60: '♔' }, from: 57, to: 1, solution: 'Rb8#, a ladder mate with two rooks. Clean.' },
  { pieces: { 6: '♚', 13: '♟', 15: '♟', 22: '♟', 21: '♗', 23: '♕', 62: '♔' }, from: 23, to: 14, solution: 'Qg7#, the queen backed by the bishop. Sharp.' },
  { pieces: { 7: '♚', 21: '♘', 62: '♖', 56: '♔' }, from: 62, to: 6, solution: 'Rg8#, the Arabian mate. Lovely.' },
  { pieces: { 7: '♚', 6: '♝', 15: '♟', 23: '♔', 22: '♙' }, from: 22, to: 14, solution: 'g7#, mate with a pawn. The best kind.' },
]);

export const PIECE_NAMES = Object.freeze({
  '♚': 'black king',
  '♟': 'black pawn',
  '♜': 'black rook',
  '♝': 'black bishop',
  '♔': 'white king',
  '♕': 'white queen',
  '♖': 'white rook',
  '♗': 'white bishop',
  '♘': 'white knight',
  '♙': 'white pawn',
});
