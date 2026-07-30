'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onOpenSearch?: () => void;
  onOpenInquiry?: () => void;
}

export function Navbar({ onOpenSearch, onOpenInquiry }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Properties', href: '#properties' },
    { name: 'Collections', href: '#collections' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Map', href: '#map' },
    { name: 'Journal', href: '#journal' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-4 sm:px-8 lg:px-12',
          isScrolled
            ? 'bg-black/75 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* BRAND LOGO */}
          <a href="#hero" className="flex flex-col group">
            <span className="text-xl sm:text-2xl font-light tracking-[0.25em] text-white flex items-center gap-1.5">
              AETHERIA <span className="text-[#D4AF37] text-2xl font-normal">.</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/50 group-hover:text-[#D4AF37] transition-colors">
              Estates & Residences
            </span>
          </a>

          {/* DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] font-light text-white/70 hover:text-white hover:border-b border-[#D4AF37] py-1 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Toggle */}
            <button
              onClick={onOpenSearch}
              aria-label="Open Search"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 backdrop-blur-md transition-all"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 backdrop-blur-md transition-all"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#D4AF37]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Private Inquiry Button */}
            <button
              onClick={onOpenInquiry}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:from-[#E5C158] hover:to-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all hover:scale-105"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Private Inquiry
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
              className="lg:hidden p-2.5 rounded-full bg-white/10 text-white border border-white/20"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER NAVIGATION */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl pt-24 px-6 pb-12 flex flex-col justify-between lg:hidden"
          >
            <div className="flex flex-col gap-6">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                Navigation Menu
              </span>
              <nav className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-light text-white/90 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry?.();
                }}
                className="w-full py-4 rounded-xl text-center text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158]"
              >
                Schedule Private Consultation
              </button>
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>Beverly Hills • Monaco • Tokyo</span>
                <span>+1 (800) 555-0199</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
