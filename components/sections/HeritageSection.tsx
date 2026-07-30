'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Sparkles, Building, Layers } from 'lucide-react';
import { LuxuryBadge } from '../ui/LuxuryBadge';

export function HeritageSection() {
  return (
    <section id="heritage" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#0B0C0F] text-white relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT COLUMN: ARCHITECTURAL VISUAL */}
        <div className="relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
              alt="Architectural Mastery"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>

          {/* OVERLAY FLOATING STAT CARD */}
          <div className="absolute -bottom-8 -right-4 sm:right-8 p-6 rounded-2xl bg-[#14161B]/95 border border-[#D4AF37]/40 backdrop-blur-2xl shadow-2xl max-w-xs flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] uppercase tracking-widest font-medium">
              <Award className="w-4 h-4" />
              <span>Sovereign Standard</span>
            </div>
            <span className="text-3xl font-light text-white">$4.8 Billion+</span>
            <span className="text-xs text-white/60 font-light">
              Cumulative private real estate transactions conducted confidentially since 2018.
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: BRAND STORY */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <LuxuryBadge variant="gold">
              <Sparkles className="w-3.5 h-3.5" />
              Heritage & Vision
            </LuxuryBadge>

            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Where Porsche Engineering <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Meets Apple Simplicity
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
              Founded in Beverly Hills with regional offices in Cap-Ferrat, Tokyo, and Aspen, Aetheria was conceived to redefine ultra-luxury real estate representation. We reject generic listings and aggressive sales pitches in favor of architectural purity, radical confidentiality, and total client autonomy.
            </p>
          </div>

          {/* VALUES LIST */}
          <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Layers className="w-4 h-4 text-[#D4AF37]" />
                <span>Zero-Noise Curation</span>
              </div>
              <p className="text-xs text-white/50 font-light leading-relaxed">
                Only top-tier architectural residences pass our 120-point structural and design audit.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Total Discretion</span>
              </div>
              <p className="text-xs text-white/50 font-light leading-relaxed">
                All inquiries are executed through encrypted protocols with dedicated family office legal support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
