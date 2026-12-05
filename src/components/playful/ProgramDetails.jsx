import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Dialog from './Dialog';
import { ActivityArt } from './Illustrations';

export default function ProgramDetails({ program, onClose, onTrial }) {
  return <Dialog title={program.title} onClose={onClose} wide>
    <div className="bs-program-detail">
      <p>{program.detail}</p>
      <section className="bs-skill-map" aria-labelledby="bs-skill-map-title">
        <h3 id="bs-skill-map-title">Skills they’ll practise</h3>
        <div className={`bs-skill-map-hub bs-${program.color}`} aria-hidden="true">
          <ActivityArt type={program.icon}/>
        </div>
        <dl className="bs-skill-map-branches">
          {program.skills.map(([skill, example]) => <div className="bs-skill-map-branch" key={skill}>
            <dt>{skill}</dt>
            <dd>{example}</dd>
          </div>)}
        </dl>
      </section>
      <h3>What they’ll do in class</h3>
      <ul>{program.activities.map(activity => <li key={activity}><Check size={18} aria-hidden="true"/>{activity}</li>)}</ul>
      <p className="bs-hint"><strong>What you’ll need:</strong> {program.take}</p>
      <p className="bs-form-note">Ask us about suitable ages, available batches, fees and format.</p>
      <button className="bs-button bs-button-purple" onClick={() => onTrial(program.title)}>Try this class<ArrowUpRight size={18}/></button>
    </div>
  </Dialog>;
}
