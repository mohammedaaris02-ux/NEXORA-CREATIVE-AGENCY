'use client';

import { Sparkles, ArrowRight, Zap, Target, Star, Compass } from 'lucide-react';

const HIGHLIGHTS = [
  { label: 'STRATEGY', bg: 'bg-[#EAF3FF]', text: 'text-[#3478F6]', border: 'border-[#3478F6]/20' },
  { label: 'UI/UX DESIGN', bg: 'bg-[#FFF0B8]', text: 'text-[#17243A]', border: 'border-[#FFC857]/50' },
  { label: 'FULL-STACK TECH', bg: 'bg-[#EAF3FF]', text: 'text-[#3478F6]', border: 'border-[#3478F6]/20' },
  { label: 'BRAND IDENTITY', bg: 'bg-[#FFE7D8]', text: 'text-[#FF8A3D]', border: 'border-[#FF8A3D]/30' },
  { label: 'HIGH PERFORMANCE', bg: 'bg-[#FFF8E9]', text: 'text-[#17243A]', border: 'border-[#17243A]/10' },
];

export default function BrandStatement() {
  return (
    <div className="relative py-8 bg-[#FFF8E9] border-y border-[#17243A]/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF8A3D]" />
            <span className="font-heading font-extrabold text-xs sm:text-sm tracking-wider uppercase text-[#17243A]">
              CREATIVE DISCIPLINARY FOCUS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item.label}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-bold tracking-wide border shadow-xs transition-transform hover:scale-105 ${item.bg} ${item.text} ${item.border}`}
              >
                <Sparkles className="w-3 h-3 opacity-70" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
