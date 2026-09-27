import React from 'react';
import { Calendar, ArrowRight, Brain, Sparkles } from 'lucide-react';

export default function UpcomingEventsCTA({ onOpenTrialModal }) {
  const events = [
    {
      title: "Chess Tournament",
      date: "Apr 26, 2026",
      location: "Bengaluru",
      ages: "Ages 6 – 14",
      image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Speedcubing Workshop",
      date: "May 10, 2026",
      location: "BrainSpark Academy",
      ages: "Ages 7 – 16",
      image: "https://images.unsplash.com/photo-1539628399213-d6aa89c93074?auto=format&fit=crop&w=400&q=80"
    },
    {
      title: "Brain Games Challenge",
      date: "May 24, 2026",
      location: "Bengaluru",
      ages: "Ages 6 – 14",
      image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section id="events" className="py-20 sm:py-28 bg-[#080C16] text-white border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Upcoming Events (Matching Image 1) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
                  UPCOMING EVENTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Don't Miss Out
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 font-light">
                  Tournaments, workshops and special events for our BrainSpark community.
                </p>
              </div>

              <div>
                <button
                  onClick={() => onOpenTrialModal("Upcoming Events Registration")}
                  className="px-5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-all"
                >
                  <span>View All Events</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 3 Event Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {events.map((evt, idx) => (
                <div
                  key={idx}
                  onClick={() => onOpenTrialModal(evt.title)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white group-hover:text-gold-400 transition-colors">
                        {evt.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 font-light">
                        {evt.date} • {evt.location}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{evt.ages}</span>
                      <span className="text-gold-400 font-bold group-hover:translate-x-0.5 transition-transform">Register →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: CTA Box (Matching Image 1) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-slate-900 via-[#111A30] to-slate-900 p-7 rounded-3xl border border-royal-500/40 shadow-xl flex flex-col justify-between text-center lg:text-left relative overflow-hidden group">
            
            {/* Subtle Glowing Brain Watermark */}
            <div className="absolute -bottom-8 -right-8 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
              <Brain className="w-56 h-56 text-royal-400" />
            </div>

            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-royal-500/20 border border-royal-500/40 flex items-center justify-center mx-auto lg:mx-0">
                <Sparkles className="w-6 h-6 text-gold-400" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                Ready to Spark <br />
                <span>Your Child's Mind?</span>
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Join BrainSpark and give your child the focus, strategy, and problem-solving skills for a brighter future.
              </p>
            </div>

            <div className="pt-6 relative z-10">
              <button
                onClick={() => onOpenTrialModal()}
                className="w-full py-3.5 bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-sm rounded-full transition-all duration-200 shadow-lg shadow-gold-400/20 flex items-center justify-center gap-2"
              >
                <span>Book a FREE Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
