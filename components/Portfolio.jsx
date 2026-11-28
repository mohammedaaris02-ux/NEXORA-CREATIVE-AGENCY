'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, TrendingUp, ShoppingBag, Layers, Activity, ArrowRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 'fintech-dashboard',
    title: 'FINTECH DASHBOARD',
    category: 'UI/UX DESIGN',
    description: 'A modern financial dashboard experience.',
    tags: ['Dashboard', 'Fintech', 'Analytics'],
    previewType: 'fintech',
  },
  {
    id: 'ecommerce-platform',
    title: 'E-COMMERCE PLATFORM',
    category: 'WEB DEVELOPMENT',
    description: 'A seamless online shopping experience.',
    tags: ['Next.js', 'E-Commerce', 'Performance'],
    previewType: 'ecommerce',
  },
  {
    id: 'brand-identity',
    title: 'BRAND IDENTITY',
    category: 'BRANDING',
    description: 'A distinctive visual identity for a modern brand.',
    tags: ['Visual Identity', 'Guidelines', 'Design System'],
    previewType: 'branding',
  },
  {
    id: 'saas-landing-page',
    title: 'SAAS LANDING PAGE',
    category: 'WEB DESIGN',
    description: 'A conversion-focused digital experience.',
    tags: ['Conversion', 'SaaS', 'Motion Design'],
    previewType: 'saas',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function Portfolio() {
  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[400px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[350px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md text-violet-300 text-xs font-semibold tracking-wider uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>SELECTED WORK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ideas Made Real.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
            A selection of digital experiences crafted with creativity, precision and purpose.
          </p>
        </div>

        {/* 2-Column Desktop Grid / 1-Column Mobile Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10"
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group relative rounded-3xl bg-gradient-to-b from-white/[0.05] via-[#0E0F17]/90 to-[#08090D] border border-white/[0.08] hover:border-violet-500/40 backdrop-blur-md p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-950/40 flex flex-col justify-between"
            >
              {/* Top Row: Category Pill & Link Icon */}
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase text-violet-300 bg-violet-500/10 border border-violet-500/25">
                  {project.category}
                </span>

                <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:bg-violet-600 group-hover:border-violet-400 transition-all duration-300 shadow-sm">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Unique Visual Preview (Pure HTML & CSS Mockups) */}
              <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-[#12131C] to-[#0A0B10] border border-white/[0.08] p-5 flex items-center justify-center group-hover:border-violet-500/30 transition-all duration-300">
                {/* Background glow in preview */}
                <div className="absolute inset-0 bg-radial from-violet-600/15 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

                {/* 1. Fintech Dashboard Mockup */}
                {project.previewType === 'fintech' && (
                  <div className="w-full max-w-sm rounded-xl bg-[#0B0C12]/90 border border-white/[0.1] p-4 shadow-xl shadow-black/60 relative z-10 transition-transform duration-300 group-hover:scale-[1.03]">
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-violet-400" />
                        <span className="text-xs font-semibold text-neutral-200">Total Portfolio</span>
                      </div>
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        +24.8%
                      </span>
                    </div>

                    <div className="mt-3">
                      <p className="text-2xl font-bold text-white tracking-tight">$148,920.00</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">Updated 2m ago · USD Global Account</p>
                    </div>

                    {/* Chart visual representation */}
                    <div className="mt-4 pt-2">
                      <svg viewBox="0 0 280 60" className="w-full h-14 stroke-violet-400 fill-none">
                        <defs>
                          <linearGradient id="fintechGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,50 Q40,10 80,35 T160,15 T220,40 T280,10"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M0,50 Q40,10 80,35 T160,15 T220,40 T280,10 L280,60 L0,60 Z"
                          fill="url(#fintechGrad)"
                          stroke="none"
                        />
                      </svg>
                    </div>
                  </div>
                )}

                {/* 2. E-Commerce Platform Mockup */}
                {project.previewType === 'ecommerce' && (
                  <div className="w-full max-w-sm rounded-xl bg-[#0B0C12]/90 border border-white/[0.1] p-4 shadow-xl shadow-black/60 relative z-10 transition-transform duration-300 group-hover:scale-[1.03]">
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                      <span className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
                        <ShoppingBag className="w-3.5 h-3.5 text-violet-400" />
                        Apex Concept Store
                      </span>
                      <span className="text-[11px] font-semibold text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded-full border border-violet-500/20">
                        In Stock
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-white">Aura Acoustic Studio</p>
                        <p className="text-xs text-neutral-400 mt-0.5">High-Res Spatial Wireless</p>
                      </div>
                      <span className="text-lg font-extrabold text-violet-300">$349</span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[11px] text-amber-300 font-medium">
                        <span>★ 4.9</span>
                        <span className="text-neutral-500">(1,420 reviews)</span>
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm">
                        Checkout
                      </span>
                    </div>
                  </div>
                )}

                {/* 3. Brand Identity Mockup */}
                {project.previewType === 'branding' && (
                  <div className="w-full max-w-sm rounded-xl bg-[#0B0C12]/90 border border-white/[0.1] p-5 shadow-xl shadow-black/60 relative z-10 transition-transform duration-300 group-hover:scale-[1.03]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-violet-600/30">
                        N
                      </div>
                      <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
                        Identity Kit v1.0
                      </span>
                    </div>

                    {/* Color Swatches */}
                    <div className="grid grid-cols-4 gap-2 my-3">
                      <div className="h-7 rounded-lg bg-violet-600 flex items-center justify-center text-[10px] font-mono text-white/90">
                        #8B5C
                      </div>
                      <div className="h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-[10px] font-mono text-white/90">
                        #6366
                      </div>
                      <div className="h-7 rounded-lg bg-purple-500 flex items-center justify-center text-[10px] font-mono text-white/90">
                        #A855
                      </div>
                      <div className="h-7 rounded-lg bg-neutral-800 flex items-center justify-center text-[10px] font-mono text-white/90">
                        #1F29
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-neutral-400 font-medium">
                      <span>Typography: Geist Display</span>
                      <span className="text-violet-300 font-semibold">100% Vector</span>
                    </div>
                  </div>
                )}

                {/* 4. SaaS Landing Page Mockup */}
                {project.previewType === 'saas' && (
                  <div className="w-full max-w-sm rounded-xl bg-[#0B0C12]/90 border border-white/[0.1] p-4 shadow-xl shadow-black/60 relative z-10 transition-transform duration-300 group-hover:scale-[1.03]">
                    {/* Browser Chrome Header */}
                    <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="text-[10px] font-mono text-neutral-500 px-2 py-0.5 rounded bg-white/[0.03]">
                        nexora-saas.app
                      </div>
                    </div>

                    <div className="mt-3 text-center py-2">
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Next-Gen Automation
                      </p>
                      <p className="text-[11px] text-neutral-400 mt-1">
                        Scale workflows with autonomous speed
                      </p>
                    </div>

                    <div className="mt-2 pt-2.5 border-t border-white/[0.06] grid grid-cols-2 gap-2 text-center">
                      <div className="p-1.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <p className="text-[10px] text-neutral-400">Response</p>
                        <p className="text-xs font-bold text-violet-300">0.2s Avg</p>
                      </div>
                      <div className="p-1.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <p className="text-[10px] text-neutral-400">Uptime</p>
                        <p className="text-xs font-bold text-emerald-400">99.98%</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="mt-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-violet-200 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-neutral-400 leading-relaxed font-normal">
                  {project.description}
                </p>

                {/* Tech / Deliverable Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-400 bg-white/[0.03] border border-white/[0.06]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
