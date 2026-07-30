'use client';

import React, { useState } from 'react';
import { Send, Globe, Shield, Check, Compass, Share2 } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#08090B] text-white border-t border-white/10 pt-20 pb-12 px-6 sm:px-12 relative overflow-hidden">
      {/* BACKGROUND AMBIENT GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-[#D4AF37]/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* TOP NEWSLETTER & BRAND STATEMENT */}
        <div className="grid lg:grid-cols-2 gap-12 items-end border-b border-white/10 pb-16">
          <div className="flex flex-col gap-4">
            <span className="text-2xl font-light tracking-[0.25em] text-white flex items-center gap-1.5">
              AETHERIA <span className="text-[#D4AF37]">.</span>
            </span>
            <p className="text-xs text-white/50 font-light max-w-md leading-relaxed">
              Curating sovereign architectural sanctuaries for private individuals, family offices, and architectural collectors globally.
            </p>
          </div>

          {/* NEWSLETTER FORM */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
              Private Architectural Gazette
            </span>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                placeholder="Enter confidential email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-full px-5 py-3 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] transition-all font-light"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:scale-105 transition-all flex items-center gap-2 flex-shrink-0"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4 text-black" /> Subscribed
                  </>
                ) : (
                  <>
                    Subscribe <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
            {subscribed && (
              <span className="text-[11px] text-[#D4AF37] font-light">
                Welcome to Aetheria Gazette. Your invitation code has been dispatched.
              </span>
            )}
          </div>
        </div>

        {/* MIDDLE LINKS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs font-light">
          {/* COLUMN 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-white/40 font-medium">
              Global Offices
            </h4>
            <ul className="flex flex-col gap-2.5 text-white/70">
              <li>Beverly Hills (HQ) — Rodeo Dr</li>
              <li>Monaco — Cap-Ferrat</li>
              <li>Tokyo — Ginza Tower</li>
              <li>Aspen — Red Mountain</li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-white/40 font-medium">
              Portfolio
            </h4>
            <ul className="flex flex-col gap-2.5 text-white/70">
              <li>
                <a href="#properties" className="hover:text-[#D4AF37] transition-colors">
                  Hillside Cantilever Villas
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#D4AF37] transition-colors">
                  Triplex Sky Penthouses
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#D4AF37] transition-colors">
                  Private Island Sanctuaries
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#D4AF37] transition-colors">
                  Smart Autonomous Estates
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-white/40 font-medium">
              Sovereign Services
            </h4>
            <ul className="flex flex-col gap-2.5 text-white/70">
              <li>Off-Market Acquisitions</li>
              <li>Architectural Provenance Audit</li>
              <li>Discreet Family Office Advisory</li>
              <li>Private Helicopter & Yacht Transfers</li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-white/40 font-medium">
              Connect
            </h4>
            <div className="flex items-center gap-3 text-white/70">
              <a
                href="#"
                aria-label="Global Presence"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Share Portfolio"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Sovereign Shield"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
              >
                <Shield className="w-4 h-4" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/40 mt-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Currency: USD ($)</span>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & LEGAL */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10 text-[11px] text-white/40">
          <span>
            © {new Date().getFullYear()} AETHERIA ESTATES LLC. All Rights Reserved. Inspired by Apple & Porsche Aesthetics.
          </span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Acquisition
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
