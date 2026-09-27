import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ProgramsShowcase({ onOpenTrialModal }) {
  const programs = [
    {
      id: "chess",
      title: "Chess",
      tags: "Strategy • Focus • Decision Making",
      image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80",
      accent: "from-cyan-500/20 to-teal-500/10",
      border: "border-cyan-500/40",
      pill: "bg-cyan-500/20 text-cyan-300"
    },
    {
      id: "speedcubing",
      title: "Speedcubing",
      tags: "Memory • Spatial Thinking • Focus",
      image: "https://images.unsplash.com/photo-1539628399213-d6aa89c93074?auto=format&fit=crop&w=800&q=80",
      accent: "from-blue-500/20 to-indigo-500/10",
      border: "border-blue-500/40",
      pill: "bg-blue-500/20 text-blue-300"
    },
    {
      id: "puzzles",
      title: "Logic Puzzles",
      tags: "Reasoning • Creativity • Problem Solving",
      image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80",
      accent: "from-purple-500/20 to-violet-500/10",
      border: "border-purple-500/40",
      pill: "bg-purple-500/20 text-purple-300"
    },
    {
      id: "memory",
      title: "Memory Games",
      tags: "Observation • Recall • Attention",
      image: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&w=800&q=80",
      accent: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-500/40",
      pill: "bg-emerald-500/20 text-emerald-300"
    },
    {
      id: "juggling",
      title: "Juggling",
      tags: "Coordination • Focus • Persistence",
      image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=80",
      accent: "from-amber-500/20 to-orange-500/10",
      border: "border-amber-500/40",
      pill: "bg-amber-500/20 text-amber-300"
    }
  ];

  return (
    <section id="programs" className="py-20 sm:py-28 bg-[#080C16] text-white border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header (Matching Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
              EXPLORE OUR PROGRAMS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Discover. Practice. Improve.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-normal">
              Age-appropriate programs designed to build focus, logic, creativity and more.
            </p>
          </div>

          <div>
            <button
              onClick={() => onOpenTrialModal()}
              className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all"
            >
              <span>View All Programs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5 Program Cards Grid (Matching Image 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {programs.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenTrialModal(item.title)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-royal-500/60 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
            >
              {/* Photo on Top */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Bottom Card Content */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between bg-slate-900/90">
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                    {item.tags}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-royal-400 group-hover:text-gold-400">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
