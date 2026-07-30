'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, Shield, Sparkles, Building2 } from 'lucide-react';
import { LuxuryBadge } from '../ui/LuxuryBadge';

export function MapPreviewSection() {
  const [activeLocation, setActiveLocation] = useState(0);

  const locations = [
    {
      id: 'beverly-hills',
      name: 'Beverly Hills, CA',
      country: 'United States',
      coords: { x: '22%', y: '45%' },
      estatesCount: 14,
      avgPrice: '$34.5M',
      highlights: 'Trousdale Cantilever Hillside Estates',
      securityScore: '99.8/100',
    },
    {
      id: 'monaco',
      name: 'Cap-Ferrat & Monaco',
      country: 'Monaco',
      coords: { x: '52%', y: '38%' },
      estatesCount: 9,
      avgPrice: '$58.0M',
      highlights: 'Cliffside Deepwater Waterfronts',
      securityScore: '100/100',
    },
    {
      id: 'new-york',
      name: 'Billionaires’ Row, NY',
      country: 'United States',
      coords: { x: '30%', y: '42%' },
      estatesCount: 8,
      avgPrice: '$68.0M',
      highlights: 'Triplex High-Altitude Skylight Penthouses',
      securityScore: '98.5/100',
    },
    {
      id: 'aspen',
      name: 'Red Mountain, Aspen',
      country: 'United States',
      coords: { x: '26%', y: '40%' },
      estatesCount: 6,
      avgPrice: '$41.0M',
      highlights: 'Ski-In Ski-Out Shou Sugi Ban Refuges',
      securityScore: '99.2/100',
    },
    {
      id: 'lake-como',
      name: 'Lake Como, Lombardy',
      country: 'Italy',
      coords: { x: '54%', y: '36%' },
      estatesCount: 7,
      avgPrice: '$32.0M',
      highlights: 'Modernist Historic Glass Boathouses',
      securityScore: '98.9/100',
    },
    {
      id: 'dubai',
      name: 'Palm Jumeirah, Dubai',
      country: 'United Arab Emirates',
      coords: { x: '68%', y: '52%' },
      estatesCount: 12,
      avgPrice: '$48.5M',
      highlights: 'Private Beach Futurist Arc Mansions',
      securityScore: '99.9/100',
    },
  ];

  const current = locations[activeLocation];

  return (
    <section id="map" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#090A0C] text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <LuxuryBadge variant="gold">
              <Compass className="w-3.5 h-3.5" />
              Global Prime Locations
            </LuxuryBadge>

            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Interactive Sovereign <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Territory Map
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-light text-white/50 max-w-md">
            Click on any global hotspot pin to inspect active inventory count, private security rating, and average acquisition tier.
          </p>
        </div>

        {/* MAP VISUAL CONTAINER */}
        <div className="relative rounded-3xl bg-[#0E1014] border border-white/15 overflow-hidden p-6 sm:p-10 shadow-2xl min-h-[480px] flex flex-col justify-between">
          {/* SIMULATED DARK MODE VECTOR WORLD MAP GRID */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

          {/* LOCATION PINS */}
          {locations.map((loc, idx) => (
            <button
              key={loc.id}
              onClick={() => setActiveLocation(idx)}
              style={{ left: loc.coords.x, top: loc.coords.y }}
              aria-label={`Select ${loc.name}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
            >
              <div
                className={`relative p-2.5 rounded-full border transition-all ${
                  activeLocation === idx
                    ? 'bg-[#D4AF37] text-black border-white shadow-[0_0_25px_#D4AF37] scale-125'
                    : 'bg-black/80 text-[#D4AF37] border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-black'
                }`}
              >
                <MapPin className="w-4 h-4" />
                <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
              </div>
            </button>
          ))}

          {/* TOP BUTTON SELECTORS */}
          <div className="relative z-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {locations.map((loc, idx) => (
              <button
                key={loc.id}
                onClick={() => setActiveLocation(idx)}
                className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-widest transition-all flex-shrink-0 ${
                  activeLocation === idx
                    ? 'bg-[#D4AF37] text-black'
                    : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
                }`}
              >
                {loc.name}
              </button>
            ))}
          </div>

          {/* BOTTOM POPUP INFOCARD */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 p-6 rounded-2xl bg-black/80 border border-white/15 backdrop-blur-2xl max-w-lg mt-auto flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#D4AF37] uppercase tracking-widest font-medium">
                <Navigation className="w-3.5 h-3.5" />
                <span>{current.country}</span>
              </div>
              <LuxuryBadge variant="glass">{current.estatesCount} Active Estates</LuxuryBadge>
            </div>

            <div>
              <h3 className="text-2xl font-light text-white">{current.name}</h3>
              <p className="text-xs text-white/60 font-light mt-1">{current.highlights}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10 text-xs">
              <div>
                <span className="text-[10px] uppercase text-white/40 block">Average Value</span>
                <span className="text-lg font-medium text-[#D4AF37]">{current.avgPrice}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-white/40 block">Security Index</span>
                <span className="text-lg font-medium text-white">{current.securityScore}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
