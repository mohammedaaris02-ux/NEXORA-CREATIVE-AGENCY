'use client';

import { motion } from 'framer-motion';
import { Layers, ArrowUpRight, Mail, ArrowRight, Compass } from 'lucide-react';

const DISCOVERY_CARDS = [
  {
    id: 'services-card',
    badge: '01 / CAPABILITIES',
    title: 'Strategic Services',
    description: 'Explore our 4 core competencies across UI/UX design, full-stack web engineering, brand identity systems, and digital growth.',
    cta: 'Explore All 4 Disciplines',
    href: '#services',
    accentColor: '#3478F6',
    badgeBg: 'bg-[#EAF3FF]',
    badgeText: 'text-[#3478F6]',
    icon: Layers,
    cardBg: 'bg-white',
    cardHover: 'hover:border-[#3478F6]/40 hover:shadow-[0_20px_45px_rgba(52,120,246,0.1)]',
    isHeroCard: true,
  },
  {
    id: 'portfolio-card',
    badge: '02 / PORTFOLIO',
    title: 'Selected Work',
    description: 'Review our curated showcase of high-impact fintech dashboards, modern commerce experiences, and conversion-focused SaaS platforms.',
    cta: 'View Case Studies',
    href: '#work',
    accentColor: '#FFC857',
    badgeBg: 'bg-[#FFF0B8]',
    badgeText: 'text-[#17243A]',
    icon: ArrowUpRight,
    cardBg: 'bg-white',
    cardHover: 'hover:border-[#FFC857]/60 hover:shadow-[0_20px_45px_rgba(255,200,87,0.12)]',
    isHeroCard: false,
  },
  {
    id: 'contact-card',
    badge: '03 / COLLABORATION',
    title: 'Direct Inquiries',
    description: 'Looking for a dedicated agency partner? Connect with our creative team to discuss goals, timelines, and strategic execution.',
    cta: 'Start a Conversation',
    href: '#contact',
    accentColor: '#FF8A3D',
    badgeBg: 'bg-[#FFE7D8]',
    badgeText: 'text-[#FF8A3D]',
    icon: Mail,
    cardBg: 'bg-white',
    cardHover: 'hover:border-[#FF8A3D]/40 hover:shadow-[0_20px_45px_rgba(255,138,61,0.12)]',
    isHeroCard: false,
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
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function LightDiscovery() {
  const heroCard = DISCOVERY_CARDS[0];
  const sideCards = DISCOVERY_CARDS.slice(1);

  return (
    <section className="relative py-24 sm:py-32 bg-[#FFF8E9] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden">
      {/* Precision Column Guide Lines (Straight-Line Architectural Aesthetic) */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between" aria-hidden="true">
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden lg:block" />
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#3478F6]/25 bg-[#EAF3FF] text-[#3478F6] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-xs">
            <Compass className="w-3.5 h-3.5 text-[#3478F6]" />
            <span>DISCOVER OUR CRAFT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-tight">
            Engineered for Ambition.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3478F6] via-[#FF8A3D] to-[#FFC857]">
              Designed to Scale.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg font-body text-[#637083] leading-relaxed font-normal">
            Explore our specialized capabilities, selected case studies, and collaboration channels below.
          </p>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
        >
          {/* Left Large Feature Card (Span 7) */}
          <motion.a
            href={heroCard.href}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`lg:col-span-7 group relative rounded-3xl p-8 sm:p-10 ${heroCard.cardBg} border border-[#17243A]/[0.08] shadow-[0_6px_30px_rgba(23,36,58,0.04)] transition-all duration-300 flex flex-col justify-between ${heroCard.cardHover}`}
          >
            <div>
              <div className="flex items-center justify-between mb-8 pb-5 border-b border-[#17243A]/[0.06]">
                <span
                  className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase ${heroCard.badgeBg} ${heroCard.badgeText}`}
                >
                  {heroCard.badge}
                </span>

                <div className="w-12 h-12 rounded-2xl bg-[#EAF3FF] border border-[#3478F6]/20 flex items-center justify-center text-[#3478F6] shadow-xs group-hover:scale-110 transition-transform duration-300">
                  <heroCard.icon className="w-6 h-6" />
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#17243A] tracking-tight mb-4 group-hover:text-[#3478F6] transition-colors duration-200">
                {heroCard.title}
              </h3>

              <p className="text-base sm:text-lg font-body text-[#637083] leading-relaxed max-w-xl">
                {heroCard.description}
              </p>

              {/* Discipline Chips */}
              <div className="mt-8 flex flex-wrap gap-2">
                {['UI/UX Design', 'Web Engineering', 'Brand Identity', 'Digital Strategy'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl text-xs font-heading font-medium bg-[#FFFDF8] border border-[#17243A]/[0.08] text-[#17243A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#17243A]/[0.06] flex items-center justify-between text-base font-heading font-semibold text-[#17243A] group-hover:text-[#3478F6] transition-colors duration-200">
              <span>{heroCard.cta}</span>
              <div className="w-8 h-8 rounded-full bg-[#EAF3FF] border border-[#3478F6]/20 flex items-center justify-center text-[#3478F6] group-hover:bg-[#3478F6] group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </div>
          </motion.a>

          {/* Right Stacked Column (Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
            {sideCards.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className={`group relative rounded-3xl p-7 sm:p-8 ${item.cardBg} border border-[#17243A]/[0.08] shadow-[0_6px_30px_rgba(23,36,58,0.04)] transition-all duration-300 flex flex-col justify-between ${item.cardHover} flex-1`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#17243A]/[0.06]">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase ${item.badgeBg} ${item.badgeText}`}
                      >
                        {item.badge}
                      </span>

                      <div className="w-10 h-10 rounded-xl bg-[#FFFDF8] border border-[#17243A]/[0.08] flex items-center justify-center text-[#17243A] shadow-xs group-hover:scale-105 transition-transform duration-300">
                        <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-6" />
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#17243A] tracking-tight mb-2.5 group-hover:text-[#3478F6] transition-colors duration-200">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base font-body text-[#637083] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#17243A]/[0.06] flex items-center justify-between text-sm font-heading font-semibold text-[#17243A] group-hover:text-[#3478F6] transition-colors duration-200">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
