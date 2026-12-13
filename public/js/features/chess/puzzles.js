/**
 * Mate-in-one puzzles, white to move. Squares are numbered 0 to 63 from a8
 * (top left) to h1 (bottom right). `from` is the piece that moves, `to` is
 * the only square that gives mate.
 */
export const PUZZLES = Object.freeze([
  { difficulty: 'easy', pieces: { 6: '♚', 13: '♟', 14: '♟', 15: '♟', 62: '♔', 56: '♖' }, from: 56, to: 0, solution: 'Ra8#: the rook controls the back rank, while Black’s pawns block the king’s escape.' },
  { difficulty: 'challenge', pieces: { 7: '♚', 6: '♜', 14: '♟', 15: '♟', 30: '♘', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#: the knight checks the king, whose own rook and pawns block every escape square. This is a smothered mate.' },
  { difficulty: 'easy', pieces: { 7: '♚', 8: '♖', 57: '♖', 60: '♔' }, from: 57, to: 1, solution: 'Rb8#: one rook checks along the eighth rank; the other controls the seventh rank, leaving the king no escape.' },
  { difficulty: 'easy', pieces: { 6: '♚', 13: '♟', 15: '♟', 22: '♟', 21: '♗', 23: '♕', 62: '♔' }, from: 23, to: 14, solution: 'Qg7#: the queen checks and covers the escape squares; the bishop protects the queen from capture.' },
  { difficulty: 'challenge', pieces: { 7: '♚', 21: '♘', 62: '♖', 56: '♔' }, from: 62, to: 6, solution: 'Rg8#: the rook checks and covers g7, while the knight protects the rook and controls h7. This is an Arabian mate.' },
  { difficulty: 'challenge', pieces: { 7: '♚', 6: '♝', 15: '♟', 23: '♔', 22: '♙' }, from: 22, to: 14, solution: 'g7#: the pawn checks h8, the white king protects it, and Black’s own pieces block the remaining escapes.' },
  { difficulty: 'easy', pieces: { 7: '♚', 21: '♔', 30: '♕' }, from: 30, to: 14, solution: 'Qg7#: the queen checks and covers the king’s escape squares, while the white king protects the queen.' },
  { difficulty: 'challenge', pieces: { 7: '♚', 21: '♔', 34: '♗', 62: '♖' }, from: 62, to: 63, solution: 'Rh1#: the rook checks along the h-file; the bishop controls g8 and the white king controls g7.' },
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
