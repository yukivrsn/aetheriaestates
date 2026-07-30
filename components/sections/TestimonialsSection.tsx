'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/data/testimonials';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { Quote, Star, ShieldCheck } from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section className="py-24 px-4 sm:px-8 lg:px-12 bg-[#0B0C0E] text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* HEADER */}
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
          <LuxuryBadge variant="gold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Client Endorsements
          </LuxuryBadge>

          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Reflections From Our <br />
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
              Sovereign Beneficiaries
            </span>
          </h2>
        </div>

        {/* TESTIMONIAL CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-3xl bg-[#121418]/60 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-[#D4AF37]" />
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.clientName}
                  className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/50"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">{item.clientName}</span>
                  <span className="text-[10px] text-white/50">{item.clientTitle}</span>
                  <span className="text-[9px] text-[#D4AF37] mt-0.5 font-light">
                    Acquisition: {item.propertyPurchased}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
