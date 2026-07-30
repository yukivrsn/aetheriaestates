'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Property, FilterState } from '@/types';
import { PROPERTIES } from '@/data/properties';
import { PropertyCard } from '../ui/PropertyCard';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

interface FeaturedSectionProps {
  filters: FilterState;
  onSelectProperty: (property: Property) => void;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
}

export function FeaturedSection({
  filters,
  onSelectProperty,
  onFilterChange,
}: FeaturedSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Villa', 'Penthouse', 'Beach House', 'Smart Estate'];

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((prop) => {
      // Category filter
      if (activeTab !== 'All' && prop.category !== activeTab) return false;
      if (filters.category && prop.category !== filters.category) return false;

      // Location filter
      if (
        filters.location &&
        !prop.location.city.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }

      // Price filter
      if (filters.minPrice && prop.price < filters.minPrice) return false;
      if (filters.maxPrice && prop.price > filters.maxPrice) return false;

      // Search query
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(q);
        const matchesTagline = prop.tagline.toLowerCase().includes(q);
        const matchesLocation = prop.location.city.toLowerCase().includes(q);
        if (!matchesTitle && !matchesTagline && !matchesLocation) return false;
      }

      return true;
    });
  }, [activeTab, filters]);

  return (
    <section id="properties" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#0C0E11] text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <LuxuryBadge variant="gold">
              <Sparkles className="w-3 h-3" />
              Curated Portfolio
            </LuxuryBadge>
            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Featured Sovereign <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Residences & Estates
              </span>
            </h2>
          </div>

          {/* CATEGORY FILTER PILLS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveTab(cat);
                  onFilterChange({ category: cat === 'All' ? '' : cat });
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-widest transition-all flex-shrink-0 ${
                  activeTab === cat
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                    : 'bg-white/5 text-white/70 hover:text-white border border-white/10 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS GRID */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="p-16 rounded-3xl bg-white/5 border border-white/10 text-center flex flex-col items-center gap-4">
            <SlidersHorizontal className="w-8 h-8 text-[#D4AF37]" />
            <h3 className="text-xl font-light">No Estates Match Your Specific Criteria</h3>
            <p className="text-xs text-white/50 max-w-md font-light">
              Try adjusting your price range or location filter, or contact our private concierge for confidential off-market listings.
            </p>
            <button
              onClick={() => onFilterChange({ location: '', category: '', searchQuery: '', minPrice: 0, maxPrice: 100000000 })}
              className="px-6 py-2.5 rounded-full text-xs uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] font-medium"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
