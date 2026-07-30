'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Car,
  Calendar,
  Compass,
  CheckCircle2,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { Property } from '@/types';
import { formatNumber } from '@/lib/utils';
import { LuxuryBadge } from './LuxuryBadge';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  onInquire: (propertyTitle: string) => void;
}

export function PropertyModal({
  property,
  onClose,
  onInquire,
}: PropertyModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto bg-black/90 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#0E1013] border border-white/15 rounded-3xl shadow-2xl p-6 sm:p-8 text-white flex flex-col gap-8 scrollbar-thin"
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-6 right-6 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* TOP SECTION: IMAGE GALLERY */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black border border-white/10">
              <img
                src={property.images[selectedImage]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <LuxuryBadge variant="gold">{property.category}</LuxuryBadge>
                <LuxuryBadge variant="glass">{property.status}</LuxuryBadge>
              </div>
            </div>

            {/* GALLERY THUMBNAILS */}
            {property.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-24 h-16 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImage === idx
                        ? 'border-[#D4AF37] opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* HEADER DETAILS */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-[#D4AF37] uppercase tracking-widest font-medium">
                <MapPin className="w-4 h-4" />
                <span>
                  {property.location.neighborhood}, {property.location.city},{' '}
                  {property.location.country}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide">
                {property.title}
              </h2>
              <p className="text-sm text-white/60 font-light max-w-2xl">
                {property.tagline}
              </p>
            </div>

            <div className="flex flex-col lg:items-end gap-1">
              <span className="text-xs uppercase tracking-widest text-white/40">
                Offered At
              </span>
              <span className="text-3xl font-medium text-[#D4AF37]">
                {property.formattedPrice}
              </span>
            </div>
          </div>

          {/* SPECS HIGHLIGHTS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="flex flex-col items-center gap-1">
              <Bed className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-lg font-medium">{property.specs.beds}</span>
              <span className="text-[10px] uppercase text-white/40">Bedrooms</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Bath className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-lg font-medium">{property.specs.baths}</span>
              <span className="text-[10px] uppercase text-white/40">Bathrooms</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Maximize2 className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-lg font-medium">{formatNumber(property.specs.areaSqFt)}</span>
              <span className="text-[10px] uppercase text-white/40">Interior SqFt</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Car className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-lg font-medium">{property.specs.garageCount}</span>
              <span className="text-[10px] uppercase text-white/40">Garage Bays</span>
            </div>
            <div className="flex flex-col items-center gap-1 col-span-2 sm:col-span-1">
              <Calendar className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-lg font-medium">{property.specs.yearBuilt}</span>
              <span className="text-[10px] uppercase text-white/40">Year Built</span>
            </div>
          </div>

          {/* ARCHITECT & DESCRIPTION */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <h3 className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium">
                Architectural Overview
              </h3>
              <p className="text-sm text-white/80 font-light leading-relaxed">
                {property.description}
              </p>

              <div className="mt-4 flex flex-col gap-3">
                <h4 className="text-xs uppercase tracking-widest text-white/50">
                  Key Residence Features
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {property.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT CONCIERGE CARD */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-white/10 via-white/5 to-transparent border border-white/15 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="uppercase tracking-widest">Discreet Concierge</span>
                </div>
                <h4 className="text-lg font-light">Interested in this property?</h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  Architect: <strong className="text-white">{property.architect}</strong>
                </p>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  Request a confidential presentation dossier or schedule a private physical or virtual tour with our Senior Partner.
                </p>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onInquire(property.title);
                }}
                className="w-full py-3.5 rounded-xl text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:scale-102 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Schedule Confidential Tour
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
