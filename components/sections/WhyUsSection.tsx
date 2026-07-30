'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Compass, Sparkles, Award, Lock, Zap } from 'lucide-react';
import { LuxuryBadge } from '../ui/LuxuryBadge';

export function WhyUsSection() {
  const pillars = [
    {
      icon: Lock,
      title: 'Off-Market Privileges',
      description:
        'Over 60% of our portfolio comprises confidential trophy assets never exposed to public listing portals or web scrapers.',
      badge: 'Discreet Tier',
    },
    {
      icon: Compass,
      title: 'Architectural Provenance',
      description:
        'Every estate is vetted for structural mastery, created by Pritzker Prize laureates and visionary architectural studios.',
      badge: 'Vetted Quality',
    },
    {
      icon: ShieldCheck,
      title: 'Sovereign Concierge',
      description:
        'Dedicated 24/7 family office assistance covering helicopter transport, cross-border tax structuring, and security audits.',
      badge: 'White Glove',
    },
    {
      icon: Zap,
      title: 'Autonomous Innovation',
      description:
        'State-of-the-art zero-emission energy storage, oxygenated master suites, and AI biometric security integration.',
      badge: 'Next Gen Tech',
    },
  ];

  return (
    <section id="why-us" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#090A0C] text-white relative overflow-hidden">
      {/* GLOW DECORATION */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* HEADER */}
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <LuxuryBadge variant="gold">
            <Award className="w-3.5 h-3.5" />
            The Aetheria Standard
          </LuxuryBadge>

          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Why Discerning Collectors <br />
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
              Entrust Their Legacy To Us
            </span>
          </h2>

          <p className="text-xs sm:text-sm font-light text-white/60 leading-relaxed">
            Inspired by Porsche’s engineering rigor and Apple’s immaculate polish, Aetheria operates at the intersection of architectural grandeur and private wealth management.
          </p>
        </div>

        {/* 4 PILLARS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-3xl bg-[#121418]/60 border border-white/10 hover:border-[#D4AF37]/40 backdrop-blur-xl shadow-2xl flex flex-col justify-between gap-6 group"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-white/5 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-light text-white group-hover:text-[#D4AF37] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                    {pillar.badge}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
