'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export function CollectionsSection() {
  const [selectedCollection, setSelectedCollection] = useState(0);

  const collections = [
    {
      id: 'villas',
      name: 'Hillside Cantilever Villas',
      subtitle: 'Defying gravity across iconic coastal bluffs and canyons',
      image:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
      count: '42 Active Residences',
      averagePrice: '$38.5M Avg',
      highlights: ['Structural Steel Ribs', 'Infinity Sky Pools', 'Zero-Framing Glass'],
    },
    {
      id: 'penthouses',
      name: 'Sky Triplex Penthouses',
      subtitle: 'Elevated sanctuaries hovering over major metropolis skylines',
      image:
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
      count: '18 Horizon Towers',
      averagePrice: '$62.0M Avg',
      highlights: ['Keycard High-Speed Lift', '360 Skylight Dome', 'Private Helipads'],
    },
    {
      id: 'beach',
      name: 'Private Beach Mansions',
      subtitle: 'Direct deep-water mooring and pristine white sand waterfronts',
      image:
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=85',
      count: '24 Coastal Reserves',
      averagePrice: '$45.0M Avg',
      highlights: ['Deepwater Yacht Mooring', 'Subsea Glazing', 'Tsunami Protection'],
    },
    {
      id: 'smart',
      name: 'Autonomous Smart Estates',
      subtitle: 'Zero-carbon energy microgrids with subterranean auto galleries',
      image:
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
      count: '15 Autonomous Hubs',
      averagePrice: '$41.8M Avg',
      highlights: ['Geothermal HVAC', 'Biometric Perimeter', 'Air Purification'],
    },
  ];

  const current = collections[selectedCollection];

  return (
    <section id="collections" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#0A0B0E] text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <LuxuryBadge variant="gold">
              <Sparkles className="w-3.5 h-3.5" />
              Signature Collections
            </LuxuryBadge>

            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Architectural Typologies <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Tailored To Your Lifestyle
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-light text-white/50 max-w-md">
            Filter by architectural typology to discover trophy assets engineered for your specific environment preference.
          </p>
        </div>

        {/* INTERACTIVE SELECTOR TABS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {collections.map((col, idx) => (
            <button
              key={col.id}
              onClick={() => setSelectedCollection(idx)}
              className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3 ${
                selectedCollection === idx
                  ? 'bg-gradient-to-br from-[#D4AF37]/20 to-white/5 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                  : 'bg-white/5 border-white/10 hover:border-white/30 text-white/70'
              }`}
            >
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                0{idx + 1}
              </span>
              <span className="text-sm font-medium text-white">{col.name}</span>
            </button>
          ))}
        </div>

        {/* FEATURED COLLECTION MAIN DISPLAY CARD */}
        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] lg:aspect-[21/9] bg-black border border-white/15 shadow-2xl flex items-end p-6 sm:p-12">
          <img
            src={current.image}
            alt={current.name}
            className="absolute inset-0 w-full h-full object-cover opacity-80 transition-all duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between w-full gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <LuxuryBadge variant="gold">{current.count}</LuxuryBadge>
                <span className="text-xs text-[#D4AF37] font-medium uppercase tracking-widest">
                  {current.averagePrice}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-light text-white">
                {current.name}
              </h3>

              <p className="text-xs sm:text-sm text-white/70 font-light max-w-lg">
                {current.subtitle}
              </p>

              <div className="flex items-center gap-2 pt-2 flex-wrap">
                {current.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/10"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#properties"
              className="px-6 py-3.5 rounded-full text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:scale-105 transition-all flex items-center gap-2 flex-shrink-0 self-start md:self-end"
            >
              Explore Typology <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
