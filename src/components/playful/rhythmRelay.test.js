import assert from 'node:assert/strict';
import test from 'node:test';
import { echoRhythmBeat, getRhythmRounds } from './rhythmRelay.js';

test('a missed beat preserves the correctly echoed prefix', () => {
  const pattern = ['left', 'right', 'clap'];
  assert.deepEqual(echoRhythmBeat(pattern, 1, 'clap'), { position: 1, outcome: 'retry' });
  assert.deepEqual(echoRhythmBeat(pattern, 1, 'right'), { position: 2, outcome: 'continue' });
});

test('repeated beats still require a separate action before completion', () => {
  const pattern = ['right', 'clap', 'clap'];
  assert.deepEqual(echoRhythmBeat(pattern, 1, 'clap'), { position: 2, outcome: 'continue' });
  assert.deepEqual(echoRhythmBeat(pattern, 2, 'clap'), { position: 3, outcome: 'complete' });
});

test('the age groups offer progressively longer patterns', () => {
  const lengthsFor = age => getRhythmRounds(age).map(pattern => pattern.length);
  assert.deepEqual(lengthsFor('All ages'), [3, 4, 5]);
  assert.deepEqual(lengthsFor('4–6'), [3, 4, 5]);
  assert.deepEqual(lengthsFor('7–9'), [4, 5, 6]);
  assert.deepEqual(lengthsFor('10+'), [5, 6, 7]);
});
