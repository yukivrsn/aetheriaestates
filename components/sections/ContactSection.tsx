'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, PhoneCall, Mail, Calendar, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { InquiryFormData } from '@/types';

interface ContactSectionProps {
  initialPropertyTitle?: string;
}

export function ContactSection({ initialPropertyTitle }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    propertyCategory: 'Hillside Villa',
    budgetRange: '$25M - $50M',
    preferredContact: 'email',
    message: initialPropertyTitle
      ? `Inquiring about private dossier for: ${initialPropertyTitle}`
      : '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 lg:px-12 bg-[#090A0D] text-white relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        {/* LEFT COLUMN: CONCIERGE INFORMATION */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <LuxuryBadge variant="gold">
              <Lock className="w-3.5 h-3.5" />
              Encrypted Inquiry Protocol
            </LuxuryBadge>

            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Initiate Private <br />
              <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5E6C8] to-[#D4AF37]">
                Concierge Consultation
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed max-w-lg">
              Whether acquiring a trophy asset in Monaco, commissioning a custom cantilever residence in Beverly Hills, or managing a family office real estate portfolio, our Senior Partners are at your immediate disposal.
            </p>
          </div>

          <div className="flex flex-col gap-6 pt-4 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-xs">
                <span className="text-white/40 uppercase">Direct Private Line</span>
                <span className="text-sm font-medium text-white">+1 (800) 555-0199</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-xs">
                <span className="text-white/40 uppercase">Confidential Email</span>
                <span className="text-sm font-medium text-white">concierge@aetheriaestates.com</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-xs">
                <span className="text-white/40 uppercase">Beverly Hills HQ</span>
                <span className="text-sm font-medium text-white">450 North Rodeo Drive, Suite 900</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INQUIRY FORM */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#121418]/90 border border-white/15 backdrop-blur-2xl shadow-2xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-4 py-12"
            >
              <CheckCircle2 className="w-16 h-16 text-[#D4AF37]" />
              <h3 className="text-2xl font-light text-white">Inquiry Received Confidentially</h3>
              <p className="text-xs text-white/60 font-light max-w-md">
                Thank you, {formData.fullName}. A Senior Managing Partner has been assigned to your request and will contact you via {formData.preferredContact} within 2 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-full text-xs uppercase tracking-widest text-black bg-[#D4AF37] font-medium"
              >
                Submit Additional Request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h3 className="text-xl font-light text-white mb-2">Private Dossier Request</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lord Alexander Sterling"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-all font-light"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">
                    Confidential Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sterling@sovereign.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-all font-light"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">
                    Direct Telephone
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-all font-light"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">
                    Target Acquisition Tier
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full bg-[#1A1C22] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all font-light"
                  >
                    <option value="$15M - $30M">$15M - $30M</option>
                    <option value="$30M - $50M">$30M - $50M</option>
                    <option value="$50M - $100M+">$50M - $100M+</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-white/50">
                  Specific Requirements / Preferred Properties
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail preferred locations, architectural style, helipad access, or privacy requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] transition-all font-light resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl text-xs font-medium uppercase tracking-widest text-black bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:scale-102 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)] mt-2"
              >
                <Send className="w-4 h-4" /> Dispatch Confidential Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
