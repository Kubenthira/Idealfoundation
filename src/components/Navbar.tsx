import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { Globe, Menu, X } from 'lucide-react';
import logo from '../assets/images/logo.png';

export const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#events", label: t.nav.events },
    { href: "#schemes", label: t.nav.schemes },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className="flex items-center space-x-2">
              <img 
                src={logo} 
                alt="Ideal Foundation" 
                className="h-12 w-auto rounded-lg shadow-sm"
                onError={(e) => {
                  // Fallback if logo.png is blank or missing
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="flex flex-col">
                <span className="text-xl font-black text-gray-900 tracking-tight leading-none">IDEAL</span>
                <span className="text-[10px] font-bold text-pink-600 uppercase tracking-widest mt-0.5">Foundation</span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-pink-600 hover:bg-pink-50/50 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Language Toggle & Mobile Hamburger */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 bg-pink-50 text-pink-700 px-4 py-2 rounded-full font-bold text-xs sm:text-sm hover:bg-pink-100 transition-colors border border-pink-100/30"
              aria-label="Toggle Language"
            >
              <Globe className="w-4 h-4 shrink-0" />
              <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-gray-600 hover:text-pink-600 hover:bg-pink-50 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute top-full left-0 w-full z-40 animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-pink-600 hover:bg-pink-50 px-4 py-3 rounded-xl text-base font-bold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
