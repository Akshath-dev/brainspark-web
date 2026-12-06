import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Lightbulb, Star } from 'lucide-react';
import Dialog from './Dialog';
import { ActivityArt, Spark, StarShape } from './Illustrations';
import CubeShiftGame from './CubeShiftGame';
import RhythmRelayGame from './RhythmRelayGame';

const symbols = [
  { icon: '🌻', name: 'sunflower' }, { icon: '🐝', name: 'bee' }, { icon: '🍓', name: 'strawberry' },
  { icon: '🦋', name: 'butterfly' }, { icon: '🍀', name: 'clover' }, { icon: '🌈', name: 'rainbow' },
];

function makeDeck(pairs) {
  const deck = [...symbols.slice(0, pairs), ...symbols.slice(0, pairs)].map((symbol, id) => ({ ...symbol, id }));
  for (let index = deck.length - 1; index > 0; index--) {
    const target = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[target]] = [deck[target], deck[index]];
  }
  return deck;
}

function MemoryGame({ age, onComplete }) {
  const pairs = age === '10+' ? 6 : age === '7–9' ? 4 : 3;
  const [deck] = useState(() => makeDeck(pairs));
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [turns, setTurns] = useState(0);
  const [feedback, setFeedback] = useState('Choose two cards. What can you remember?');
  const firstCard = useRef(null);
  useEffect(() => { firstCard.current?.focus(); }, []);
  useEffect(() => {
    if (selected.length !== 2) return;
    const timer = setTimeout(() => { setSelected([]); setFeedback('Have another go. Every look is a clue!'); }, 1100);
    return () => clearTimeout(timer);
  }, [selected]);
  const choose = (index) => {
    if (selected.length === 2 || matched.includes(index) || selected.includes(index)) return;
    if (selected.length === 0) { setSelected([index]); setFeedback('Now find its matching friend.'); return; }
    setTurns(value => value + 1);
    if (deck[selected[0]].name === deck[index].name) {
      const next = [...matched, selected[0], index];
      setMatched(next);
      setSelected([]);
      setFeedback('A lovely match! Keep exploring.');
      if (next.length === deck.length) onComplete();
    } else { setSelected([selected[0], index]); setFeedback('Two different friends. Remember where they live!'); }
  };
  return <>
    <div className="bs-game-stats"><span>{matched.length / 2} / {pairs} pairs found</span><span>{turns} turns · no timer</span></div>
    <div className={`bs-memory-grid ${pairs === 3 ? 'bs-memory-small' : ''}`}>
      {deck.map((card, index) => {
        const open = selected.includes(index) || matched.includes(index);
        return <button key={card.id} className={`bs-memory-card ${open ? 'is-open' : ''} ${matched.includes(index) ? 'is-matched' : ''}`} ref={index === 0 ? firstCard : undefined} onClick={() => choose(index)} aria-disabled={matched.includes(index) || selected.includes(index) || selected.length === 2} aria-label={`Card ${index + 1}${open ? `: ${card.name}` : ': face down'}${matched.includes(index) ? ', matched' : ''}`}>
          <span aria-hidden="true">{open ? card.icon : <StarShape color="#FFF5D5"/>}</span>
        </button>;
      })}
    </div>
    <p className="bs-game-feedback" role="status">{feedback}</p>
  </>;
}

const shapes = { circle: { name: 'coral circle', color: '#EF7D66' }, triangle: { name: 'green triangle', color: '#72B99B' }, square: { name: 'purple square', color: '#AB85E8' }, star: { name: 'yellow star', color: '#FFCC57' } };
function Shape({ type }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true">
    {type === 'circle' && <circle cx="32" cy="32" r="22" fill={shapes[type].color}/>}
    {type === 'triangle' && <path d="M32 8L58 54H6Z" fill={shapes[type].color} strokeLinejoin="round"/>}
    {type === 'square' && <rect x="10" y="10" width="44" height="44" rx="6" fill={shapes[type].color}/>}
    {type === 'star' && <path d="M32 5L41 23L61 26L46 41L50 61L32 51L14 61L18 41L3 26L23 23Z" fill={shapes[type].color}/>}
  </svg>;
}
const patternRounds = {
  little: [
    { sequence: ['circle', 'triangle', 'circle', 'triangle', 'circle'], answer: 'triangle', hint: 'Circle, triangle. Circle, triangle. The two friends take turns.' },
    { sequence: ['star', 'square', 'star', 'square', 'star'], answer: 'square', hint: 'Star and square are taking turns. What comes after a star?' },
    { sequence: ['circle', 'circle', 'star', 'circle', 'circle'], answer: 'star', hint: 'Two circles, then one star. Look for that little group again.' },
  ],
  bigger: [
    { sequence: ['circle', 'triangle', 'square', 'circle', 'triangle'], answer: 'square', hint: 'The group has three shapes: circle, triangle, square.' },
    { sequence: ['star', 'star', 'circle', 'star', 'star'], answer: 'circle', hint: 'Two stars and a circle make one group.' },
    { sequence: ['triangle', 'square', 'square', 'triangle', 'square'], answer: 'square', hint: 'One triangle, then two squares. Try grouping the shapes.' },
  ],
  advanced: [
    { sequence: ['star', 'circle', 'circle', 'star', 'circle', 'circle', 'star'], answer: 'circle', hint: 'Try reading in groups of three: star, circle, circle.' },
    { sequence: ['square', 'triangle', 'triangle', 'star', 'square', 'triangle', 'triangle'], answer: 'star', hint: 'Find the repeating group of four shapes.' },
    { sequence: ['circle', 'square', 'star', 'star', 'circle', 'square', 'star'], answer: 'star', hint: 'Each group ends with two stars.' },
  ],
};
function PatternGame({ age, onComplete }) {
  const rounds = patternRounds[age === '10+' ? 'advanced' : age === '7–9' ? 'bigger' : 'little'];
  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);
  const [hint, setHint] = useState(false);
  const [feedback, setFeedback] = useState('Look at the shapes. Which one comes next?');
  const current = rounds[round];
  const nextButton = useRef(null);
  const firstOption = useRef(null);
  useEffect(() => { (solved ? nextButton : firstOption).current?.focus(); }, [solved, round]);
  const choose = type => {
    if (solved) return;
    if (type === current.answer) { setSolved(true); setFeedback('You spotted it! What a wonderful pattern detective.'); }
    else setFeedback('A good idea! Look for the little group that repeats and try again.');
  };
  const next = () => {
    if (round === rounds.length - 1) { onComplete(); return; }
    setRound(value => value + 1); setSolved(false); setHint(false); setFeedback('New pattern! What do you notice?');
  };
  return <>
    <div className="bs-game-stats"><span>Pattern {round + 1} / {rounds.length}</span><span>Take your time</span></div>
    <div className="bs-pattern-sequence" aria-label="Shape sequence">{current.sequence.map((type, index) => <span key={index} role="img" aria-label={shapes[type].name}><Shape type={type}/></span>)}<span className="bs-pattern-missing" aria-label="Missing shape">{solved ? <Shape type={current.answer}/> : '?'}</span></div>
    <p className="bs-game-prompt">What comes next?</p>
    <div className="bs-pattern-options">{Object.keys(shapes).map(type => <button key={type} ref={type === 'circle' ? firstOption : undefined} aria-label={shapes[type].name} disabled={solved} className={solved && type === current.answer ? 'is-correct' : ''} onClick={() => choose(type)}><Shape type={type}/><span>{type}</span></button>)}</div>
    <p className="bs-game-feedback" role="status">{feedback}</p>
    {solved ? <button ref={nextButton} className="bs-button bs-button-purple" onClick={next}>{round === rounds.length - 1 ? 'Collect my star' : 'Next pattern'}<ArrowRight size={18}/></button> : <button className="bs-text-button" onClick={() => setHint(value => !value)} aria-expanded={hint}><Lightbulb size={18}/>{hint ? 'Hide clue' : 'A little clue, please'}</button>}
    {hint && !solved && <p className="bs-hint">{current.hint}</p>}
  </>;
}

const knightRounds = [
  { start: [2, 2], stars: [[0, 1], [1, 1], [2, 4]] },
  { start: [3, 1], stars: [[1, 2], [3, 3], [0, 0]] },
  { start: [1, 3], stars: [[3, 2], [0, 4], [1, 1]] },
];
function KnightGame({ onComplete }) {
  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);
  const [hint, setHint] = useState(false);
  const [feedback, setFeedback] = useState('Find the star the knight can reach in one L-shaped hop.');
  const current = knightRounds[round];
  const nextButton = useRef(null);
  const firstSquare = useRef(null);
  useEffect(() => { (solved ? nextButton : firstSquare).current?.focus(); }, [solved, round]);
  const legal = (row, col) => {
    const dr = Math.abs(row - current.start[0]); const dc = Math.abs(col - current.start[1]);
    return (dr === 2 && dc === 1) || (dr === 1 && dc === 2);
  };
  const choose = (row, col) => {
    if (solved) return;
    const isStar = current.stars.some(([r, c]) => r === row && c === col);
    if (legal(row, col) && isStar) { setSolved(true); setFeedback('A brilliant hop! Two squares, then one to the side.'); }
    else setFeedback('Try an L-shaped hop: two squares in one direction, then one to the side. Find a star there!');
  };
  const next = () => {
    if (round === knightRounds.length - 1) { onComplete(); return; }
    setRound(value => value + 1); setSolved(false); setHint(false); setFeedback('A new adventure! Which star can our knight reach?');
  };
  return <>
    <div className="bs-game-stats"><span>Adventure {round + 1} / {knightRounds.length}</span><span>A little 5 × 5 practice board</span></div>
    <p className="bs-chess-rule">The knight moves in an <strong>L</strong>: 2 squares, then 1 sideways.</p>
    <div className="bs-chess-board" aria-label="Knight practice board">{Array.from({length: 25}, (_, index) => {
      const row = Math.floor(index / 5); const col = index % 5;
      const knight = current.start[0] === row && current.start[1] === col;
      const isStar = current.stars.some(([r, c]) => r === row && c === col);
      const label = `${String.fromCharCode(97 + col)}${5 - row}`;
      return <button key={index} ref={index === 0 ? firstSquare : undefined} className={`${(row + col)%2 ? 'bs-square-purple' : 'bs-square-cream'} ${hint && legal(row, col) ? 'bs-legal-move' : ''} ${solved && isStar && legal(row, col) ? 'bs-star-found' : ''}`} onClick={() => choose(row, col)} disabled={knight || solved} aria-label={`${label}${knight ? ', knight' : isStar ? ', star' : ', empty'}`}><span className="bs-square-coordinate" aria-hidden="true">{label}</span>{knight ? <span className="bs-knight-piece" aria-hidden="true">♞</span> : isStar ? <StarShape/> : hint && legal(row, col) ? <span className="bs-move-dot"/> : null}</button>;
    })}</div>
    <p className="bs-game-feedback" role="status">{feedback}</p>
    {solved ? <button ref={nextButton} className="bs-button bs-button-purple" onClick={next}>{round === knightRounds.length - 1 ? 'Collect my star' : 'Next adventure'}<ArrowRight size={18}/></button> : <button className="bs-text-button" onClick={() => setHint(value => !value)} aria-pressed={hint}><Lightbulb size={18}/>{hint ? 'Hide possible hops' : 'Show possible hops'}</button>}
  </>;
}

const gameComponents = {
  memory: MemoryGame,
  patterns: PatternGame,
  chess: KnightGame,
  'cube-shift': CubeShiftGame,
  'rhythm-relay': RhythmRelayGame,
};

const difficultyLevels = [
  ['Starter', '4–6'],
  ['Intermediate', '7–9'],
  ['Challenge', '10+'],
];

export default function GameDialog({ game, onClose, onComplete }) {
  const Game = gameComponents[game.id];
  const [difficultyAge, setDifficultyAge] = useState(difficultyLevels[0][1]);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [version, setVersion] = useState(0);
  const awarded = useRef(false);
  const replayButton = useRef(null);
  useEffect(() => { if (won) replayButton.current?.focus(); }, [won]);
  const complete = useCallback(() => {
    if (awarded.current) return;
    awarded.current = true; setWon(true); onComplete(game.id);
  }, [onComplete, game.id]);
  const replay = () => { awarded.current = false; setWon(false); setVersion(value => value + 1); };
  return <Dialog title={game.title} onClose={onClose} wide>
    <div className={`bs-game-content bs-game-${game.id}`}>
      {!started ? <div className="bs-game-intro">
        <div className={`bs-game-intro-art bs-${game.color}`}><ActivityArt type={game.icon}/></div>
        <span className="bs-eyebrow">{game.skill} · {game.age} · {game.minutes}</span>
        <h3>Ready for a little adventure?</h3>
        <p>{game.instructions}</p>
        {game.hasDifficulty && <div className="bs-game-levels" role="group" aria-labelledby="bs-game-level-label">
          <span id="bs-game-level-label">Difficulty</span>
          <div className="bs-pill-picker">
            {difficultyLevels.map(([label, age]) => <button key={label} type="button" aria-pressed={difficultyAge === age} onClick={() => setDifficultyAge(age)}>{label}</button>)}
          </div>
        </div>}
        <button className="bs-button bs-button-purple" onClick={() => setStarted(true)}>Let’s play<ArrowRight size={19}/></button>
        <small>Play at your own pace.</small>
      </div>
      : won ? <div className="bs-game-win" role="status"><StarShape className="bs-win-star"/><Spark className="bs-win-spark"/><h3>Look what you figured out!</h3><p>You’ve collected this game’s star.<br/>Your curiosity deserves a little celebration.</p><div className="bs-game-win-actions"><button ref={replayButton} className="bs-button bs-button-purple" onClick={replay}><RotateCcw size={18}/>Play again</button><button className="bs-button bs-button-white" onClick={onClose}>Choose another game</button></div><small>Stars celebrate play during this visit.</small></div>
      : <Game key={version} age={difficultyAge} onComplete={complete}/>}
      <div className="bs-game-footer"><Star size={15}/><span>A little practice, a little discovery. Every try counts.</span></div>
    </div>
  </Dialog>;
}
