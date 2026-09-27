import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, BarChart3, ShieldCheck } from 'lucide-react';

export default function Navbar({ onOpenTrialModal, onOpenParentPortal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Programs', href: '#programs' },
    { name: 'About', href: '#about' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Parent Portal 📊', onClick: onOpenParentPortal, highlight: true },
    { name: 'Events', href: '#events' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (link.onClick) {
      link.onClick();
      return;
    }
    if (link.href) {
      const target = document.querySelector(link.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#090D18]/95 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-lg' 
        : 'bg-[#090D18] py-4 border-b border-slate-800/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <img 
            src="/assets/logo.png" 
            alt="BrainSpark Logo" 
            className="h-9 sm:h-10 w-auto object-contain drop-shadow"
          />
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">
              Brain<span className="text-gold-400">Spark</span>
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.2em] font-semibold text-slate-400 uppercase mt-0.5">
              Ignite Young Minds.
            </span>
          </div>
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href || '#'}
              onClick={(e) => handleNavClick(e, link)}
              className={`text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                link.highlight 
                  ? 'text-cyan-400 hover:text-cyan-300 font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20'
                  : 'text-slate-300 hover:text-gold-400'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenParentPortal}
            className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5"
          >
            <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Parent Portal</span>
          </button>

          <button
            onClick={() => onOpenTrialModal()}
            className="px-5 py-2.5 rounded-full bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-xs sm:text-sm transition-all duration-200 shadow-md flex items-center gap-2 group hover:scale-[1.02] active:scale-[0.98]"
          >
            <Calendar className="w-4 h-4 text-slate-900" />
            <span>Book Free Trial</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={onOpenParentPortal}
            className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 font-bold text-xs"
          >
            Portal
          </button>

          <button
            onClick={() => onOpenTrialModal()}
            className="px-3 py-1.5 rounded-full bg-gold-400 text-slate-950 font-bold text-xs"
          >
            Trial
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#090D18] border-b border-slate-800 px-6 py-6 space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href || '#'}
              onClick={(e) => handleNavClick(e, link)}
              className="block text-sm font-medium text-slate-200 hover:text-gold-400 py-1.5 cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenParentPortal();
              }}
              className="w-full py-2.5 bg-slate-900 border border-slate-700 text-cyan-300 font-semibold text-xs rounded-full text-center flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Open Parent Portal Demo</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full py-3 bg-gold-400 text-slate-950 font-bold text-sm rounded-full text-center flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Free Trial (45 Min)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
