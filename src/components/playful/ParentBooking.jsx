import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, MapPin } from 'lucide-react';
import Dialog from './Dialog';
import { siteConfig } from '../../config/siteConfig';
import { programs } from './content';

export default function ParentBooking({ initialProgram = '', onClose }) {
  const [review, setReview] = useState(false);
  const reviewLink = useRef(null);
  const nameInput = useRef(null);
  useEffect(() => { if (review) reviewLink.current?.focus(); else nameInput.current?.focus(); }, [review]);
  const [details, setDetails] = useState({ parent: '', age: '4–6', program: initialProgram || 'Help me choose', mode: 'Live online', area: '', note: '' });
  const update = event => {
    if (event.target.name === 'parent') event.target.setCustomValidity('');
    setDetails(value => ({ ...value, [event.target.name]: event.target.value }));
  };
  const message = `Hello BrainSpark! I’d like to request a free trial.\n\nParent name: ${details.parent.trim()}\nChild’s age group: ${details.age}\nInterested in: ${details.program}\nPreferred format: ${details.mode}${details.mode === 'In person · Bengaluru' && details.area.trim() ? `\nArea: ${details.area.trim()}` : ''}${details.note.trim() ? `\nQuestions / preferences: ${details.note.trim()}` : ''}\n\nPlease share available slots and current fees. Thank you!`;
  return <Dialog title={review ? 'Your trial request' : 'A little spark starts here.'} onClose={onClose}>
    <div className="bs-booking-body">
      <span className="bs-eyebrow">Just for grown-ups</span>
      {!review ? <>
        <p>Tell us a little about what you’re looking for. We’ll help you choose a class and find a trial slot.</p>
        <form className="bs-booking-form" onSubmit={event => { event.preventDefault(); if (details.parent.trim()) setReview(true); else { const field = event.currentTarget.elements.parent; field.setCustomValidity('Please enter your name.'); field.reportValidity(); } }}>
          <label>Your name<input ref={nameInput} name="parent" autoComplete="given-name" required maxLength={70} value={details.parent} onChange={update} placeholder="Parent or guardian’s name"/></label>
          <div className="bs-form-row"><label>Child’s age group<select aria-label="Child’s age group" name="age" value={details.age} onChange={update}><option>4–6</option><option>7–9</option><option>10–12</option><option>13+</option></select></label><label>Class format<select aria-label="Class format" name="mode" value={details.mode} onChange={update}><option>Live online</option><option>In person · Bengaluru</option><option>Help me choose</option></select></label></div>
          <label>What sounds interesting?<select aria-label="What sounds interesting?" name="program" value={details.program} onChange={update}><option>Help me choose</option>{programs.map(program => <option key={program.id}>{program.title}</option>)}</select></label>
          {details.mode === 'In person · Bengaluru' && <label>Your area in Bengaluru<input name="area" value={details.area} maxLength={100} onChange={update} placeholder="Area or community name"/></label>}
          <label>Questions or preferred days <span className="bs-optional">(optional)</span><textarea name="note" value={details.note} onChange={update} maxLength={400} rows={2} placeholder="Anything you’d like us to know?"/></label>
          <p className="bs-form-note">Please leave out children’s names and sensitive details. This form is held only on this page; you choose whether to share the request with BrainSpark on WhatsApp.</p>
          <button className="bs-button bs-button-purple" type="submit">Review my request<ArrowRight size={18}/></button>
        </form>
      </> : <>
        <p>Ready to say hello? Review your request before opening WhatsApp.</p>
        <dl className="bs-request-summary"><div><dt>Parent / guardian</dt><dd>{details.parent}</dd></div><div><dt>Age group</dt><dd>{details.age} years</dd></div><div><dt>Activity</dt><dd>{details.program}</dd></div><div><dt>Format</dt><dd>{details.mode}</dd></div>{details.mode === 'In person · Bengaluru' && details.area && <div><dt>Area</dt><dd>{details.area}</dd></div>}{details.note && <div><dt>Your note</dt><dd>{details.note}</dd></div>}</dl>
        <p className="bs-hint"><Check size={18}/>A request starts a conversation. Your trial is confirmed when our team replies with an available slot.</p>
        <a ref={reviewLink} className="bs-button bs-button-purple" href={`https://wa.me/${siteConfig.contact.rawPhone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/>Continue on WhatsApp</a>
        <p className="bs-form-note">Opens WhatsApp with the details above addressed to BrainSpark at {siteConfig.contact.phone}. Press Send there to share your request.</p>
        <button className="bs-text-button" onClick={() => setReview(false)}><ArrowLeft size={17}/>Edit details</button>
      </>}
      <div className="bs-booking-location"><MapPin size={16}/><span>Bengaluru communities + live online sessions</span></div>
    </div>
  </Dialog>;
}
