'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  Activity,
  Zap,
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-16 sm:py-20 lg:py-28 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06]">
      {/* Precision Column Guide Lines */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between" aria-hidden="true">
        <div className="w-px h-full bg-[#17243A]/[0.035]" />
        <div className="w-px h-full bg-[#17243A]/[0.025] hidden sm:block" />
        <div className="w-px h-full bg-[#17243A]/[0.025] hidden lg:block" />
        <div className="w-px h-full bg-[#17243A]/[0.035]" />
      </div>

      {/* Ambient background light gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[450px] sm:h-[600px] bg-gradient-to-tr from-[#F1F6FF] via-[#FFF8E9]/70 to-[#FFF0B8]/40 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
        >
          {/* Left Column: Expressive Headline & CTAs (Span 7) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Small Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#17243A]/10 bg-white/90 text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#3478F6] animate-pulse" />
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                <span>CREATIVE DIGITAL AGENCY</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading font-extrabold text-[clamp(2.6rem,5.5vw,4.75rem)] leading-[1.05] tracking-[-0.03em] text-[#17243A]"
            >
              We Build Digital <br className="hidden sm:inline" />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#3478F6] via-[#63B3FF] to-[#FF8A3D]">
                Experiences That
              </span>{' '}
              <br className="hidden sm:inline" />
              Move Businesses Forward.
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              variants={itemVariants}
              className="font-body text-[#637083] text-lg sm:text-xl font-normal leading-relaxed max-w-xl mt-6 sm:mt-7"
            >
              We transform bold ideas into meaningful digital experiences through strategy, design and technology.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              {/* Primary CTA */}
              <Link
                href="/work"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-heading font-semibold text-white bg-[#101827] hover:bg-[#17243A] shadow-md hover:shadow-xl active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:translate-x-1.5" />
              </Link>

              {/* Secondary CTA */}
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-heading font-medium text-[#17243A] hover:text-[#3478F6] bg-white hover:bg-[#F3F5F8] border border-[#17243A]/[0.12] hover:border-[#3478F6]/40 shadow-xs active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4 text-[#637083] group-hover:text-[#3478F6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Trust / Experience Indicator */}
            <motion.div
              variants={itemVariants}
              className="mt-12 pt-8 border-t border-[#17243A]/[0.08] w-full"
            >
              <div className="flex flex-wrap items-center gap-y-2.5 gap-x-3 sm:gap-x-4 text-[11px] sm:text-xs md:text-sm font-heading font-bold tracking-[0.12em] sm:tracking-[0.2em] text-[#637083] uppercase">
                <span className="text-[#3478F6]">DESIGN</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D]" />
                <span className="text-[#3478F6]">DEVELOPMENT</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D]" />
                <span className="text-[#3478F6]">DIGITAL</span>
                <div className="hidden sm:inline-flex items-center gap-1.5 ml-2 text-xs font-body text-[#101827] font-medium normal-case tracking-normal py-0.5 px-3 rounded-full bg-[#F1F6FF] border border-[#3478F6]/20 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3478F6]" />
                  <span>Verified Agency Standard</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Business & Digital Agency Editorial Visual (Span 5) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative w-full pt-6 lg:pt-0"
          >
            {/* Ambient behind-card architectural frame & subtle glow */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-[#3478F6]/10 via-[#FF8A3D]/5 to-[#F1F6FF] rounded-[2.5rem] blur-xl pointer-events-none -z-10" />

            {/* Main Visual Showcase Container */}
            <div className="relative group rounded-3xl overflow-hidden border border-[#17243A]/[0.08] bg-white shadow-[0_20px_50px_rgba(23,36,58,0.08)] transition-all duration-300">
              
              {/* Top Window / Studio Frame Header */}
              <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 sm:py-3.5 border-b border-[#17243A]/[0.06] bg-[#FFFDF8]/90 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#17243A]/20 shrink-0" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#17243A]/20 shrink-0" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#17243A]/20 shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-mono text-[#637083] ml-1 sm:ml-2 tracking-tight truncate">
                    nexora.studio // creative-sprint
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-mono font-semibold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>LIVE SPRINT</span>
                </div>
              </div>

              {/* Main Realistic Business Image Showcase */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101827]">
                <img
                  src="/hero-business.jpg"
                  alt="NEXORA digital creative team collaborating on digital product architecture"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />
                
                {/* Refined gradient overlay for depth and text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/85 via-[#101827]/20 to-transparent pointer-events-none" />

                {/* In-Image Live Metadata Banner */}
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#63B3FF] font-semibold block mb-1">
                      Collaborative Strategy
                    </span>
                    <h3 className="font-heading font-extrabold text-base sm:text-lg tracking-tight leading-snug">
                      Cross-Functional Digital Sprint
                    </h3>
                    <p className="text-xs font-body text-slate-300 mt-0.5">
                      Design Systems · Full-Stack Next.js · Growth Architecture
                    </p>
                  </div>
                  <div className="shrink-0 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono">
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    <span>99.4% CSAT</span>
                  </div>
                </div>
              </div>

              {/* Bottom Supporting Element: Split Micro-Metrics & Architecture */}
              <div className="p-4 sm:p-5 bg-[#FFFDF8] border-t border-[#17243A]/[0.06] grid grid-cols-2 gap-3 items-center">
                {/* Supporting Visual Thumbnail Preview */}
                <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F3F5F8] border border-[#17243A]/[0.06] hover:bg-[#EAF3FF]/60 transition-colors">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#17243A]/10 bg-slate-200">
                    <img
                      src="/hero-dashboard.jpg"
                      alt="Digital analytics preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-[#637083] font-semibold block truncate">
                      Analytics Mesh
                    </span>
                    <span className="text-xs font-heading font-extrabold text-[#17243A] block truncate">
                      Realtime Telemetry
                    </span>
                  </div>
                </div>

                {/* Supporting Performance Indicator */}
                <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F3F5F8] border border-[#17243A]/[0.06] hover:bg-[#FFE7D8]/60 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-[#FFF8E9] border border-[#FFC857]/50 flex items-center justify-center text-[#FF8A3D] shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-[#637083] font-semibold block truncate">
                      Speed Rating
                    </span>
                    <span className="text-xs font-heading font-extrabold text-[#17243A] block truncate">
                      &lt;100ms FCP Edge
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating UI Card 1: Top-Left Floating Growth Metric Card */}
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
              className="absolute -top-4 -left-3 sm:-left-6 z-20 hidden xs:flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-[#17243A]/[0.08] shadow-[0_15px_35px_rgba(23,36,58,0.12)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F1F6FF] border border-[#3478F6]/20 flex items-center justify-center text-[#3478F6] shrink-0 shadow-2xs">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-heading font-extrabold text-[#17243A]">
                    +48.2% Growth
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700 font-semibold">
                    Q3
                  </span>
                </div>
                <span className="text-[11px] font-body text-[#637083] block leading-tight">
                  Client Conversion Uplift
                </span>
              </div>
            </motion.div>

            {/* Floating UI Card 2: Bottom-Right Team & Architecture Badge */}
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-4 -right-3 sm:-right-5 z-20 hidden xs:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-[#17243A]/[0.08] shadow-[0_15px_35px_rgba(23,36,58,0.12)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex -space-x-2 overflow-hidden">
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-[#3478F6] text-white text-[10px] font-heading font-bold flex items-center justify-center">
                  NX
                </div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-[#101827] text-white text-[10px] font-heading font-bold flex items-center justify-center">
                  DEV
                </div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-[#FF8A3D] text-white text-[10px] font-heading font-bold flex items-center justify-center">
                  UI
                </div>
              </div>
              <div className="pl-1">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3478F6]" />
                  <span className="text-xs font-heading font-extrabold text-[#17243A]">
                    Dedicated Squad
                  </span>
                </div>
                <span className="text-[11px] font-body text-[#637083] block leading-tight">
                  Design, Code & Strategy
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
