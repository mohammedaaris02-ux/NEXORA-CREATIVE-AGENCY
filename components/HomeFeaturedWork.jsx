'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles, Activity, Layers } from 'lucide-react';

export default function HomeFeaturedWork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#17243A]/10 bg-[#F1F6FF] text-[#3478F6] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#3478F6]" />
              <span>CURATED SPOTLIGHT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-tight">
              Crafted with Precision, Measured by Impact.
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm font-heading font-semibold text-[#3478F6] hover:text-[#17243A] transition-colors shrink-0"
          >
            <span>View All Showcase Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Featured Case Study Hero Card with Gentle Scroll Scale-In */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="rounded-3xl p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#101827] via-[#171D29] to-[#202B3B] text-white border border-[#202B3B] shadow-[0_25px_60px_rgba(16,24,39,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          {/* Left Case Study Information (Span 5) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#63B3FF] text-xs font-mono font-semibold mb-6">
              <span>FINTECH DASHBOARD</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>UI/UX DESIGN</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-white tracking-tight leading-tight">
              A modern financial dashboard experience.
            </h3>

            <p className="mt-4 text-base font-body text-slate-300 leading-relaxed">
              We engineered a high-velocity liquidity analytics interface designed for rapid decision-making with zero visual clutter.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                Data Visualization
              </span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                Design Systems
              </span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                Next.js Architecture
              </span>
            </div>

            <div className="mt-10">
              <Link
                href="/work"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-heading font-semibold text-[#101827] bg-white hover:bg-[#F3F5F8] shadow-md transition-all duration-200"
              >
                <span>Explore Project Details</span>
                <ArrowUpRight className="w-4 h-4 text-[#101827]" />
              </Link>
            </div>
          </div>

          {/* Right Case Study Interactive Graphic Canvas (Span 7) */}
          <div className="lg:col-span-7 rounded-2xl bg-black/40 border border-white/10 p-6 sm:p-8 shadow-inner">
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 pb-4 border-b border-white/10 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-white font-semibold whitespace-nowrap">Live Enterprise Ledger</span>
              </div>
              <span className="text-emerald-400 font-semibold whitespace-nowrap">+24.6% Delta</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-xs text-slate-400 block font-heading">Total Liquidity</span>
                <span className="text-lg sm:text-xl lg:text-2xl font-heading font-bold text-white mt-1 block tracking-tight">+$284,920.00</span>
                <span className="text-[11px] text-emerald-400 mt-1 block">99.4% Volume Cleared</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <span className="text-xs text-slate-400 block font-heading">Active Pipeline</span>
                <span className="text-lg sm:text-xl lg:text-2xl font-heading font-bold text-[#FFC857] mt-1 block tracking-tight">$142,300.50</span>
                <span className="text-[11px] text-slate-300 mt-1 block">Zero Slippage</span>
              </div>
            </div>

            <div className="flex items-end gap-2 h-24 w-full pt-2">
              {[35, 60, 45, 75, 50, 85, 70, 95, 80, 100, 65, 90].map((val, idx) => (
                <div
                  key={idx}
                  style={{ height: `${val}%` }}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#3478F6]/40 via-[#63B3FF] to-[#FF8A3D]"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
