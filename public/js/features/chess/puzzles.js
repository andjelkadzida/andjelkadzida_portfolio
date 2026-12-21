/**
 * The player moves the white pieces, which the board draws in the theme's
 * accent colour, so visible text says "your" and "opponent" instead of White
 * and Black. Squares are numbered 0 to 63 from a8 (top left) to h1
 * (bottom right). Multi-move puzzles include the forced Black reply followed
 * by the next White move in `continuation`.
 */
export const PUZZLES = Object.freeze([
  { difficulty: 'easy', pieces: { 6: '♚', 13: '♟', 14: '♟', 15: '♟', 62: '♔', 56: '♖' }, from: 56, to: 0, solution: 'Ra8#: the rook controls the back rank, while the opponent’s pawns block the king’s escape.' },
  { difficulty: 'hard', pieces: { 7: '♚', 6: '♜', 14: '♟', 15: '♟', 30: '♘', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#: the knight checks the king, whose own rook and pawns block every escape square. This is a smothered mate.' },
  { difficulty: 'easy', pieces: { 7: '♚', 8: '♖', 57: '♖', 60: '♔' }, from: 57, to: 1, solution: 'Rb8#: one rook checks along the eighth rank; the other controls the seventh rank, leaving the king no escape.' },
  { difficulty: 'easy', pieces: { 6: '♚', 13: '♟', 15: '♟', 22: '♟', 21: '♗', 23: '♕', 62: '♔' }, from: 23, to: 14, solution: 'Qg7#: the queen checks and covers the escape squares; the bishop protects the queen from capture.' },
  { difficulty: 'hard', pieces: { 7: '♚', 21: '♘', 62: '♖', 56: '♔' }, from: 62, to: 6, solution: 'Rg8#: the rook checks and covers g7, while the knight protects the rook and controls h7. This is an Arabian mate.' },
  { difficulty: 'medium', pieces: { 7: '♚', 6: '♝', 15: '♟', 23: '♔', 22: '♙' }, from: 22, to: 14, solution: 'g7#: the pawn checks h8, your king protects it, and the opponent’s own pieces block the remaining escapes.' },
  { difficulty: 'easy', pieces: { 7: '♚', 21: '♔', 30: '♕' }, from: 30, to: 14, solution: 'Qg7#: the queen checks and covers the king’s escape squares, while your king protects the queen.' },
  { difficulty: 'hard', pieces: { 7: '♚', 21: '♔', 34: '♗', 62: '♖' }, from: 62, to: 63, solution: 'Rh1#: the rook checks along the h-file; the bishop controls g8 and your king controls g7.' },
  { difficulty: 'medium', pieces: { 6: '♚', 13: '♟', 15: '♟', 21: '♗', 23: '♕', 62: '♔' }, from: 23, to: 14, solution: 'Qg7#: the queen attacks g7 and receives protection from the bishop.' },
  { difficulty: 'hard', pieces: { 7: '♚', 6: '♜', 14: '♟', 15: '♟', 22: '♗', 30: '♘', 62: '♔' }, from: 30, to: 13, solution: 'Nf7#: the knight mate is supported by the bishop, while the opponent’s own pieces block the king.' },
  { difficulty: 'easy', pieces: { 32: '♚', 34: '♔', 36: '♕' }, from: 36, to: 0, solution: 'Qa8#: the queen checks along the a-file while the king covers the escape squares on the b-file.' },
  { difficulty: 'easy', pieces: { 37: '♔', 39: '♚', 48: '♖' }, from: 48, to: 55, solution: 'Rh2#: the rook checks along the h-file and the king controls the neighboring g-file squares.' },
  { difficulty: 'easy', pieces: { 0: '♚', 13: '♖', 17: '♔' }, from: 13, to: 5, solution: 'Rf8#: the rook checks along the back rank while the king covers a7 and b7.' },
  { difficulty: 'medium', pieces: { 12: '♗', 43: '♗', 52: '♔', 58: '♚' }, from: 12, to: 40, solution: 'Ba3#: the bishops and king combine to cover every escape square.' },
  { difficulty: 'hard', pieces: { 34: '♗', 43: '♘', 44: '♔', 59: '♚' }, from: 34, to: 41, solution: 'Bb3#: the bishop checks along the diagonal, with the knight and king covering the escapes.' },
  { difficulty: 'medium', pieces: { 8: '♚', 10: '♔', 29: '♖', 46: '♜' }, from: 29, to: 24, solution: 'Ra5#: the rook checks along the a-file while the king controls the b-file escapes.' },
  { difficulty: 'hard', pieces: { 11: '♘', 15: '♚', 20: '♟', 22: '♖', 31: '♔' }, from: 11, to: 21, continuation: [{ from: 15, to: 7 }, { from: 22, to: 6 }], solution: 'Nf6+ Kh8 Rg8#: the knight forces the king into the corner, then protects the rook on g8.' },
  { difficulty: 'medium', pieces: { 37: '♔', 39: '♚', 50: '♜', 62: '♖' }, from: 62, to: 63, continuation: [{ from: 50, to: 55 }, { from: 63, to: 55 }], solution: 'Rh1+ Rh2 Rxh2#: your opponent must block the check, but the rook can capture the blocker with mate.' },
  { difficulty: 'hard', pieces: { 40: '♔', 44: '♗', 57: '♚', 63: '♗' }, from: 63, to: 36, continuation: [{ from: 57, to: 56 }, { from: 44, to: 35 }], solution: 'Be4+ Ka1 Bd4#: the bishops work together to trap the king in the corner.' },
  { difficulty: 'hard', pieces: { 35: '♘', 54: '♗', 56: '♚', 58: '♔' }, from: 35, to: 50, continuation: [{ from: 56, to: 48 }, { from: 54, to: 27 }], solution: 'Nc2+ Ka2 Bd5#: the knight forces the king forward, then the bishop delivers mate.' },
  { difficulty: 'hard', pieces: { 32: '♟', 40: '♚', 42: '♘', 46: '♖', 58: '♔' }, from: 42, to: 27, continuation: [{ from: 40, to: 48 }, { from: 27, to: 33 }, { from: 48, to: 56 }, { from: 46, to: 40 }], solution: 'Nd5+ Ka2 Nb4+ Ka1 Ra3#: the knight drives the king into the corner before the rook mates.' },
  { difficulty: 'hard', pieces: { 5: '♚', 22: '♔', 43: '♕', 60: '♜' }, from: 43, to: 3, continuation: [{ from: 60, to: 4 }, { from: 3, to: 21 }, { from: 5, to: 6 }, { from: 21, to: 14 }], solution: 'Qd8+ Re8 Qf6+ Kg8 Qg7#: after your opponent blocks the first check, the queen and king finish the attack.' },
]);

export const PIECE_NAMES = Object.freeze({
  '♚': 'opponent’s king',
  '♟': 'opponent’s pawn',
  '♜': 'opponent’s rook',
  '♝': 'opponent’s bishop',
  '♔': 'your king',
  '♕': 'your queen',
  '♖': 'your rook',
  '♗': 'your bishop',
  '♘': 'your knight',
  '♙': 'your pawn',
});
