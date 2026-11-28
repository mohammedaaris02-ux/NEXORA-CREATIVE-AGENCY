'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles, Layers, Cpu, TrendingUp } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Digital Strategy',
    description: 'We align technological architecture with commercial objectives to unlock scalable business velocity.',
    accent: '#3478F6',
    bg: 'bg-white',
    border: 'border-[#17243A]/[0.08]',
    tag: 'Strategic Vision',
  },
  {
    number: '02',
    title: 'Experience Design',
    description: 'We sculpt intuitive user journeys and scalable design systems that transform customer engagement.',
    accent: '#FF8A3D',
    bg: 'bg-[#FFF8E9]',
    border: 'border-[#FF8A3D]/20',
    tag: 'UI/UX & Systems',
  },
  {
    number: '03',
    title: 'Modern Engineering',
    description: 'We build resilient full-stack platforms powered by Next.js, achieving sub-second speed and zero friction.',
    accent: '#FFC857',
    bg: 'bg-[#F1F6FF]',
    border: 'border-[#3478F6]/20',
    tag: 'High Performance',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function HomeOverview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-[#F3F5F8] border-b border-[#17243A]/[0.06] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#17243A]/10 bg-white text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#3478F6]" />
              <span>THE NEXORA ADVANTAGE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-tight">
              Bridging Strategic Vision with Flawless Execution.
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-heading font-semibold text-[#3478F6] hover:text-[#17243A] transition-colors shrink-0"
          >
            <span>Explore All 4 Disciplines</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Asymmetric 3-Column Grid with Scroll Stagger */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar.number}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`rounded-3xl p-6 sm:p-8 lg:p-10 ${pillar.bg} border ${pillar.border} shadow-[0_10px_35px_rgba(23,36,58,0.03)] flex flex-col justify-between transition-all`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6 sm:mb-8">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#637083] shrink-0">
                    {pillar.number}
                  </span>
                  <span className="text-[11px] sm:text-xs font-heading font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-white border border-[#17243A]/10 text-[#17243A] whitespace-nowrap shrink-0">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-heading font-extrabold text-[#17243A] tracking-tight mb-3">
                  {pillar.title}
                </h3>

                <p className="text-base font-body text-[#637083] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#17243A]/[0.06]">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#17243A] hover:text-[#3478F6] transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
