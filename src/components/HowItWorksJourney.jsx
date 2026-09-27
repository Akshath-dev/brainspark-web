import React from 'react';
import { Calendar, Compass, Puzzle, BarChart3, Trophy, ArrowRight, ShieldCheck } from 'lucide-react';

export default function HowItWorksJourney({ onOpenTrialModal, onOpenParentPortal }) {
  const steps = [
    {
      num: "01",
      title: "Book a Free Trial",
      desc: "Let your child experience BrainSpark first-hand.",
      icon: Calendar,
      color: "border-gold-400 text-gold-400"
    },
    {
      num: "02",
      title: "Find Their Strengths",
      desc: "We assess interests, spatial sense, and current focus level.",
      icon: Compass,
      color: "border-cyan-400 text-cyan-400"
    },
    {
      num: "03",
      title: "Learn Through Play",
      desc: "Structured tactile micro-lessons + fun challenges.",
      icon: Puzzle,
      color: "border-royal-400 text-royal-400"
    },
    {
      num: "04",
      title: "Track Progress",
      desc: "Regular coach feedback, chess ratings, and milestones.",
      icon: BarChart3,
      color: "border-purple-400 text-purple-400",
      actionText: "Preview Portal Demo →",
      action: onOpenParentPortal
    },
    {
      num: "05",
      title: "Celebrate Achievements",
      desc: "Official certificates, speed leagues, and awards.",
      icon: Trophy,
      color: "border-emerald-400 text-emerald-400"
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#090E1C] text-white border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              A Simple 5-Step Journey
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-normal">
              From curiosity to confidence — we guide every step.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenParentPortal}
              className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all"
            >
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <span>Parent Portal Demo</span>
            </button>

            <button
              onClick={() => onOpenTrialModal()}
              className="px-7 py-3 rounded-full bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-gold-400/20 transition-all hover:scale-[1.02]"
            >
              <span>Book a Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5 Steps Grid with Connecting Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 flex flex-col justify-between space-y-4 group transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-full bg-slate-800/90 border border-slate-700 text-white font-extrabold text-xs flex items-center justify-center">
                      {st.num}
                    </span>
                    <Icon className={`w-5 h-5 ${st.color}`} />
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {st.desc}
                  </p>

                  {st.actionText && (
                    <button
                      onClick={st.action}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 underline pt-1 block"
                    >
                      {st.actionText}
                    </button>
                  )}
                </div>

                <div className="pt-2 text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                  <span>Step {idx + 1}</span>
                  {idx < steps.length - 1 && <span className="text-slate-600">→</span>}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
