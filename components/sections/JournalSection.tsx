'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { BookOpen, ArrowUpRight } from 'lucide-react';

export function JournalSection() {
  return (
    <section id="journal" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#090A0D] text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <LuxuryBadge variant="gold">
              <BookOpen className="w-3.5 h-3.5" />
              Aetheria Gazette
            </LuxuryBadge>

            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Architectural Insights & <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Market Intelligence
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-light text-white/50 max-w-md">
            Analysis on modern cantilever engineering, private island acquisition legalities, and off-market sovereign wealth trends.
          </p>
        </div>

        {/* ARTICLES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <motion.article
              key={article.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#121418]/80 border border-white/10 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <LuxuryBadge variant="glass">{article.category}</LuxuryBadge>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-grow gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[11px] text-white/40 font-light">
                    <span>{article.publishedDate}</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-lg font-light text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-white/60 font-light line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      className="w-7 h-7 rounded-full object-cover border border-white/20"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-white/90">
                        {article.author.name}
                      </span>
                      <span className="text-[9px] text-white/40">
                        {article.author.role}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#D4AF37] transition-colors" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
