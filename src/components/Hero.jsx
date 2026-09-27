import React from 'react';
import { Calendar, ArrowDown, Sparkles } from 'lucide-react';

export default function Hero({ onOpenTrialModal }) {
  const handleScrollToPrograms = () => {
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const chips = [
    { label: 'Chess', emoji: '♟️' },
    { label: 'Rubik’s Cube', emoji: '🧊' },
    { label: 'Puzzles', emoji: '🧩' },
    { label: 'Memory Games', emoji: '🧠' },
    { label: 'Juggling', emoji: '🤹' },
  ];

  return (
    <section id="home" className="relative bg-[#080C16] text-white pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-royal-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-gold-400/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Action Buttons */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Eyebrow Tag (Matching Image 1) */}
            <div className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-gold-400">
              BRAIN GAMES ACADEMY FOR KIDS
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Build a Sharper Mind. <br />
              <span className="text-white">One Skill at a Time.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Fun, hands-on brain games that help children develop focus, problem-solving, memory, creativity and confidence.
            </p>

            {/* Quick Chips with Icons (Matching Image 1) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {chips.map((chip, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs sm:text-sm font-medium text-slate-200 flex items-center gap-1.5 shadow-sm"
                >
                  <span>{chip.emoji}</span>
                  <span>{chip.label}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons (Matching Image 1) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={() => onOpenTrialModal()}
                className="w-full sm:w-auto px-7 py-3.5 bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-sm sm:text-base rounded-full transition-all duration-200 shadow-lg shadow-gold-400/20 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>Book a FREE Trial</span>
              </button>

              <button
                onClick={handleScrollToPrograms}
                className="w-full sm:w-auto px-7 py-3.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-white font-semibold text-sm sm:text-base rounded-full transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>Explore Programs</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: Focused Chess Kid Photo with Badge (Matching Image 1) */}
          <div className="lg:col-span-5 relative">
            
            <div className="relative max-w-md mx-auto">
              
              {/* Main Photo Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 aspect-[4/4.5] sm:aspect-[4/4.2] bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80"
                  alt="Child focused on chess and brain games"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Hand-drawn/Playful Badge (Matching Image 1) */}
              <div className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 bg-gradient-to-br from-gold-400 to-amber-500 text-slate-950 p-4 sm:p-5 rounded-2xl shadow-xl transform rotate-6 border-2 border-white/20">
                <div className="text-xs sm:text-sm font-extrabold leading-tight">
                  Better Thinkers. <br />
                  <span className="flex items-center gap-1">
                    Brighter Futures ☀️
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
