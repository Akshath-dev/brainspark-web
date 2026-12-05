import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Hand, RotateCcw } from 'lucide-react';
import { echoRhythmBeat, getRhythmRounds } from './rhythmRelay';
import './rhythmRelay.css';

const moves = {
  left: { label: 'Left', Icon: ArrowLeft },
  right: { label: 'Right', Icon: ArrowRight },
  clap: { label: 'Clap', Icon: Hand },
};

const firstBeat = { position: 0, outcome: 'ready' };

export default function RhythmRelayGame({ age, onComplete }) {
  const rounds = getRhythmRounds(age);
  const [round, setRound] = useState(0);
  const [studying, setStudying] = useState(true);
  const [{ position, outcome }, setTurn] = useState(firstBeat);
  const primaryButton = useRef(null);
  const firstMove = useRef(null);
  const pattern = rounds[round];
  const solved = outcome === 'complete';
  const lastRound = round === rounds.length - 1;

  useEffect(() => {
    (studying || solved ? primaryButton : firstMove).current?.focus();
  }, [round, studying, solved]);

  function startEcho() {
    setTurn(firstBeat);
    setStudying(false);
  }

  function nextRound() {
    if (lastRound) {
      onComplete();
      return;
    }
    setRound(value => value + 1);
    setTurn(firstBeat);
    setStudying(true);
  }

  const feedback = {
    ready: `Choose the first move.`,
    retry: `Try beat ${position + 1} again. Your earlier beats are saved.`,
    continue: `Beat ${position} matched. What comes next?`,
    complete: 'You echoed the whole rhythm!',
  };

  return <div className="bs-rhythm">
    <div className="bs-game-stats"><span>Round {round + 1} / {rounds.length}</span><span>{pattern.length} beats · no timer</span></div>
    <p className="bs-game-prompt">{studying ? 'Study the moves in order' : 'Echo the rhythm'}</p>

    <ol className="bs-rhythm-sequence" role="list" aria-label={studying ? 'Movement pattern' : 'Your echo'}>
      {pattern.map((move, index) => {
        const visible = studying || index < position;
        const { Icon, label } = moves[move];

        return <li key={index} className={`bs-rhythm-beat ${visible ? `bs-rhythm-${move}` : 'bs-rhythm-hidden'}`} aria-current={!studying && index === position ? 'step' : undefined}>
          <span className="bs-rhythm-index"><span className="sr-only">Beat </span>{index + 1}</span>
          {visible ? <><Icon size={20} aria-hidden="true" /><span>{label}</span></> : <><span className="bs-rhythm-question" aria-hidden="true">?</span><span className="sr-only">Waiting for your move</span></>}
        </li>;
      })}
    </ol>

    {studying ? <>
      <p className="bs-rhythm-instruction">Say the moves to yourself. Start when you’re ready.</p>
      <button ref={primaryButton} className="bs-button bs-button-purple" onClick={startEcho}>Start my echo<ArrowRight size={18} aria-hidden="true" /></button>
    </> : <>
      {!solved && <div className="bs-rhythm-controls" role="group" aria-label="Choose a move">
        {Object.entries(moves).map(([move, { Icon, label }], index) => <button key={move} ref={index === 0 ? firstMove : undefined} type="button" className={`bs-rhythm-move bs-rhythm-${move}`} onClick={() => setTurn(echoRhythmBeat(pattern, position, move))}>
          <Icon size={21} aria-hidden="true" /><span>{label}</span>
        </button>)}
      </div>}
      <p className="bs-game-feedback" role="status">{feedback[outcome]}</p>
      {solved ? <button ref={primaryButton} className="bs-button bs-button-purple" onClick={nextRound}>{lastRound ? 'Collect my star' : 'Next rhythm'}<ArrowRight size={18} aria-hidden="true" /></button> : <button className="bs-text-button" onClick={() => setStudying(true)}><RotateCcw size={16} aria-hidden="true" />Study the pattern again</button>}
    </>}
  </div>;
}
