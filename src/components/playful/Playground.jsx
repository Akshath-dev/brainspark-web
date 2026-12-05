import React, { useCallback, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Gamepad2, Heart, MapPin, Menu, MessageCircle, Play, Sparkles, Star, Users, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { games, programs, faqs } from './content';
import { ActivityArt, HeroWorld, Spark, StarShape } from './Illustrations';
import GameDialog from './Games';
import Dialog from './Dialog';
import ParentBooking from './ParentBooking';
import ProgramDetails from './ProgramDetails';
import './playground.css';

const gameSkills = ['All games', ...new Set(games.map(game => game.skill))];
const brandLogo = `${import.meta.env.BASE_URL}assets/brainspark-brand.png`;

function BrandLink({ onClick }) {
  return <a href="#home" className="bs-brand" aria-label="BrainSpark home" onClick={onClick}>
    <img src={brandLogo} width="602" height="155" alt=""/>
    <small>Let curiosity play.</small>
  </a>;
}

export default function Playground() {
  const [menu, setMenu] = useState(false);
  const [age, setAge] = useState('All ages');
  const [skill, setSkill] = useState('All games');
  const [activeGame, setActiveGame] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [program, setProgram] = useState(null);
  const [booking, setBooking] = useState(null);
  const [info, setInfo] = useState(null);
  const closeGame = useCallback(() => setActiveGame(null), []);
  const closeProgram = useCallback(() => setProgram(null), []);
  const closeBooking = useCallback(() => setBooking(null), []);
  const closeInfo = useCallback(() => setInfo(null), []);
  const completeGame = useCallback(id => setCompleted(value => value.includes(id) ? value : [...value, id]), []);
  const openBooking = (name = '') => { setMenu(false); setProgram(null); setBooking({ program: name }); };
  const jump = () => setMenu(false);
  const filtered = games.filter(game => (skill === 'All games' || game.skill === skill) && (age !== '4–6' || game.id !== 'chess'));
  return <div className="bs-app">
    <div id="bs-page">
      <a className="bs-skip-link" href="#main">Skip to the fun</a>
      <div className="bs-topline"><span><Sparkles size={14}/>Little moments of play. Big moments of discovery.</span><a href="#parents">Made for curious kids & their grown-ups<ArrowUpRight size={13}/></a></div>
      <header className="bs-header">
        <div className="bs-container bs-header-inner">
          <BrandLink onClick={jump}/>
          <nav className="bs-desktop-nav" aria-label="Main navigation"><a href="#games"><Gamepad2 size={18}/>Play games</a><a href="#programs">Our classes</a><a href="#about">Our story</a></nav>
          <div className="bs-header-actions"><a href="#parents" className="bs-parent-link"><Users size={17}/>For parents</a><button className="bs-button bs-button-small bs-button-purple" onClick={() => openBooking()}>Book a free trial<ArrowUpRight size={17}/></button><button className="bs-menu-button bs-icon-button" aria-expanded={menu} aria-controls="bs-mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(value => !value)}>{menu ? <X/> : <Menu/>}</button></div>
        </div>
        {menu && <nav className="bs-mobile-nav" id="bs-mobile-menu" aria-label="Mobile navigation"><a href="#games" onClick={jump}>Play games</a><a href="#programs" onClick={jump}>Our classes</a><a href="#about" onClick={jump}>Our story</a><a href="#parents" onClick={jump}>For parents</a><button onClick={() => openBooking()}>Book a free trial<ArrowUpRight size={18}/></button></nav>}
      </header>
      <main id="main">
        <section id="home" className="bs-hero">
          <div className="bs-container bs-hero-grid"><div className="bs-hero-copy"><span className="bs-eyebrow"><span className="bs-tiny-star">✳</span>A happy place for curious minds</span><h1>Small games.<br/>Big <span className="bs-headline-wonder">wonder.<svg viewBox="0 0 340 25" aria-hidden="true"><path d="M5 16Q166-1 331 14M40 22Q178 10 297 22" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round"/></svg></span></h1><p>Match, solve, think, and try again.<br/>Discover the joy of learning, one little<br className="bs-desktop-break"/> adventure at a time.</p><div className="bs-hero-actions"><a href="#games" className="bs-button bs-button-coral"><Play size={19} fill="currentColor"/>Let’s play!</a><a href="#programs" className="bs-button bs-button-outline">Explore our classes<ArrowRight size={18}/></a></div><div className="bs-hero-note"><span><Check size={15}/>Free browser games</span><span><Check size={15}/>No sign-up needed</span></div></div><HeroWorld/></div>
          <div className="bs-hero-bottom" aria-hidden="true"><span>Curiosity welcome.</span><span>Little thinkers, big smiles.</span><span>Every try is a discovery.</span><span>Curiosity welcome.</span></div>
        </section>
        <section id="games" className="bs-games-section bs-section">
          <div className="bs-container"><div className="bs-section-heading"><div><span className="bs-eyebrow">PICK A GAME. FIND YOUR SPARK.</span><h2>Ready, set, <span className="bs-text-purple">let’s play!</span><span className="bs-heading-doodle" aria-hidden="true">✧</span></h2><p>Try a quick game or take on a multi-round challenge.</p></div><div className="bs-star-counter" aria-live="polite"><StarShape/><div><strong>{completed.length} / {games.length} stars</strong><span>collected this visit</span></div></div></div>
            <div className="bs-game-toolbar"><div className="bs-age-picker" role="group" aria-label="Choose game age group">{['All ages', '4–6', '7–9', '10+'].map(item => <button key={item} aria-pressed={age === item} className={age === item ? 'is-active' : ''} onClick={() => setAge(item)}>{item === 'All ages' ? item : `Ages ${item}`}</button>)}</div><label className="bs-skill-select">Explore<select aria-label="Filter games by skill" value={skill} onChange={event => setSkill(event.target.value)}>{gameSkills.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={15}/></label></div>
            <div className="bs-game-grid">{filtered.map(game => <article className={`bs-game-card bs-${game.color}`} key={game.id}><div className="bs-game-art"><span className="bs-game-age">{game.age}</span>{completed.includes(game.id) && <span className="bs-earned"><Star size={16} fill="currentColor" aria-hidden="true"/><span className="sr-only">Star collected</span></span>}<ActivityArt type={game.icon}/><span className="bs-art-caption">{game.tag}</span></div><div className="bs-game-card-body"><div className="bs-game-meta"><span>{game.skill}</span><span><Clock3 size={13}/>{game.minutes}</span></div><h3>{game.title}</h3><p>{game.description}</p><button className="bs-game-play" onClick={() => setActiveGame(game)}>Let’s play<ArrowRight size={20}/></button></div></article>)}</div>
            {!filtered.length && <div className="bs-empty-state"><Spark/><h3>A little more to explore!</h3><p>Try another skill or age group to find a game.</p><button className="bs-button bs-button-purple" onClick={() => { setAge('All ages'); setSkill('All games'); }}>Show all games</button></div>}
            <p className="bs-games-footnote"><Heart size={15}/>No countdowns, no pressure. Just a lovely place to practise. <span>Grown-ups, join in with younger explorers!</span></p>
          </div>
        </section>
        <section className="bs-discovery-strip"><div className="bs-container"><div><span className="bs-discovery-icon bs-mint"><Heart/></span><span>Room to try.<strong>Space to grow.</strong></span></div><p>Some things take a few tries.<br/>That’s where the discovery happens.</p><span className="bs-discovery-scribble" aria-hidden="true">✳</span><div><span className="bs-discovery-icon bs-lavender"><Sparkles/></span><span>Small steps.<strong>Happy “aha!” moments.</strong></span></div></div></section>
        <section id="programs" className="bs-programs-section bs-section"><div className="bs-container"><div className="bs-section-heading"><div><span className="bs-eyebrow">A LITTLE GUIDANCE. A LOT OF POSSIBILITY.</span><h2>Keep the curiosity <span className="bs-text-purple">growing.</span></h2><p>Explore what children practise in each hands-on class.</p></div><a href="#parents" className="bs-text-button">How classes work<ArrowRight size={18}/></a></div><div className="bs-program-grid">{programs.map(item => <button key={item.id} className="bs-program-card" onClick={() => setProgram(item)}><div className={`bs-program-art bs-${item.color}`}><ActivityArt type={item.icon}/></div><h3>{item.title}</h3><p>{item.summary}</p><span>Explore skills<ArrowUpRight size={17}/></span></button>)}</div><div className="bs-class-format"><span><MapPin size={17}/>Bengaluru community batches</span><span><Users size={18}/>Live online classes</span><span><MessageCircle size={17}/>Ask us about age groups & availability</span></div></div></section>
        <section id="parents" className="bs-parents-section bs-section"><div className="bs-container bs-parent-grid"><div className="bs-parent-visual"><div className="bs-parent-visual-heading"><span className="bs-eyebrow">THE NEXT LITTLE ADVENTURE</span><h3>From “Can I try?”<br/>to “Look, I did it!”</h3></div><div className="bs-journey"><div><span>01</span><p>Find their spark<small>Start with what makes them curious.</small></p></div><div><span>02</span><p>Meet their coach<small>Try a session and explore together.</small></p></div><div><span>03</span><p>Keep discovering<small>Practise, ask questions, celebrate effort.</small></p></div></div><Spark className="bs-parent-spark"/><StarShape className="bs-parent-star"/></div><div className="bs-parent-copy"><span className="bs-eyebrow"><Users size={17}/>HELLO, GROWN-UPS.</span><h2>Play they’ll love.<br/>A journey you<br/>can be part of.</h2><p>BrainSpark brings chess, cubes, puzzles, memory games and movement into playful learning sessions.</p><p>We’ll help you explore a starting point that fits your child’s age, interests and experience. No need to have it all figured out.</p><ul><li><Check size={18}/>Beginner-friendly activities</li><li><Check size={18}/>Online and Bengaluru community formats</li><li><Check size={18}/>A free trial to meet us and ask questions</li></ul><button className="bs-button bs-button-purple" onClick={() => openBooking()}>Find their first class<ArrowUpRight size={18}/></button><small>We’ll confirm timings and availability with you.</small></div></div></section>
        <section id="about" className="bs-about-section bs-section"><div className="bs-container bs-about-grid"><div className="bs-about-copy"><span className="bs-eyebrow">THE HEART BEHIND BRAINSPARK</span><h2>Growing curious minds.<br/><span className="bs-text-purple">One “what if?” at a time.</span></h2><p>Every chess move, puzzle and juggling attempt is a chance to explore an idea, make a mistake and try something new.</p><p>That’s the spirit of BrainSpark: a welcoming space where children can practise skills and enjoy the process of learning.</p></div><div className="bs-founder-profile">
          <div className="bs-founder-avatar" aria-hidden="true">
            {siteConfig.founder.name.split(' ').map(part => part[0]).join('')}
            <StarShape className="bs-founder-avatar-star"/>
          </div>
          <div className="bs-founder-name"><strong>{siteConfig.founder.name}</strong><span>Founder, BrainSpark · Bengaluru</span></div>
        </div></div></section>
        <section id="questions" className="bs-faq-section bs-section"><div className="bs-container bs-faq-grid"><div><span className="bs-eyebrow">A FEW THINGS YOU MIGHT WONDER</span><h2>Curious?<br/><span className="bs-text-purple">Us too.</span></h2><p>Here’s a little help for the grown-ups.</p><StarShape className="bs-faq-star"/></div><div className="bs-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>
        <section className="bs-final-section"><div className="bs-container bs-final-inner"><Spark className="bs-final-spark"/><div><span className="bs-eyebrow">THERE’S A LITTLE SPARK IN EVERY CHILD.</span><h2>Let’s see where theirs goes.</h2><p>A game today. A new adventure tomorrow.</p></div><div className="bs-final-actions"><a className="bs-button bs-button-coral" href="#games"><Play size={18} fill="currentColor"/>Play a game</a><button className="bs-button bs-button-white" onClick={() => openBooking()}>Book a free trial<ArrowUpRight size={17}/></button></div></div></section>
      </main>
      <footer id="contact" className="bs-footer"><div className="bs-container bs-footer-top"><div><BrandLink/><p>Playful learning for curious little minds.</p></div><div><strong>Let’s explore</strong><a href="#games">Free games</a><a href="#programs">Our classes</a><a href="#about">Our story</a></div><div><strong>For grown-ups</strong><a href="#parents">How it works</a><a href="#questions">Your questions</a><button onClick={() => openBooking()}>Request a free trial</button></div><div><strong>Say hello</strong><a href={`tel:+${siteConfig.contact.rawPhone}`}>{siteConfig.contact.phone}</a><span>Bengaluru & live online</span><a href={`https://wa.me/${siteConfig.contact.rawPhone}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp<ArrowUpRight size={14}/></a></div></div><div className="bs-container bs-footer-bottom"><span>© {new Date().getFullYear()} BrainSpark. Made with curiosity.</span><div><button onClick={() => setInfo('play')}>About your play</button><button onClick={() => setInfo('contact')}>Contact & privacy enquiries</button></div></div></footer>
    </div>
    {activeGame && <GameDialog game={activeGame} age={age} onClose={closeGame} onComplete={completeGame}/>}
    {program && <ProgramDetails program={program} onClose={closeProgram} onTrial={openBooking}/>}
    {booking && <ParentBooking initialProgram={booking.program} onClose={closeBooking}/>}
    {info && <Dialog title={info === 'play' ? 'A little about your play' : 'Contact & privacy enquiries'} onClose={closeInfo}><div className="bs-info-body">{info === 'play' ? <><p>The starter games run in your browser without an account. Your game progress and collected stars last for this visit and reset when the page reloads.</p><p>These activities are for fun and practice. Stars are celebrations of completing a game, not measurements of intelligence or development.</p><p>The starter games have no ads, chat or public leaderboards.</p></> : <><p>For questions about BrainSpark or how your information is handled, contact our team at <a href={`tel:+${siteConfig.contact.rawPhone}`}>{siteConfig.contact.phone}</a>.</p><p>The trial form does not submit or store your details on a BrainSpark server. When you choose to open WhatsApp, your request is included in the WhatsApp link. You decide whether to send it there.</p><p>This page loads its fonts from Google Fonts. Your hosting and messaging providers may process connection information under their own policies.</p><p>This information explains this page’s current behaviour. Please contact BrainSpark for its full business privacy and enrolment terms.</p></>}</div></Dialog>}
  </div>;
}
