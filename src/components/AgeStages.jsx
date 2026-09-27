import React from 'react';
import { ArrowRight, Compass, Box, Brain, Trophy } from 'lucide-react';

export default function AgeStages({ onOpenTrialModal }) {
  const stages = [
    {
      id: "explorers",
      title: "Explorers",
      age: "Ages 4 – 6",
      desc: "Play • Memory • Coordination • Basic Puzzles",
      icon: Compass,
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
      bgClass: "bg-emerald-500/15 border-emerald-500/30 text-emerald-950",
      pillClass: "bg-emerald-600 text-white"
    },
    {
      id: "speedcubing",
      title: "Solvers & Cubers",
      age: "Ages 7 – 9",
      desc: "Chess • Cubing • Logic • Memory",
      icon: Box,
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80",
      bgClass: "bg-blue-500/15 border-blue-500/30 text-blue-950",
      pillClass: "bg-blue-600 text-white"
    },
    {
      id: "strategists",
      title: "Strategists",
      age: "Ages 10 – 12",
      desc: "Advanced Chess • Speedcubing • Problem Solving",
      icon: Brain,
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80",
      bgClass: "bg-purple-500/15 border-purple-500/30 text-purple-950",
      pillClass: "bg-purple-600 text-white"
    },
    {
      id: "challengers",
      title: "Challengers",
      age: "Ages 13+",
      desc: "Competition • Strategy • Advanced Skills",
      icon: Trophy,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      bgClass: "bg-amber-500/15 border-amber-500/30 text-amber-950",
      pillClass: "bg-amber-600 text-white"
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header (Matching Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-600">
              CHOOSE YOUR CHILD'S JOURNEY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Programs for Every Stage
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              From early learners to future champions — we have the right program for your child.
            </p>
          </div>

          <div>
            <button
              onClick={() => onOpenTrialModal()}
              className="px-6 py-2.5 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-all"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Age Stage Cards (Matching Image 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.id}
                onClick={() => onOpenTrialModal(stage.title)}
                className="group cursor-pointer rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-slate-200 bg-white hover:-translate-y-1.5"
              >
                {/* Photo Top */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Bottom Pastel Section */}
                <div className={`p-5 space-y-3 flex-1 flex flex-col justify-between ${stage.bgClass}`}>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`p-1.5 rounded-lg ${stage.pillClass}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-extrabold text-base text-slate-950">
                        {stage.title}
                      </span>
                    </div>

                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/80 font-bold text-xs text-slate-800 shadow-xs">
                      {stage.age}
                    </span>

                    <p className="text-xs text-slate-700 font-medium leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-blue-700">
                    <span>View Pathway</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
