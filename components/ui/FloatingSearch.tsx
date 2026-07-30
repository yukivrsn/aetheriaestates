'use client';

import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign, SlidersHorizontal, X } from 'lucide-react';
import { FilterState } from '@/types';
import { cn } from '@/lib/utils';

interface FloatingSearchProps {
  onSearchChange: (filters: Partial<FilterState>) => void;
  className?: string;
}

export function FloatingSearch({ onSearchChange, className }: FloatingSearchProps) {
  const [location, setLocation] = useState('All');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [keyword, setKeyword] = useState('');

  const locations = ['All', 'Beverly Hills', 'Monaco', 'New York', 'Aspen', 'Lake Como', 'Dubai'];
  const categories = ['All', 'Villa', 'Penthouse', 'Beach House', 'Smart Estate'];
  const priceRanges = ['All', '< $35M', '$35M - $50M', '> $50M'];

  const handleApply = () => {
    let maxPrice = 100000000;
    let minPrice = 0;

    if (priceRange === '< $35M') {
      maxPrice = 35000000;
    } else if (priceRange === '$35M - $50M') {
      minPrice = 35000000;
      maxPrice = 50000000;
    } else if (priceRange === '> $50M') {
      minPrice = 50000000;
    }

    onSearchChange({
      location: location === 'All' ? '' : location,
      category: category === 'All' ? '' : category,
      minPrice,
      maxPrice,
      searchQuery: keyword,
    });
  };

  const handleReset = () => {
    setLocation('All');
    setCategory('All');
    setPriceRange('All');
    setKeyword('');
    onSearchChange({
      location: '',
      category: '',
      minPrice: 0,
      maxPrice: 100000000,
      searchQuery: '',
    });
  };

  return (
    <div
      className={cn(
        'w-full max-w-4xl mx-auto rounded-2xl sm:rounded-full bg-[#141619]/90 border border-white/15 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-3 sm:p-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-white transition-all',
        className
      )}
    >
      {/* KEYWORD SEARCH */}
      <div className="flex items-center gap-2 px-3 py-2 w-full sm:w-auto flex-1 border-b sm:border-b-0 sm:border-r border-white/10">
        <Search className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
        <input
          type="text"
          placeholder="Search architecture, keyword..."
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
            onSearchChange({ searchQuery: e.target.value });
          }}
          className="bg-transparent text-xs text-white placeholder-white/40 focus:outline-none w-full font-light"
        />
      </div>

      {/* LOCATION SELECT */}
      <div className="flex items-center gap-2 px-3 py-2 w-full sm:w-auto border-b sm:border-b-0 sm:border-r border-white/10">
        <MapPin className="w-4 h-4 text-white/40 flex-shrink-0" />
        <select
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            onSearchChange({ location: e.target.value === 'All' ? '' : e.target.value });
          }}
          className="bg-transparent text-xs text-white/90 focus:outline-none cursor-pointer font-light w-full"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc} className="bg-[#141619] text-white">
              {loc === 'All' ? 'Location: Any' : loc}
            </option>
          ))}
        </select>
      </div>

      {/* CATEGORY SELECT */}
      <div className="flex items-center gap-2 px-3 py-2 w-full sm:w-auto border-b sm:border-b-0 sm:border-r border-white/10">
        <Home className="w-4 h-4 text-white/40 flex-shrink-0" />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            onSearchChange({ category: e.target.value === 'All' ? '' : e.target.value });
          }}
          className="bg-transparent text-xs text-white/90 focus:outline-none cursor-pointer font-light w-full"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat} className="bg-[#141619] text-white">
              {cat === 'All' ? 'Type: All Estates' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* PRICE RANGE SELECT */}
      <div className="flex items-center gap-2 px-3 py-2 w-full sm:w-auto">
        <DollarSign className="w-4 h-4 text-white/40 flex-shrink-0" />
        <select
          value={priceRange}
          onChange={(e) => {
            setPriceRange(e.target.value);
            handleApply();
          }}
          className="bg-transparent text-xs text-white/90 focus:outline-none cursor-pointer font-light w-full"
        >
          {priceRanges.map((pr) => (
            <option key={pr} value={pr} className="bg-[#141619] text-white">
              {pr === 'All' ? 'Price: Any Tier' : pr}
            </option>
          ))}
        </select>
      </div>

      {/* APPLY & RESET BUTTONS */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end px-2">
        <button
          onClick={handleReset}
          aria-label="Reset Filters"
          className="p-2.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>
        <button
          onClick={handleApply}
          className="px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:scale-105 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] flex-shrink-0"
        >
          Explore
        </button>
      </div>
    </div>
  );
}
