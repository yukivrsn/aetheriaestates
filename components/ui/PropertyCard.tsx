'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Bed, Bath, Maximize2, MapPin, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Property } from '@/types';
import { LuxuryBadge } from './LuxuryBadge';
import { formatNumber } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
}

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) => (prev - 1 + property.images.length) % property.images.length
    );
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(property)}
      className="group relative cursor-pointer rounded-2xl overflow-hidden bg-[#121417]/80 border border-white/10 hover:border-[#D4AF37]/50 shadow-2xl backdrop-blur-md flex flex-col justify-between"
    >
      {/* CARD IMAGE CONTAINER WITH CAROUSEL CONTROLS */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* TOP BADGES */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <LuxuryBadge variant={property.isExclusive ? 'gold' : 'glass'}>
            {property.category}
          </LuxuryBadge>

          <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/70 text-white/80 border border-white/10 backdrop-blur-md">
            {property.status}
          </span>
        </div>

        {/* IMAGE CAROUSEL ARROWS */}
        {property.images.length > 1 && (
          <div className="absolute inset-0 flex items-center justify-between px-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={prevImage}
              aria-label="Previous Image"
              className="p-2 rounded-full bg-black/60 text-white border border-white/20 hover:bg-black transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Next Image"
              className="p-2 rounded-full bg-black/60 text-white border border-white/20 hover:bg-black transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* IMAGE DOT INDICATORS */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
            {property.images.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? 'bg-[#D4AF37] w-4' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* CARD CONTENT BODY */}
      <div className="p-6 flex flex-col justify-between flex-grow gap-4">
        <div>
          {/* LOCATION */}
          <div className="flex items-center gap-1.5 text-xs text-white/50 mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>
              {property.location.neighborhood}, {property.location.city}
            </span>
          </div>

          {/* TITLE */}
          <h3 className="text-xl font-light tracking-wide text-white group-hover:text-[#D4AF37] transition-colors">
            {property.title}
          </h3>

          <p className="text-xs text-white/60 font-light line-clamp-1 mt-1">
            {property.tagline}
          </p>
        </div>

        {/* SPECS GRID */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-xs text-white/70">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-white/40" />
            <span>{property.specs.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-white/40" />
            <span>{property.specs.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-white/40" />
            <span>{formatNumber(property.specs.areaSqFt)} sqft</span>
          </div>
        </div>

        {/* FOOTER PRICE & DETAILS BUTTON */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-white/40 block">
              Offering Price
            </span>
            <span className="text-lg font-medium text-[#D4AF37]">
              {property.formattedPrice}
            </span>
          </div>

          <button
            onClick={() => onSelect(property)}
            className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium text-white/90 group-hover:text-[#D4AF37] transition-colors"
          >
            <span>Explore</span>
            <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
