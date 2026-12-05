import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Lightbulb, RotateCcw, Undo2 } from 'lucide-react';
import { getCubeClue, getCubePuzzles, sameBoard, shiftLine } from './cubeShift';
import './cubeShift.css';

const symbols = { circle: '●', triangle: '▲', square: '■', diamond: '◆' };
const arrows = { down: ArrowDown, left: ArrowLeft, right: ArrowRight, up: ArrowUp };

function directionName({ axis, direction }) {
  if (axis === 'row') return direction === 1 ? 'right' : 'left';
  return direction === 1 ? 'down' : 'up';
}

function moveLabel(move, size) {
  const positions = move.axis === 'row' ? ['top', 'middle', 'bottom'] : ['left', 'middle', 'right'];
  const position = positions[size === 2 && move.line === 1 ? 2 : move.line];
  return `Shift ${position} ${move.axis} ${directionName(move)}`;
}

function describeBoard(board, size) {
  return Array.from({ length: size }, (_, row) => (
    `Row ${row + 1}: ${board.slice(row * size, (row + 1) * size).join(', ')}.`
  )).join(' ');
}

function Tile({ shape, style }) {
  return <span className={`bs-cube-tile bs-cube-tile-${shape}`} style={style} aria-hidden="true">{symbols[shape]}</span>;
}

export default function CubeShiftGame({ age, onComplete }) {
  const puzzles = getCubePuzzles(age);
  const [round, setRound] = useState(0);
  const [history, setHistory] = useState([]);
  const [showClue, setShowClue] = useState(false);
  const firstArrow = useRef(null);
  const nextButton = useRef(null);
  const puzzle = puzzles[round];
  const board = history.at(-1) ?? puzzle.board;
  const size = Math.sqrt(board.length);
  const solved = sameBoard(board, puzzle.target);
  const clue = showClue && !solved ? getCubeClue(board, puzzle) : null;
  const lastRound = round === puzzles.length - 1;

  useEffect(() => {
    (solved ? nextButton : firstArrow).current?.focus();
  }, [round, solved]);

  function playMove(move) {
    setHistory(previous => [...previous, shiftLine(previous.at(-1) ?? puzzle.board, move)]);
  }

  function undo() {
    setHistory(previous => previous.slice(0, -1));
    if (history.length === 1) firstArrow.current?.focus();
  }

  function restart() {
    setHistory([]);
    firstArrow.current?.focus();
  }

  function nextRound() {
    if (lastRound) {
      onComplete();
      return;
    }
    setRound(round + 1);
    setHistory([]);
    setShowClue(false);
  }

  function renderArrow(axis, line, direction) {
    const move = { axis, line, direction };
    const label = moveLabel(move, size);
    const Arrow = arrows[directionName(move)];
    const outsideLine = direction === 1 ? size + 2 : 1;
    const style = axis === 'row' ? { gridRow: line + 2, gridColumn: outsideLine } : { gridRow: outsideLine, gridColumn: line + 2 };
    const isFirst = axis === 'row' && line === 0 && direction === (size === 2 ? 1 : -1);
    const suggested = clue && label === moveLabel(clue, size);

    return <button key={`${axis}-${line}-${direction}`} type="button" ref={isFirst ? firstArrow : undefined}
      className={`bs-cube-arrow${suggested ? ' is-suggested' : ''}`} style={style}
      aria-label={label} disabled={solved} onClick={() => playMove(move)}>
      <Arrow size={19} aria-hidden="true"/>
    </button>;
  }

  const lines = Array.from({ length: size }, (_, index) => index);
  const directions = size === 2 ? [1] : [-1, 1];
  return <div className="bs-cube-shift" style={{ '--bs-cube-size': size }}>
    <div className="bs-game-stats"><span>Puzzle {round + 1} / {puzzles.length}</span><span>{history.length} {history.length === 1 ? 'shift' : 'shifts'}</span></div>
    <p className="bs-cube-rules">Tap an arrow to slide a row or column. Tiles wrap around to the other side.</p>

    <div className="bs-cube-stage">
      <section className="bs-cube-target" aria-label="Target board">
        <h3>Match this</h3>
        <div className="bs-cube-target-board">{puzzle.target.map((shape, index) => <Tile key={index} shape={shape}/>)}</div>
        <p className="sr-only">{describeBoard(puzzle.target, size)}</p>
      </section>

      <section className="bs-cube-play" aria-label="Your board and shift controls">
        <h3>Your board</h3>
        <div className={`bs-cube-board${size === 2 ? ' bs-cube-board-small' : ''}`}>
          {board.map((shape, index) => <Tile key={index} shape={shape} style={{ gridRow: Math.floor(index / size) + 2, gridColumn: index % size + 2 }}/>)}
          {lines.flatMap(line => directions.map(direction => renderArrow('row', line, direction)))}
          {lines.flatMap(line => directions.map(direction => renderArrow('column', line, direction)))}
        </div>
      </section>
    </div>

    <p className="bs-game-feedback" role="status">
      {solved ? 'You matched every tile!' : history.length ? 'Compare your board with the target.' : 'Where could you move a tile to make a match?'}
      <span className="sr-only"> Your board. {describeBoard(board, size)}</span>
    </p>
    {solved ? <button ref={nextButton} type="button" className="bs-button bs-button-purple" onClick={nextRound}>
      {lastRound ? 'Collect my star' : 'Next puzzle'}<ArrowRight size={18} aria-hidden="true"/>
    </button> : <div className="bs-cube-tools">
      <button type="button" className="bs-text-button" onClick={undo} disabled={!history.length}><Undo2 size={17} aria-hidden="true"/>Undo</button>
      <button type="button" className="bs-text-button" onClick={restart} disabled={!history.length}><RotateCcw size={17} aria-hidden="true"/>Start over</button>
      <button type="button" className="bs-text-button" aria-expanded={showClue} onClick={() => setShowClue(value => !value)}><Lightbulb size={17} aria-hidden="true"/>{showClue ? 'Hide clue' : 'Show a clue'}</button>
    </div>}
    {showClue && !solved && <p className="bs-hint" role="status">{clue ? `${moveLabel(clue, size)}.` : 'Undo a shift or start over to find a clue for your next move.'}</p>}
  </div>;
}
