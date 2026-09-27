import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Heart } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function FooterSection({ onOpenTrialModal, onOpenParentPortal }) {
  return (
    <footer id="contact" className="bg-[#060913] text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="BrainSpark Logo"
                className="h-9 w-auto object-contain"
              />
              <div>
                <span className="text-xl font-bold tracking-tight text-white block">
                  Brain<span className="text-gold-400">Spark</span>
                </span>
                <span className="text-[9px] tracking-[0.2em] font-semibold text-slate-400 uppercase">
                  Ignite Young Minds.
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Cognitive skill development academy for children, where fun meets focus. Building future thinkers through active brain games.
            </p>
          </div>

          {/* Col 1: Programs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Programs
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#programs" className="hover:text-gold-400 transition-colors">Chess</a></li>
              <li><a href="#programs" className="hover:text-gold-400 transition-colors">Speedcubing</a></li>
              <li><a href="#programs" className="hover:text-gold-400 transition-colors">Logic Puzzles</a></li>
              <li><a href="#programs" className="hover:text-gold-400 transition-colors">Memory Games</a></li>
              <li><a href="#programs" className="hover:text-gold-400 transition-colors">Juggling</a></li>
            </ul>
          </div>

          {/* Col 2: For Parents */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              For Parents
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <button onClick={() => onOpenTrialModal()} className="hover:text-gold-400 transition-colors text-left">
                  Book a Trial
                </button>
              </li>
              <li>
                <button onClick={onOpenParentPortal} className="hover:text-cyan-400 transition-colors text-left text-cyan-300 font-medium">
                  Parent Portal Demo 📊
                </button>
              </li>
              <li><a href="#about" className="hover:text-gold-400 transition-colors">FAQs</a></li>
              <li><a href="#programs" className="hover:text-gold-400 transition-colors">Fees & Batches</a></li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
              <li><a href="#events" className="hover:text-gold-400 transition-colors">Events</a></li>
              <li><span className="text-slate-500">Careers</span></li>
            </ul>
          </div>

          {/* Col 4: Follow Us & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact & Follow
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <span>Bengaluru, Karnataka</span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.contact.rawPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2 text-gold-400 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>+91 6361 232 404</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Mail className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <span>admissions@brainspark.academy</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-light">
          <div>
            © {new Date().getFullYear()} BrainSpark. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Ignite Young Minds.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
