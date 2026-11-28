'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Zap, Activity, CheckCircle2 } from 'lucide-react';

const SPECS = [
  {
    code: '[01]',
    title: 'Sub-Second Response',
    detail: 'Optimized rendering pipelines & 99+ Core Web Vitals compliance.',
  },
  {
    code: '[02]',
    title: 'Next.js 16 Architecture',
    detail: 'App Router framework, modular components, and seamless scaling.',
  },
  {
    code: '[03]',
    title: 'Fluid 60fps Motion',
    detail: 'Restrained Framer Motion transitions with zero cumulative layout shifts.',
  },
];

export default function DarkShowcase() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#101216] text-white overflow-hidden bg-grid-dark border-b border-white/[0.08]">
      {/* Precision Column Guide Lines (Architectural Grid Lines) */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between" aria-hidden="true">
        <div className="w-px h-full bg-white/[0.04]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03] hidden lg:block" />
        <div className="w-px h-full bg-white/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Technical Narrative & Spec Rows */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] text-neutral-300 text-xs font-heading font-bold tracking-wider uppercase mb-5">
              <Cpu className="w-3.5 h-3.5 text-[#3478F6]" />
              <span>PRECISION & ARCHITECTURE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
              Flawless in Motion.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-300">
                Proven in Scale.
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg font-body text-[#D5D9E0] leading-relaxed">
              From responsive fluid layouts to optimized core vitals, every digital touchpoint is engineered to perform seamlessly across desktop, tablet, and mobile.
            </p>

            {/* Straight-Line Spec Checklist */}
            <div className="mt-8 space-y-4 w-full">
              {SPECS.map((spec) => (
                <div
                  key={spec.code}
                  className="p-4 rounded-2xl bg-[#181C23] border border-white/[0.08] flex items-start gap-4 transition-all hover:border-white/[0.16]"
                >
                  <span className="font-mono text-xs font-bold text-[#3478F6] mt-0.5">
                    {spec.code}
                  </span>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-white">
                      {spec.title}
                    </h4>
                    <p className="text-xs font-body text-neutral-400 mt-1">
                      {spec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Architectural Studio Spec Canvas */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl p-7 sm:p-9 bg-[#181C23] border border-white/[0.1] shadow-2xl relative overflow-hidden">
              {/* Studio Canvas Header */}
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs text-neutral-300 tracking-wider">
                    SPEC.2.0 // ARCHITECTURE
                  </span>
                </div>
                <span className="text-xs font-mono text-[#3478F6] px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                  READY
                </span>
              </div>

              {/* Architectural Grid Metrics */}
              <div className="my-8 space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-400">Core Web Vitals</span>
                  <span className="text-sm font-heading font-bold text-emerald-400">100 / 100</span>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-400">Layout Shift (CLS)</span>
                  <span className="text-sm font-heading font-bold text-blue-400">0.000 (Zero Shift)</span>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-400">Frame Budget</span>
                  <span className="text-sm font-heading font-bold text-amber-300">16.6ms @ 60 FPS</span>
                </div>
              </div>

              {/* Bottom Verification Strip */}
              <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-neutral-400 font-mono">
                <span>VERIFIED BY NEXORA STUDIO</span>
                <span className="text-neutral-500">2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
