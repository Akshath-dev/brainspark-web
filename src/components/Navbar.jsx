import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

export default function Navbar({ onOpenTrialModal }) {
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
    { name: 'Events', href: '#events' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#090D18]/95 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-lg' 
        : 'bg-[#090D18] py-4 border-b border-slate-800/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo (Matching Image 1) */}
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

        {/* Center Navigation Links (Matching Image 1) */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs sm:text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action Button (Gold "Book Free Trial" matching Image 1) */}
        <div className="hidden sm:flex items-center gap-3">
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
            onClick={() => onOpenTrialModal()}
            className="px-3.5 py-2 rounded-full bg-gold-400 text-slate-950 font-bold text-xs"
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
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block text-sm font-medium text-slate-200 hover:text-gold-400 py-1.5"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800">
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
