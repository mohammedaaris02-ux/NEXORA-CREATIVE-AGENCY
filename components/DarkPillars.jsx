'use client';

import { motion } from 'framer-motion';
import { Sparkles, Layers, Palette, Code2, ArrowUpRight } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    category: 'STRATEGY',
    title: 'Digital Strategy',
    description: 'Aligning business vision with actionable digital roadmaps to unlock sustainable growth and user value.',
    accent: '#FFC857',
    icon: Sparkles,
    highlight: 'Data-Backed Roadmaps',
  },
  {
    number: '02',
    category: 'DESIGN',
    title: 'Intuitive UI/UX',
    description: 'Crafting engaging, responsive, and human-centric digital interfaces that turn visitors into loyal advocates.',
    accent: '#FF8A3D',
    icon: Palette,
    highlight: 'Bespoke Design Systems',
  },
  {
    number: '03',
    category: 'TECHNOLOGY',
    title: 'Web Engineering',
    description: 'Building high-performance, scalable web architectures on Next.js 16 with instant page loads and zero compromise.',
    accent: '#3478F6',
    icon: Code2,
    highlight: 'Sub-Second Performance',
  },
];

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
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function DarkPillars() {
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
        {/* Full-Width Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20 pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] text-neutral-300 text-xs font-heading font-bold tracking-wider uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D]" />
              <span>CORE DISCIPLINE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
              Strategy, Design & Technology.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3478F6] via-[#FF8A3D] to-[#FFC857]">
                Engineered for Impact.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-body text-[#D5D9E0] text-base leading-relaxed">
              We combine creative rigor with engineering precision to craft digital experiences that build authority and move businesses forward.
            </p>
          </div>
        </div>

        {/* 3 Architectural Editorial Cards in Deep Charcoal */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.number}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="group relative rounded-3xl p-8 bg-[#181C23] border border-white/[0.08] hover:border-white/[0.2] shadow-xl shadow-black/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Architectural top line accent */}
                <div
                  className="absolute top-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: pillar.accent }}
                />

                <div>
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between mb-8 pb-5 border-b border-white/[0.06]">
                    <span className="font-mono text-xs font-semibold tracking-wider text-neutral-400 group-hover:text-white transition-colors">
                      {pillar.number} // {pillar.category}
                    </span>

                    <div
                      className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ color: pillar.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-heading font-bold text-white tracking-tight mb-3">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base font-body text-[#D5D9E0] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Card Footer Feature Tag */}
                <div className="mt-8 pt-5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-400">
                    {pillar.highlight}
                  </span>
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: pillar.accent }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
