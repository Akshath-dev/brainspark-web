const littleRounds = [
  ['left', 'right', 'clap'],
  ['right', 'left', 'right', 'clap'],
  ['left', 'clap', 'left', 'right', 'clap'],
];

const roundsByAge = {
  '7–9': [
    ['left', 'clap', 'right', 'clap'],
    ['right', 'left', 'clap', 'left', 'right'],
    ['right', 'clap', 'right', 'left', 'clap', 'left'],
  ],
  '10+': [
    ['left', 'right', 'clap', 'clap', 'right'],
    ['clap', 'left', 'right', 'left', 'clap', 'right'],
    ['right', 'left', 'right', 'clap', 'left', 'clap', 'right'],
  ],
};

export function getRhythmRounds(age) {
  return roundsByAge[age] ?? littleRounds;
}

export function echoRhythmBeat(pattern, position, move) {
  if (move !== pattern[position]) return { position, outcome: 'retry' };
  const nextPosition = position + 1;
  return { position: nextPosition, outcome: nextPosition === pattern.length ? 'complete' : 'continue' };
}
