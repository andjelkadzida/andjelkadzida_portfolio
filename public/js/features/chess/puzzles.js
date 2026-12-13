/**
 * Mate-in-one puzzles, white to move. Squares are numbered 0 to 63 from a8
 * (top left) to h1 (bottom right). `from` is the piece that moves, `to` is
 * the only square that gives mate.
 */
export const PUZZLES = Object.freeze([
  { difficulty: 'easy', pieces: { 6: '♚', 13: '♟', 14: '♟', 15: '♟', 62: '♔', 56: '♖' }, from: 56, to: 0, solution: 'Ra8#: the rook controls the back rank, while Black’s pawns block the king’s escape.' },
  { difficulty: 'hard', pieces: { 7: '♚', 6: '♜', 14: '♟', 15: '♟', 30: '♘', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#: the knight checks the king, whose own rook and pawns block every escape square. This is a smothered mate.' },
  { difficulty: 'easy', pieces: { 7: '♚', 8: '♖', 57: '♖', 60: '♔' }, from: 57, to: 1, solution: 'Rb8#: one rook checks along the eighth rank; the other controls the seventh rank, leaving the king no escape.' },
  { difficulty: 'easy', pieces: { 6: '♚', 13: '♟', 15: '♟', 22: '♟', 21: '♗', 23: '♕', 62: '♔' }, from: 23, to: 14, solution: 'Qg7#: the queen checks and covers the escape squares; the bishop protects the queen from capture.' },
  { difficulty: 'hard', pieces: { 7: '♚', 21: '♘', 62: '♖', 56: '♔' }, from: 62, to: 6, solution: 'Rg8#: the rook checks and covers g7, while the knight protects the rook and controls h7. This is an Arabian mate.' },
  { difficulty: 'medium', pieces: { 7: '♚', 6: '♝', 15: '♟', 23: '♔', 22: '♙' }, from: 22, to: 14, solution: 'g7#: the pawn checks h8, the white king protects it, and Black’s own pieces block the remaining escapes.' },
  { difficulty: 'easy', pieces: { 7: '♚', 21: '♔', 30: '♕' }, from: 30, to: 14, solution: 'Qg7#: the queen checks and covers the king’s escape squares, while the white king protects the queen.' },
  { difficulty: 'hard', pieces: { 7: '♚', 21: '♔', 34: '♗', 62: '♖' }, from: 62, to: 63, solution: 'Rh1#: the rook checks along the h-file; the bishop controls g8 and the white king controls g7.' },
  { difficulty: 'easy', pieces: { 6: '♚', 14: '♟', 15: '♟', 54: '♕', 62: '♔' }, from: 54, to: 14, solution: 'Qg7#: the queen delivers the back-rank mate with the pawns restricting Black’s king.' },
  { difficulty: 'medium', pieces: { 7: '♚', 14: '♟', 15: '♟', 29: '♘', 62: '♔' }, from: 29, to: 23, solution: 'Nh6#: the knight checks h6 while the white king and pawns control the remaining escape routes.' },
  { difficulty: 'medium', pieces: { 7: '♚', 6: '♜', 15: '♟', 22: '♗', 62: '♔' }, from: 22, to: 14, solution: 'Bg7#: the bishop closes the escape square and joins the king in covering the mating net.' },
  { difficulty: 'hard', pieces: { 7: '♚', 14: '♟', 15: '♟', 30: '♘', 38: '♗', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#: a classic smothered mate, with the bishop and pawns sealing every escape.' },
  { difficulty: 'easy', pieces: { 7: '♚', 8: '♜', 9: '♟', 57: '♕', 60: '♔' }, from: 57, to: 1, solution: 'Qb8#: the queen checks across the back rank while the king and rook restrict Black’s defense.' },
  { difficulty: 'medium', pieces: { 6: '♚', 13: '♟', 15: '♟', 21: '♗', 23: '♕', 62: '♔' }, from: 23, to: 14, solution: 'Qg7#: the queen attacks g7 and receives protection from the bishop.' },
  { difficulty: 'hard', pieces: { 7: '♚', 6: '♜', 15: '♟', 21: '♘', 34: '♗', 62: '♖' }, from: 62, to: 6, solution: 'Rg8#: the rook and bishop form a decisive mating net around the cornered king.' },
  { difficulty: 'easy', pieces: { 7: '♚', 15: '♟', 23: '♙', 54: '♕', 62: '♔' }, from: 54, to: 14, solution: 'Qg7#: the queen finds the open file to the king, while the pawn and king control the escapes.' },
  { difficulty: 'medium', pieces: { 6: '♚', 14: '♟', 15: '♟', 28: '♖', 62: '♔' }, from: 28, to: 5, solution: 'Rf7#: the rook crosses the rank to check the king and deny every flight square.' },
  { difficulty: 'hard', pieces: { 7: '♚', 6: '♜', 14: '♟', 15: '♟', 22: '♗', 30: '♘', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#: the knight mate is supported by the bishop, while Black’s own pieces block the king.' },
  { difficulty: 'medium', pieces: { 7: '♚', 13: '♟', 15: '♟', 29: '♕', 62: '♔' }, from: 29, to: 14, solution: 'Qf7#: the queen checks on f7 and is protected by the white king’s neighboring control.' },
  { difficulty: 'hard', pieces: { 7: '♚', 6: '♜', 15: '♟', 21: '♘', 23: '♔', 22: '♙' }, from: 22, to: 14, solution: 'g7#: the pawn mate opens the king’s line and closes the only remaining escape squares.' },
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
