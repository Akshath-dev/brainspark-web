import React from 'react';

export function Spark({ className = '' }) {
  return <svg className={className} viewBox="0 0 200 210" fill="none" aria-hidden="true">
    <path d="M37 112C13 86 8 112 29 129M163 108C195 72 198 97 177 123" stroke="#3F286B" strokeWidth="13" strokeLinecap="round" />
    <path d="M66 171L58 194M134 171L143 194" stroke="#3F286B" strokeWidth="13" strokeLinecap="round" />
    <path d="M97 19C112-6 135 5 134 29C165 13 182 36 168 60C199 71 193 102 176 111C194 142 176 166 151 160C145 189 116 190 101 173C76 195 51 181 51 160C17 167 8 137 24 117C3 100 7 69 34 65C18 38 44 17 65 32C67 5 91 4 97 19Z" fill="#AB85E8" stroke="#3F286B" strokeWidth="4" strokeLinejoin="round" />
    <ellipse cx="71" cy="98" rx="8" ry="12" fill="#3F286B"/><ellipse cx="129" cy="98" rx="8" ry="12" fill="#3F286B"/>
    <circle cx="73" cy="94" r="2.5" fill="white"/><circle cx="131" cy="94" r="2.5" fill="white"/>
    <ellipse cx="53" cy="117" rx="13" ry="8" fill="#EF9BBC"/><ellipse cx="147" cy="117" rx="13" ry="8" fill="#EF9BBC"/>
    <path d="M82 119Q100 139 118 119" stroke="#3F286B" strokeWidth="4" strokeLinecap="round"/>
    <path d="M69 187L49 198H75M135 187L152 198H128" stroke="#3F286B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

export function StarShape({ className = '', color = '#FFCC57' }) {
  return <svg className={className} viewBox="0 0 80 80" aria-hidden="true"><path d="M40 5L51 27L75 31L57 49L61 74L40 62L18 74L22 49L5 31L29 27Z" fill={color} stroke="#3F286B" strokeWidth="3" strokeLinejoin="round"/></svg>;
}

export function ActivityArt({ type, className = '' }) {
  return <svg className={className} viewBox="0 0 320 200" fill="none" aria-hidden="true">
    {type === 'memory' && <>
      <path d="M24 158Q159 119 297 158" stroke="#93C5AA" strokeWidth="3" strokeDasharray="5 7"/>
      <g transform="rotate(-13 107 96)"><rect x="58" y="29" width="99" height="130" rx="17" fill="#FFFDF5" stroke="#3F286B" strokeWidth="3"/><path d="M106 57L117 79L142 83L124 101L128 125L106 114L85 125L89 101L72 83L96 79Z" fill="#FFCC57" stroke="#3F286B" strokeWidth="3"/><circle cx="99" cy="93" r="3" fill="#3F286B"/><circle cx="115" cy="93" r="3" fill="#3F286B"/><path d="M102 104Q107 109 112 104" stroke="#3F286B" strokeWidth="2" strokeLinecap="round"/></g>
      <g transform="rotate(12 211 105)"><rect x="165" y="43" width="99" height="130" rx="17" fill="#FFFDF5" stroke="#3F286B" strokeWidth="3"/><path d="M214 71L225 93L250 97L232 115L236 139L214 128L193 139L197 115L180 97L204 93Z" fill="#FFCC57" stroke="#3F286B" strokeWidth="3"/><circle cx="207" cy="107" r="3" fill="#3F286B"/><circle cx="223" cy="107" r="3" fill="#3F286B"/><path d="M210 118Q215 123 220 118" stroke="#3F286B" strokeWidth="2" strokeLinecap="round"/></g>
      <path d="M33 48L38 35M26 38L43 44M278 119L285 105M273 108L289 117" stroke="#3F286B" strokeWidth="3" strokeLinecap="round"/>
    </>}
    {type === 'puzzle' && <>
      <g transform="rotate(-11 163 101)"><path d="M94 37H143C134 10 181 10 173 37H223V85C250 76 250 123 223 115V164H175C184 137 137 137 145 164H94V115C121 124 121 77 94 85Z" fill="#FF896E" stroke="#3F286B" strokeWidth="3" strokeLinejoin="round"/><circle cx="142" cy="88" r="5" fill="#3F286B"/><circle cx="179" cy="88" r="5" fill="#3F286B"/><path d="M149 106Q160 119 172 106" stroke="#3F286B" strokeWidth="3" strokeLinecap="round"/></g>
      <circle cx="54" cy="129" r="17" fill="#FFCC57" stroke="#3F286B" strokeWidth="3"/><path d="M259 46L276 75H242Z" fill="#AB85E8" stroke="#3F286B" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M257 146L267 152M264 139L259 159" stroke="#3F286B" strokeWidth="3" strokeLinecap="round"/>
    </>}
    {type === 'chess' && <>
      <g transform="rotate(-7 155 147)">{Array.from({length: 12}, (_, i) => <rect key={i} x={61+(i%6)*33} y={123+Math.floor(i/6)*27} width="33" height="27" fill={(i+Math.floor(i/6))%2 ? '#BAA0E2' : '#F7EEFF'} stroke="#3F286B" strokeWidth="1.3"/>)}</g>
      <path d="M125 136L131 112L148 96L125 102L112 86L142 57L146 35L164 49C205 50 213 91 194 137Z" fill="#FFFDF5" stroke="#3F286B" strokeWidth="3" strokeLinejoin="round"/><path d="M143 58L159 69L149 85M177 62Q190 88 178 108" stroke="#3F286B" strokeWidth="3" strokeLinecap="round"/><circle cx="151" cy="67" r="3" fill="#3F286B"/><rect x="118" y="135" width="86" height="14" rx="5" fill="#FFCC57" stroke="#3F286B" strokeWidth="3"/>
      <path d="M246 33L252 46L267 48L256 59L259 74L246 67L233 74L235 59L225 48L240 46Z" fill="#FFCC57" stroke="#3F286B" strokeWidth="3"/>
    </>}
    {type === 'cube' && <g transform="translate(95 18) rotate(8 65 80)">
      <path d="M0 45L66 9L132 45V124L66 161L0 124Z" fill="#FFCC57" stroke="#3F286B" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M0 45L66 82L132 45M66 82V161" stroke="#3F286B" strokeWidth="3"/>
      <path d="M22 33L88 70V148M44 21L110 58V136M22 57V136M44 70V148M88 21L22 58M110 33L44 70M0 71L66 108L132 71M0 97L66 135L132 97" stroke="#3F286B" strokeWidth="2.5"/>
      <path d="M0 45L22 57V84L0 71Z" fill="#FF896E"/><path d="M88 70L110 58V85L88 97Z" fill="#AB85E8"/><path d="M22 110L44 123V148L22 136Z" fill="#86CAB0"/>
    </g>}
    {type === 'juggle' && <>
      <path d="M68 126Q75 26 153 30Q256 25 246 139" stroke="#3F286B" strokeWidth="3" strokeDasharray="7 9" strokeLinecap="round"/>
      <circle cx="85" cy="67" r="26" fill="#FF896E" stroke="#3F286B" strokeWidth="3"/><circle cx="205" cy="49" r="26" fill="#FFCC57" stroke="#3F286B" strokeWidth="3"/><circle cx="189" cy="133" r="26" fill="#AB85E8" stroke="#3F286B" strokeWidth="3"/>
      <path d="M45 153Q65 177 94 151M224 161Q253 180 275 151" stroke="#3F286B" strokeWidth="9" strokeLinecap="round"/>
    </>}
  </svg>;
}

export function HeroWorld() {
  return <div className="bs-hero-world" aria-label="Spark, our friendly purple mascot, surrounded by puzzles, a cube and a chess knight" role="img">
    <div className="bs-world-orbit"/>
    <span className="bs-world-label">Big adventures for little minds.</span>
    <div className="bs-world-card bs-world-memory"><ActivityArt type="memory"/></div>
    <div className="bs-world-card bs-world-cube"><ActivityArt type="cube"/></div>
    <div className="bs-world-card bs-world-chess"><ActivityArt type="chess"/></div>
    <div className="bs-world-card bs-world-puzzle"><ActivityArt type="puzzle"/></div>
    <div className="bs-mascot-hill"/>
    <Spark className="bs-hero-spark"/>
    <div className="bs-spark-speech">Hey, I’m Spark!<span>Let’s figure it out together.</span></div>
    <StarShape className="bs-world-star bs-star-one"/>
    <StarShape className="bs-world-star bs-star-two" color="#FF896E"/>
    <span className="bs-world-flower" aria-hidden="true">✳</span>
    <svg className="bs-world-squiggle" viewBox="0 0 90 65" aria-hidden="true"><path d="M6 49Q45 67 48 37Q49 16 30 23Q14 35 47 43Q72 48 81 9M68 13L82 7L84 23" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </div>;
}
