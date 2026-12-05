import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCubeClue, getCubePuzzles, shiftLine } from './cubeShift.js';

test('shifts a single line with wraparound in either direction', () => {
  const board = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  assert.deepEqual(shiftLine(board, { axis: 'row', line: 1, direction: 1 }), [1, 2, 3, 6, 4, 5, 7, 8, 9]);
  assert.deepEqual(shiftLine(board, { axis: 'column', line: 0, direction: -1 }), [4, 2, 3, 7, 5, 6, 1, 8, 9]);
  assert.deepEqual(board, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('every difficulty starts scrambled and can be restored with the clues', () => {
  for (const age of ['All ages', '4–6', '7–9', '10+']) {
    for (const puzzle of getCubePuzzles(age)) {
      let board = puzzle.board;
      assert.notDeepEqual(board, puzzle.target);
      for (let move = 0; move < puzzle.solution.length; move++) {
        const clue = getCubeClue(board, puzzle);
        assert.ok(clue, `Missing clue at difficulty ${age}, shift ${move + 1}`);
        board = shiftLine(board, clue);
      }
      assert.deepEqual(board, puzzle.target);
      assert.equal(getCubeClue(board, puzzle), null);
    }
  }
});
