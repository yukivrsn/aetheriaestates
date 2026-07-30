import React from 'react';
import { cn } from '@/lib/utils';

interface LuxuryBadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'glass' | 'dark';
  className?: string;
}

export function LuxuryBadge({
  children,
  variant = 'gold',
  className,
}: LuxuryBadgeProps) {
  const baseStyles =
    'inline-flex items-center gap-1.5 px-3 py-1 text-[10px] sm:text-xs tracking-widest uppercase font-medium rounded-full backdrop-blur-md transition-all duration-300';

  const variants = {
    gold: 'bg-gradient-to-r from-[#D4AF37]/20 to-[#C5A059]/10 text-[#E5C158] border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.15)]',
    glass: 'bg-white/10 text-white/90 border border-white/20 hover:border-white/40',
    dark: 'bg-black/60 text-white/80 border border-white/10',
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
      {children}
    </span>
  );
}
