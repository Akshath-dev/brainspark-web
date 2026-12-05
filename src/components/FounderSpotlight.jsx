import React from 'react';
import { siteConfig } from '../config/siteConfig';

export default function FounderSpotlight() {
  return (
    <section className="py-24 sm:py-32 bg-[#11100D] text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6">
            <div aria-hidden="true" className="grid place-items-center rounded-3xl aspect-square bg-neutral-900 border border-neutral-800 text-6xl font-bold text-sand-400">
              {siteConfig.founder.name.split(' ').map(part => part[0]).join('')}
            </div>
          </div>

          {/* Right Column: Editorial Quote & Signature */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Elegant Serif Quotation Mark */}
            <div className="text-sand-400 text-5xl sm:text-6xl font-serif leading-none select-none">
              “
            </div>

            {/* Quote Body */}
            <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-normal text-neutral-100 tracking-tight leading-[1.3]">
              At BrainSpark, we believe every game, puzzle, and cascade is a chance to grow—on the board and beyond. Whether your child is taking their first chess move, learning to juggle, or solving a 3D cube, this is their space to build lasting focus, curiosity, and confidence.
            </blockquote>

            {/* Divider Line & Author Details */}
            <div className="pt-6 border-t border-neutral-800 space-y-1">
              <div className="text-lg sm:text-xl font-medium text-white">
                {siteConfig.founder.name}
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 font-light">
                {siteConfig.founder.role} • {siteConfig.founder.location}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
