import React, { useState } from 'react';
import { Trophy, Award, Star, ArrowRight, ArrowLeft, BarChart3, ShieldCheck } from 'lucide-react';

export default function RealExperienceAchievements({ onOpenTrialModal, onOpenParentPortal }) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const testimonials = [
    {
      quote: "My son looks forward to every class. His confidence and interest in chess and puzzle-solving have improved so much.",
      author: "Pooja R.",
      child: "Parent of a 9-year-old",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "The combination of juggling flow and 3x3 speedcubing completely transformed her attention span during school exams.",
      author: "Anand M.",
      child: "Parent of a 7-year-old",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    }
  ];

  const current = testimonials[testimonialIdx];

  const handleNext = () => {
    setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setTestimonialIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="achievements" className="py-20 sm:py-28 bg-[#FAF8F5] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top 3-Column Grid (Matching Image 1) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Real Student Experience */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                REAL STUDENT EXPERIENCE
              </span>
              <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                Real Kids. Real Progress.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">
                Watch how children move from curious beginnings to confident calculation and calm focus.
              </p>

              {/* Mini Gallery Grid */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=400&q=80"
                    alt="Student playing chess"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1539628399213-d6aa89c93074?auto=format&fit=crop&w=400&q=80"
                    alt="Student speedcubing"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80"
                    alt="Student with logic puzzles"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenTrialModal()}
                className="text-xs font-bold text-slate-900 hover:text-royal-600 flex items-center gap-1.5 transition-colors"
              >
                <span>View More Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Column 2: Our Achievements */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                OUR ACHIEVEMENTS
              </span>
              <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                Small Steps. Big Milestones.
              </h3>

              {/* 3 Metric Badges */}
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200/60">
                  <Trophy className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                  <div className="text-lg font-black text-slate-900">100+</div>
                  <div className="text-[10px] text-slate-600 font-medium">Tournaments</div>
                </div>

                <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200/60">
                  <Award className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                  <div className="text-lg font-black text-slate-900">50+</div>
                  <div className="text-[10px] text-slate-600 font-medium">Certificates</div>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/60">
                  <Star className="w-4 h-4 text-emerald-600 mx-auto mb-1 fill-emerald-600" />
                  <div className="text-lg font-black text-slate-900">95%</div>
                  <div className="text-[10px] text-slate-600 font-medium">Satisfaction</div>
                </div>
              </div>

              {/* Winner Photo Preview */}
              <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80"
                  alt="Student milestone achievement"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenTrialModal()}
                className="text-xs font-bold text-slate-900 hover:text-royal-600 flex items-center gap-1.5 transition-colors"
              >
                <span>View Achievements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Column 3: What Parents Say */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  WHAT PARENTS SAY
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous review"
                    className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-500 flex items-center justify-center text-slate-600"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next review"
                    className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-500 flex items-center justify-center text-slate-600"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                Trusted by Families
              </h3>

              <blockquote className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed italic pt-1">
                "{current.quote}"
              </blockquote>

              <div className="flex text-amber-500 text-sm">
                {'★'.repeat(5)}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <img
                src={current.avatar}
                alt={current.author}
                className="w-10 h-10 rounded-full object-cover border border-slate-200"
              />
              <div>
                <div className="text-xs font-bold text-slate-900">{current.author}</div>
                <div className="text-[11px] text-slate-500 font-light">{current.child}</div>
              </div>
            </div>
          </div>

        </div>

        {/* High-Impact Interactive Parent Portal Callout Banner */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#090D18] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Interactive Parent Portal
                </span>
                <span className="text-xs text-slate-400">• Live Analytics</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white mt-1">
                Track 6-Axis Cognitive Radar, Chess Elo & Coach Feedback
              </h4>
              <p className="text-xs text-slate-300 font-light mt-0.5">
                Experience the exact live portal BrainSpark parents use to follow weekly skill progress.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenParentPortal}
            className="w-full md:w-auto px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm rounded-full transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 flex-shrink-0"
          >
            <span>Launch Live Portal Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
