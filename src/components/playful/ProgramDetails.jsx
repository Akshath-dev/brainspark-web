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
        <div className="bs-skill-map-diagram">
          <svg className="bs-skill-map-spokes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 50C39 43 39 15 29 15M50 50H29M50 50C39 57 39 85 29 85"/>
            <path d="M50 50C61 43 61 15 71 15M50 50H71M50 50C61 57 61 85 71 85"/>
          </svg>
          <div className={`bs-skill-map-hub bs-${program.color}`} aria-hidden="true">
            <ActivityArt type={program.icon}/>
          </div>
          <ul className="bs-skill-map-nodes" role="list">
            {program.skills.map(([skill, Icon]) => <li className="bs-skill-map-node" key={skill}>
              <span className="bs-skill-map-icon"><Icon size={18} aria-hidden="true"/></span>
              <span>{skill}</span>
            </li>)}
          </ul>
        </div>
      </section>
      <h3>What they’ll do in class</h3>
      <ul>{program.activities.map(activity => <li key={activity}><Check size={18} aria-hidden="true"/>{activity}</li>)}</ul>
      <p className="bs-hint"><strong>What you’ll need:</strong> {program.take}</p>
      <p className="bs-form-note">Ask us about suitable ages, available batches, fees and format.</p>
      <button className="bs-button bs-button-purple" onClick={() => onTrial(program.title)}>Try this class<ArrowUpRight size={18}/></button>
    </div>
  </Dialog>;
}
