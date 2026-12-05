export function shiftLine(board, { axis, line, direction }) {
  const size = Math.sqrt(board.length);
  const next = [...board];
  const index = position => axis === 'row' ? line * size + position : position * size + line;

  for (let position = 0; position < size; position++) {
    const destination = (position + direction + size) % size;
    next[index(destination)] = board[index(position)];
  }
  return next;
}

export function sameBoard(board, target) {
  return board.every((tile, index) => tile === target[index]);
}

const row = (line, direction = 1) => ({ axis: 'row', line, direction });
const column = (line, direction = 1) => ({ axis: 'column', line, direction });

const smallTarget = ['circle', 'triangle', 'square', 'diamond'];
const largeTarget = ['circle', 'triangle', 'diamond', 'diamond', 'circle', 'triangle', 'triangle', 'diamond', 'circle'];

function makePuzzles(target, scrambles) {
  return scrambles.map(scramble => ({
    target,
    board: scramble.reduce(shiftLine, target),
    solution: [...scramble].reverse().map(move => ({ ...move, direction: target.length === 4 ? 1 : -move.direction })),
  }));
}

const beginner = makePuzzles(smallTarget, [
  [row(0)],
  [row(1), column(0)],
  [column(1), row(0)],
]);
const intermediate = makePuzzles(largeTarget, [
  [row(0), column(1)],
  [column(0, -1), row(2), column(2)],
  [row(1, -1), column(0), row(0), column(2, -1)],
]);
const advanced = makePuzzles(largeTarget, [
  [column(2, -1), row(0), column(0)],
  [row(0, -1), column(2), row(2, -1), column(0)],
  [row(1), column(1, -1), row(2, -1), column(2), row(0, -1)],
]);

export function getCubePuzzles(age) {
  if (age === '10+') return advanced;
  if (age === '7–9') return intermediate;
  return beginner;
}

export function getCubeClue(board, puzzle) {
  let current = puzzle.board;
  for (const move of puzzle.solution) {
    if (sameBoard(board, current)) return move;
    current = shiftLine(current, move);
  }
  return null;
}
