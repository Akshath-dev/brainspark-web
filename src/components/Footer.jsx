import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function Footer({ onOpenTrialModal }) {
  return (
    <footer className="bg-[#0E0D0B] text-neutral-400 pt-20 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="BrainSpark Logo"
                className="h-8 w-auto object-contain brightness-110"
              />
              <span className="text-2xl font-serif tracking-tight text-white italic">
                BrainSpark
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-sm leading-relaxed">
              BrainSpark is a modern cognitive development academy empowering children ages 4–14+ with strategic decision making, spatial intelligence, and focus through Chess, Juggling, Speedcubing, and Mind Puzzles.
            </p>
            <div className="text-xs text-sand-400 font-medium pt-1">
              Founder: {siteConfig.founder.name} • {siteConfig.founder.location}
            </div>
          </div>

          {/* Col 1: Home */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">Disciplines</a></li>
              <li><a href="#events" className="hover:text-white transition-colors">Events & Workshops</a></li>
              <li><a href="#insights" className="hover:text-white transition-colors">Cognitive Journal</a></li>
            </ul>
          </div>

          {/* Col 2: Pathways */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Age Pathways
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li><a href="#disciplines" className="hover:text-white transition-colors">Junior (Ages 4–6)</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">Explorer (Ages 6–8)</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">Master (Ages 8–12)</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">Advanced (Ages 12+)</a></li>
            </ul>
          </div>

          {/* Col 3: Disciplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Core Disciplines
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light">
              <li><a href="#disciplines" className="hover:text-white transition-colors">♟️ Chess Mastery</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">🤹 Juggling & Flow</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">🧊 Speedcubing</a></li>
              <li><a href="#disciplines" className="hover:text-white transition-colors">🧩 Logic Puzzles</a></li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.contact.rawPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 text-sand-400 font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp: {siteConfig.contact.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-1 flex-shrink-0 text-neutral-500" />
                <span>{siteConfig.contact.locationDetail}</span>
              </li>
              <li>
                <span className="text-neutral-500">{siteConfig.contact.workingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-light">
          <div>
            © {new Date().getFullYear()} BrainSpark. All rights reserved.
          </div>
          <div>
            Train Young Minds. Build Future Thinkers.
          </div>
        </div>

      </div>
    </footer>
  );
}
