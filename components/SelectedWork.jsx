'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Activity, ShoppingBag, Layers, Code2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden"
    >
      {/* Precision Column Guide Lines (Straight-Line Architectural Aesthetic) */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between" aria-hidden="true">
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden lg:block" />
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3478F6]/25 bg-[#EAF3FF] text-[#3478F6] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#3478F6]" />
            <span>SELECTED WORK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-tight">
            Ideas Made Real.
          </h2>

          <p className="mt-4 text-base sm:text-lg font-body text-[#637083] leading-relaxed font-normal">
            A selection of digital experiences crafted with creativity, precision and purpose.
          </p>
        </div>

        {/* Asymmetric Portfolio Grid: 1 Large Hero Card + 3 Distinct Supporting Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="space-y-8"
        >
          {/* 1. Large Featured Hero Project Card (Fintech Dashboard) */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="group relative rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#EAF3FF] via-white to-[#FFFDF8] border border-[#3478F6]/25 hover:border-[#3478F6]/60 shadow-[0_6px_30px_rgba(23,36,58,0.04)] hover:shadow-[0_20px_50px_rgba(52,120,246,0.12)] transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Project Details */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="px-3.5 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase text-[#3478F6] bg-white border border-[#3478F6]/20 shadow-2xs">
                      UI/UX DESIGN
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#637083]">FEATURED CASE</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#17243A] tracking-tight group-hover:text-[#3478F6] transition-colors">
                    FINTECH DASHBOARD
                  </h3>

                  <p className="mt-4 text-base sm:text-lg font-body text-[#637083] leading-relaxed">
                    A modern financial dashboard experience.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Dashboard', 'Fintech', 'Analytics'].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-xl text-xs font-heading font-medium bg-white border border-[#17243A]/[0.08] text-[#17243A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#17243A]/[0.08] flex items-center gap-2 text-sm font-heading font-semibold text-[#17243A] group-hover:text-[#3478F6] transition-colors">
                  <span>Explore Interactive Case Study</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>

              {/* Right Column: Visual Dashboard Mockup */}
              <div className="lg:col-span-7">
                <div className="relative rounded-2xl bg-white border border-[#17243A]/[0.1] p-6 shadow-md transition-transform duration-300 group-hover:scale-[1.01]">
                  <div className="flex items-center justify-between pb-4 border-b border-[#17243A]/[0.06]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#EAF3FF] flex items-center justify-center text-[#3478F6]">
                        <Activity className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-heading font-bold text-[#17243A]">Total Portfolio Balance</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      +24.8%
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="text-3xl sm:text-4xl font-heading font-extrabold text-[#17243A] tracking-tight">$148,920.00</p>
                    <p className="text-xs font-body text-[#637083] mt-1">Real-time valuation · Global Settlement</p>
                  </div>

                  {/* Clean SVG Trend Chart */}
                  <div className="mt-5 pt-3">
                    <svg viewBox="0 0 400 80" className="w-full h-20 stroke-[#3478F6] fill-none">
                      <defs>
                        <linearGradient id="fintechLightGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3478F6" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#3478F6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,65 Q60,15 120,45 T240,20 T320,55 T400,15"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M0,65 Q60,15 120,45 T240,20 T320,55 T400,15 L400,80 L0,80 Z"
                        fill="url(#fintechLightGrad)"
                        stroke="none"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Row 2: 3 Supporting Cards with Distinct Proportions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 2. E-Commerce Platform */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group relative rounded-3xl p-7 bg-gradient-to-br from-[#FFE8D8]/45 via-white to-white border border-[#FF8A3D]/25 hover:border-[#FF8A3D]/60 shadow-[0_6px_30px_rgba(23,36,58,0.04)] hover:shadow-[0_20px_45px_rgba(255,138,61,0.12)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="px-3 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase text-[#FF8A3D] bg-white border border-[#FF8A3D]/25 shadow-2xs">
                    WEB DEVELOPMENT
                  </span>
                  <div className="w-9 h-9 rounded-full bg-white border border-[#17243A]/[0.08] flex items-center justify-center text-[#17243A] group-hover:text-[#FF8A3D] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#17243A]/[0.08] p-4 mb-5 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#17243A]/[0.06] text-xs font-heading font-bold text-[#17243A]">
                    <span className="flex items-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5 text-[#FF8A3D]" />
                      Concept Store
                    </span>
                    <span className="text-emerald-600 font-mono">In Stock</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#17243A]">Aura Studio Audio</p>
                      <p className="text-[11px] text-[#637083] font-body">Spatial Wireless</p>
                    </div>
                    <span className="text-base font-extrabold text-[#17243A]">$349</span>
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-[#17243A] tracking-tight group-hover:text-[#FF8A3D] transition-colors">
                  E-COMMERCE PLATFORM
                </h3>

                <p className="mt-2 text-sm font-body text-[#637083] leading-relaxed">
                  A seamless online shopping experience.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#17243A]/[0.06] flex items-center justify-between text-xs font-heading font-semibold text-[#17243A] group-hover:text-[#FF8A3D] transition-colors">
                <span>View Details</span>
                <span className="text-neutral-400 font-mono">NEXT.JS 16</span>
              </div>
            </motion.div>

            {/* 3. Brand Identity */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group relative rounded-3xl p-7 bg-gradient-to-br from-[#FFF0B8]/35 via-white to-white border border-[#FFC857]/45 hover:border-[#FFC857]/80 shadow-[0_6px_30px_rgba(23,36,58,0.04)] hover:shadow-[0_20px_45px_rgba(255,200,87,0.15)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="px-3 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase text-[#17243A] bg-white border border-[#FFC857]/50 shadow-2xs">
                    BRANDING
                  </span>
                  <div className="w-9 h-9 rounded-full bg-white border border-[#17243A]/[0.08] flex items-center justify-center text-[#17243A] group-hover:text-[#FF8A3D] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#17243A]/[0.08] p-4 mb-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#3478F6] via-[#FF8A3D] to-[#FFC857] flex items-center justify-center text-white font-extrabold text-sm shadow-xs">
                      N
                    </div>
                    <span className="font-mono text-[10px] text-[#637083] uppercase tracking-wider">Identity v1.0</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    <div className="h-5 rounded bg-[#3478F6]" />
                    <div className="h-5 rounded bg-[#FF8A3D]" />
                    <div className="h-5 rounded bg-[#FFC857]" />
                    <div className="h-5 rounded bg-[#17243A]" />
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-[#17243A] tracking-tight group-hover:text-[#FF8A3D] transition-colors">
                  BRAND IDENTITY
                </h3>

                <p className="mt-2 text-sm font-body text-[#637083] leading-relaxed">
                  A distinctive visual identity for a modern brand.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#17243A]/[0.06] flex items-center justify-between text-xs font-heading font-semibold text-[#17243A] group-hover:text-[#FF8A3D] transition-colors">
                <span>View Details</span>
                <span className="text-neutral-400 font-mono">VECTOR KIT</span>
              </div>
            </motion.div>

            {/* 4. SaaS Landing Page */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group relative rounded-3xl p-7 bg-gradient-to-br from-[#EAF3FF]/60 via-white to-white border border-[#3478F6]/25 hover:border-[#3478F6]/60 shadow-[0_6px_30px_rgba(23,36,58,0.04)] hover:shadow-[0_20px_45px_rgba(52,120,246,0.12)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="px-3 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase text-[#3478F6] bg-white border border-[#3478F6]/20 shadow-2xs">
                    WEB DESIGN
                  </span>
                  <div className="w-9 h-9 rounded-full bg-white border border-[#17243A]/[0.08] flex items-center justify-center text-[#17243A] group-hover:text-[#3478F6] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#17243A]/[0.08] p-4 mb-5 shadow-xs">
                  <div className="flex items-center gap-1.5 pb-2 border-b border-[#17243A]/[0.06]">
                    <div className="w-2 h-2 rounded-full bg-[#FF8A3D]" />
                    <div className="w-2 h-2 rounded-full bg-[#FFC857]" />
                    <div className="w-2 h-2 rounded-full bg-[#3478F6]" />
                    <span className="text-[10px] font-mono text-[#637083] ml-auto">nexora-saas.app</span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs font-bold text-[#17243A]">
                    <span>0.2s Avg Response</span>
                    <span className="text-emerald-600 font-mono">99.98% Uptime</span>
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-[#17243A] tracking-tight group-hover:text-[#3478F6] transition-colors">
                  SAAS LANDING PAGE
                </h3>

                <p className="mt-2 text-sm font-body text-[#637083] leading-relaxed">
                  A conversion-focused digital experience.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#17243A]/[0.06] flex items-center justify-between text-xs font-heading font-semibold text-[#17243A] group-hover:text-[#3478F6] transition-colors">
                <span>View Details</span>
                <span className="text-neutral-400 font-mono">HIGH CONVERSION</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
