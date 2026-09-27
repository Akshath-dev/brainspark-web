import React from 'react';
import { Target, Lightbulb, Sparkles, Brain, Crown, Users, ArrowRight } from 'lucide-react';

export default function WhatIsBrainSpark({ onOpenTrialModal }) {
  const skills = [
    {
      title: "Focus & Concentration",
      subtitle: "Stay present. Achieve more.",
      icon: Target,
      color: "text-amber-400"
    },
    {
      title: "Problem Solving",
      subtitle: "Find better solutions.",
      icon: Lightbulb,
      color: "text-gold-400"
    },
    {
      title: "Creativity Thinking",
      subtitle: "See things in new ways.",
      icon: Sparkles,
      color: "text-yellow-400"
    },
    {
      title: "Memory",
      subtitle: "Remember. Recall. Grow.",
      icon: Brain,
      color: "text-cyan-400"
    },
    {
      title: "Strategy",
      subtitle: "Plan ahead. Make better moves.",
      icon: Crown,
      color: "text-blue-400"
    },
    {
      title: "Confidence & Teamwork",
      subtitle: "Learn. Compete. Grow together.",
      icon: Users,
      color: "text-emerald-400"
    }
  ];

  const handleScrollToPrograms = () => {
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#0C1324] text-white border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Brand Explanation (Matching Image 1) */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
              WHAT IS BRAINSPARK?
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              More Than Just <br />
              <span>Brain Games</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              BrainSpark is a cognitive skill development academy for children, where fun meets focus. We use engaging games and hands-on activities to build essential life skills for a brighter future.
            </p>

            <div className="pt-2">
              <button
                onClick={handleScrollToPrograms}
                className="px-6 py-3 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all group"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: 6 Skill Cards Grid (Matching Image 1) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/90 hover:border-royal-500/50 hover:bg-slate-850 transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-gold-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-light">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
