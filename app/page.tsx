'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedSection } from '@/components/sections/FeaturedSection';
import { CollectionsSection } from '@/components/sections/CollectionsSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { MapPreviewSection } from '@/components/sections/MapPreviewSection';
import { HeritageSection } from '@/components/sections/HeritageSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { JournalSection } from '@/components/sections/JournalSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/ui/Footer';
import { PropertyModal } from '@/components/ui/PropertyModal';
import { Property, FilterState } from '@/types';

export default function Home() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [inquiryPropertyTitle, setInquiryPropertyTitle] = useState<string>('');
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    location: '',
    minPrice: 0,
    maxPrice: 100000000,
    beds: '',
    searchQuery: '',
  });

  const handleSearchChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleInquireFromModal = (title: string) => {
    setInquiryPropertyTitle(title);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInquiryDirect = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* NAVBAR */}
      <Navbar
        onOpenSearch={() => {
          const propElem = document.getElementById('properties');
          if (propElem) propElem.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenInquiry={handleOpenInquiryDirect}
      />

      {/* MAIN SECTIONS */}
      <main className="flex flex-col gap-0">
        <HeroSection
          onSearchChange={handleSearchChange}
          onOpenInquiry={handleOpenInquiryDirect}
        />

        <FeaturedSection
          filters={filters}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onFilterChange={handleSearchChange}
        />

        <CollectionsSection />

        <WhyUsSection />

        <MapPreviewSection />

        <HeritageSection />

        <TestimonialsSection />

        <JournalSection />

        <ContactSection initialPropertyTitle={inquiryPropertyTitle} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* PROPERTY MODAL */}
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onInquire={handleInquireFromModal}
      />
    </div>
  );
}
