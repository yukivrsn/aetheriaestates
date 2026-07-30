'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Award, Compass, Sparkles, Eye, CheckCircle2 } from 'lucide-react';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { FloatingSearch } from '../ui/FloatingSearch';
import { useMousePosition } from '@/hooks/useMousePosition';
import { FilterState } from '@/types';

interface HeroSectionProps {
  onSearchChange: (filters: Partial<FilterState>) => void;
  onOpenInquiry: () => void;
}

export function HeroSection({ onSearchChange, onOpenInquiry }: HeroSectionProps) {
  const mousePosition = useMousePosition();

  const stats = [
    { value: '$4.8B+', label: 'Exclusive Assets' },
    { value: '180+', label: 'Private Estates' },
    { value: '99.4%', label: 'Discreet Closings' },
    { value: '24/7', label: 'Sovereign Concierge' },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen pt-28 pb-16 px-4 sm:px-8 lg:px-12 flex flex-col justify-between overflow-hidden bg-[#08090B]"
    >
      {/* HIGH-IMPACT ARCHITECTURAL PHOTOGRAPHY BACKGROUND WITH SOFT PARALLAX */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: mousePosition.normalizedX * 15,
            y: mousePosition.normalizedY * 15,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          className="relative w-full h-full scale-105"
        >
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=90"
            alt="Ultra Luxury Architectural Villa"
            className="w-full h-full object-cover opacity-45 brightness-90 filter"
          />
          {/* GRADIENT OVERLAYS FOR LUXURY DARK MODE READABILITY */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        </motion.div>
      </div>

      {/* BACKGROUND AMBIENT GOLDEN GLOWS */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#D4AF37]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* HERO MAIN FOREGROUND CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between min-h-[calc(100vh-12rem)]">
        
        {/* TOP CONTENT GRID: HEADLINE & FLOATING GLASS ARCHITECTURAL CARD */}
        <div className="grid lg:grid-cols-12 gap-12 items-center pt-4 sm:pt-8">
          
          {/* LEFT: TEXT & CTA */}
          <div className="lg:col-span-7 flex flex-col items-center sm:items-start text-center sm:text-left gap-6">
            <LuxuryBadge variant="gold">
              <Sparkles className="w-3.5 h-3.5" />
              2026 Sovereign Architectural Collection
            </LuxuryBadge>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extralight text-white tracking-tight leading-[1.08]"
            >
              Architectural <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Mastery Redefined.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base font-light text-white/70 max-w-lg leading-relaxed"
            >
              Curated modern luxury villas, floating penthouses, and autonomous smart estates engineered with Porsche precision and Apple purity.
            </motion.p>

            {/* CTA BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 pt-2"
            >
              <a
                href="#properties"
                className="px-7 py-3.5 rounded-full text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:scale-105 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] flex items-center gap-2"
              >
                Explore Residences <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenInquiry}
                className="px-6 py-3.5 rounded-full text-xs font-medium uppercase tracking-widest text-white/90 bg-white/5 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-all"
              >
                Private Consultation
              </button>
            </motion.div>
          </div>

          {/* RIGHT: FLOATING ARCHITECTURAL PREVIEW GLASS CARD */}
          <div className="lg:col-span-5 hidden lg:flex justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-6 rounded-3xl bg-[#121418]/80 border border-white/15 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-w-md flex flex-col gap-4 relative group"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
                  alt="Solstice Pavilion Preview"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <LuxuryBadge variant="gold">Flagship Asset</LuxuryBadge>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                  Trousdale Estates • Beverly Hills
                </span>
                <h3 className="text-xl font-light text-white">The Solstice Pavilion</h3>
                <p className="text-xs text-white/60 font-light">
                  Floating cantilevered glass masterpiece with 2,000 btl wine vault.
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                <div>
                  <span className="text-[9px] uppercase text-white/40 block">Offered At</span>
                  <span className="text-base font-medium text-[#D4AF37]">$34,500,000</span>
                </div>
                <a
                  href="#properties"
                  className="flex items-center gap-1 text-[11px] uppercase tracking-widest font-medium text-white/80 hover:text-[#D4AF37] transition-colors"
                >
                  Inspect <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* FLOATING GLASS SEARCH BAR & STATS COUNTER */}
        <div className="flex flex-col gap-8 pt-12 pb-4">
          {/* SEARCH */}
          <FloatingSearch onSearchChange={onSearchChange} />

          {/* STATS STRIP */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-black/50 border border-white/10 backdrop-blur-xl max-w-4xl mx-auto w-full text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-0.5">
                <span className="text-xl sm:text-2xl font-light text-[#D4AF37]">
                  {stat.value}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-white/50">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
