'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Palette,
  Code2,
  Fingerprint,
  TrendingUp,
  Plus,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Compass,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SERVICES = [
  {
    id: 'ui-ux',
    number: '01',
    title: 'UI/UX Design',
    description:
      'Create intuitive, modern and user-friendly digital experiences with thoughtful interface design and seamless user journeys.',
    icon: Palette,
    accent: '#FF8A3D',
    theme: 'light',
    bg: 'bg-gradient-to-br from-white via-[#FFFDF8] to-[#FFF8E9]',
    border: 'border-[#17243A]/[0.08] hover:border-[#FF8A3D]/50',
    borderActive: 'border-[#FF8A3D] ring-2 ring-[#FF8A3D]/20 shadow-md',
    iconBg: 'bg-[#FFF8E9]',
    iconColor: 'text-[#FF8A3D]',
    tag: 'Interface Architecture',
    detailedCapabilities: [
      'Comprehensive User Research & Persona Journey Mapping',
      'Interactive Prototyping & High-Fidelity UI Systems',
      'Atomic Design System Tokens & Component Libraries',
      'Full WCAG 2.1 AA Accessibility & Contrast Compliance',
      'Micro-Interactions, Motion Design & Usability Audits',
    ],
    metric: '99.4% CSAT',
    metricLabel: 'User Experience Satisfaction',
  },
  {
    id: 'web-dev',
    number: '02',
    title: 'Web Development',
    description:
      'Build responsive, high-performance and professional websites using modern web technologies.',
    icon: Code2,
    accent: '#3478F6',
    theme: 'dark',
    bg: 'bg-gradient-to-br from-[#101827] via-[#171D29] to-[#202B3B]',
    border: 'border-[#202B3B] hover:border-[#63B3FF]/50',
    borderActive: 'border-[#63B3FF] ring-2 ring-[#3478F6]/30 shadow-md',
    iconBg: 'bg-[#3478F6]/20',
    iconColor: 'text-[#63B3FF]',
    tag: 'Next.js 16 & React 19',
    detailedCapabilities: [
      'Server-Rendered Next.js App Router Architecture',
      'Sub-Second First Contentful Paint (<100ms FCP)',
      'Clean, Modular TypeScript Codebases & Tailwind CSS',
      'REST & GraphQL Custom Headless API Integrations',
      'Zero Technical Debt & Automated CI/CD Pipelines',
    ],
    metric: '<100ms FCP',
    metricLabel: 'Average Edge Performance',
  },
  {
    id: 'branding',
    number: '03',
    title: 'Branding',
    description:
      'Create distinctive brand identities through visual direction, brand consistency and meaningful design systems.',
    icon: Fingerprint,
    accent: '#FFC857',
    theme: 'ivory',
    bg: 'bg-gradient-to-br from-[#FFF8E9] via-white to-[#FFF0B8]/30',
    border: 'border-[#FFC857]/40 hover:border-[#FF8A3D]/50',
    borderActive: 'border-[#FF8A3D] ring-2 ring-[#FF8A3D]/20 shadow-md',
    iconBg: 'bg-[#FFF0B8]/70',
    iconColor: 'text-[#17243A]',
    tag: 'Visual Direction',
    detailedCapabilities: [
      'Bespoke Vector Logo & Visual Geometry Construction',
      'Comprehensive Brand Style Guides & Typography Standards',
      'Harmonized Color Palette Tokens & Mood Boards',
      'Digital Collateral, Social Media & Marketing Toolkits',
      'Cross-Platform Brand Consistency Audits',
    ],
    metric: '100% Bespoke',
    metricLabel: 'Original Vector Foundations',
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing',
    description:
      'Help businesses strengthen their online presence through strategic digital marketing and audience engagement.',
    icon: TrendingUp,
    accent: '#3478F6',
    theme: 'cloud',
    bg: 'bg-gradient-to-br from-[#F1F6FF] via-white to-[#EAF3FF]',
    border: 'border-[#3478F6]/20 hover:border-[#3478F6]/50',
    borderActive: 'border-[#3478F6] ring-2 ring-[#3478F6]/25 shadow-md',
    iconBg: 'bg-[#EAF3FF]',
    iconColor: 'text-[#3478F6]',
    tag: 'Strategic Engagement',
    detailedCapabilities: [
      'Data-Backed Growth Roadmaps & Audience Persona Targeting',
      'Conversion Rate Optimization (CRO) & Funnel Tuning',
      'Search Engine Optimization (SEO) & Content Strategy',
      'High-Impact Multi-Channel Engagement Campaigns',
      'Realtime Analytics & Performance Benchmark Reporting',
    ],
    metric: '+48.2% Uplift',
    metricLabel: 'Average Client Digital Velocity',
  },
];

const STRATEGY_BLOCKS = [
  {
    number: '01',
    title: 'Strategy & Planning',
    desc: 'Comprehensive market discovery, user journey modeling, and technical roadmaps tailored to sustainable commercial growth.',
    icon: Compass,
    accent: '#3478F6',
    bg: 'bg-white',
    badgeBg: 'bg-[#F1F6FF]',
    badgeText: 'text-[#3478F6]',
    border: 'border-[#17243A]/[0.08] hover:border-[#3478F6]/40',
  },
  {
    number: '02',
    title: 'Creative Design',
    desc: 'Bespoke visual identities, atomic design systems, and intuitive interfaces focused on friction-free customer conversion.',
    icon: Palette,
    accent: '#FF8A3D',
    bg: 'bg-white',
    badgeBg: 'bg-[#FFF8E9]',
    badgeText: 'text-[#FF8A3D]',
    border: 'border-[#17243A]/[0.08] hover:border-[#FF8A3D]/40',
  },
  {
    number: '03',
    title: 'Development & Growth',
    desc: 'Sub-second Next.js engineering, resilient cloud infrastructure, and data-backed digital marketing optimization.',
    icon: Cpu,
    accent: '#FFC857',
    bg: 'bg-white',
    badgeBg: 'bg-[#FFF0B8]/60',
    badgeText: 'text-[#17243A]',
    border: 'border-[#17243A]/[0.08] hover:border-[#FFC857]/60',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function ServicesPage() {
  const [expandedId, setExpandedId] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleExpand = (id, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setExpandedId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#17243A] selection:bg-[#3478F6]/20 selection:text-[#17243A]">
      <Navbar />

      <main className="relative">
        {/* Premium Services Hero / Header Area */}
        <section className="relative py-20 sm:py-28 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden">
          {/* Architectural Straight-Line Guide Columns */}
          <div
            className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between"
            aria-hidden="true"
          >
            <div className="w-px h-full bg-[#17243A]/[0.035]" />
            <div className="w-px h-full bg-[#17243A]/[0.025] hidden sm:block" />
            <div className="w-px h-full bg-[#17243A]/[0.025] hidden lg:block" />
            <div className="w-px h-full bg-[#17243A]/[0.035]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#17243A]/10 bg-[#FFF8E9] text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-6 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                <span>OUR EXPERTISE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[#17243A] tracking-tight leading-[1.06]">
                What We Do
              </h1>

              <p className="mt-5 text-lg sm:text-xl font-body text-[#637083] leading-relaxed max-w-2xl mx-auto">
                We combine creativity, strategy and technology to build digital experiences that help businesses grow.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3 text-xs font-mono text-[#637083] px-4 text-center">
                <span className="w-2 h-2 rounded-full bg-[#3478F6] animate-pulse shrink-0" />
                <span>Click any service card or plus (+) button to expand full description</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 1. Four Service Boxes — Perfect 2x2 Grid Alignment with Independent Expansion */}
        <section className="py-20 sm:py-28 bg-[#F3F5F8] border-b border-[#17243A]/[0.06] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
            >
              {SERVICES.map((service) => {
                const IconComponent = service.icon;
                const isExpanded = expandedId === service.id;

                return (
                  <motion.div
                    key={service.id}
                    variants={cardVariants}
                    id={`service-card-${service.id}`}
                    onClick={(e) => toggleExpand(service.id, e)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExpand(service.id, e);
                      }
                    }}
                    aria-expanded={isExpanded}
                    aria-controls={`service-desc-panel-${service.id}`}
                    aria-label={`${service.title} - Click to ${isExpanded ? 'collapse' : 'expand'} description`}
                    className="group cursor-pointer rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300 ease-in-out select-none flex flex-col justify-between border-[1.5px] border-[#101010] w-full h-full bg-white text-[#17243A] shadow-[9px_9px_0px_#FFC928] hover:shadow-[9px_9px_0px_#101010]"
                  >
                    <div>
                      {/* Top Header Row with Icon, Service Number & Plus Toggle Button */}
                      <div className="flex items-center justify-between gap-3 sm:gap-4 mb-6">
                        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#101010] text-white flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105 shrink-0">
                            <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                          </div>
                          <div className="min-w-0">
                            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase block text-[#637083] whitespace-nowrap">
                              SERVICE // {service.number}
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-heading font-semibold px-2 sm:px-2.5 py-0.5 rounded-full inline-block mt-0.5 bg-[#F3F5F8] text-[#17243A] border border-[#17243A]/10 whitespace-nowrap truncate max-w-[110px] xs:max-w-[140px] sm:max-w-none">
                              {service.tag}
                            </span>
                          </div>
                        </div>

                        {/* Dedicated Plus (+) Toggle Button */}
                        <button
                          type="button"
                          id={`service-toggle-btn-${service.id}`}
                          onClick={(e) => toggleExpand(service.id, e)}
                          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${service.title} description`}
                          aria-expanded={isExpanded}
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] flex items-center justify-center transition-all duration-300 shadow-2xs shrink-0 cursor-pointer ml-auto ${
                            isExpanded
                              ? 'border-[#173B73] bg-[#173B73]/10 text-[#173B73]'
                              : 'border-[#101010] bg-transparent text-[#101010] hover:bg-[#F3F5F8]'
                          }`}
                        >
                          <motion.div
                            animate={{ rotate: isExpanded ? 45 : 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                          >
                            <Plus
                              className={`w-5 h-5 transition-colors duration-300 ${
                                isExpanded ? 'text-[#173B73]' : 'text-[#101010]'
                              }`}
                            />
                          </motion.div>
                        </button>
                      </div>

                      {/* Service Title */}
                      <h2 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight transition-colors text-[#17243A] group-hover:text-[#3478F6]">
                        {service.title}
                      </h2>

                      {/* Click Indicator Prompt */}
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-xs font-heading font-semibold inline-flex items-center gap-1.5 transition-colors text-[#637083] group-hover:text-[#17243A]">
                          <span>{isExpanded ? 'Click to collapse description' : 'Click to expand service description'}</span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 transition-transform duration-200 text-[#17243A] ${
                              isExpanded ? 'rotate-90' : 'rotate-0 group-hover:translate-x-1'
                            }`}
                          />
                        </span>
                      </div>

                      {/* Expandable Service Description & Capabilities Panel */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={`service-desc-panel-${service.id}`}
                            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-6 pt-6 border-t border-[#17243A]/10">
                              {/* Dedicated Service Description */}
                              <span className="text-xs font-heading font-bold uppercase tracking-wider block mb-2 text-[#3478F6]">
                                Description
                              </span>
                              <p className="text-base sm:text-lg font-body leading-relaxed mb-6 font-normal text-[#17243A]">
                                {service.description}
                              </p>

                              {/* Core Deliverables */}
                              <span className="text-xs font-heading font-bold uppercase tracking-wider block mb-3.5 text-[#637083]">
                                Core Deliverables & Capabilities
                              </span>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                                {service.detailedCapabilities.map((cap, idx) => (
                                  <div key={idx} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                                    <span className="text-xs sm:text-sm font-body leading-snug font-medium text-[#17243A]">
                                      {cap}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              {/* Consultation Direct Action Link */}
                              <div className="pt-4 border-t border-[#17243A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="text-xs font-body">
                                  <span className="font-semibold block text-[#17243A]">
                                    Ready to initiate this discipline?
                                  </span>
                                  <span className="text-[#637083]">
                                    Tailored project scoping and dedicated sprint timeline.
                                  </span>
                                </div>

                                <Link
                                  href="/contact"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-heading font-bold transition-all shadow-xs active:scale-95 shrink-0 bg-[#101010] text-white hover:bg-[#3478F6]"
                                >
                                  <span>Discuss {service.title}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Card Footer Metric Indicator Aligned at Bottom */}
                    <div className="mt-6 pt-5 border-t border-[#17243A]/10 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-heading font-extrabold text-base block text-[#17243A]">
                          {service.metric}
                        </span>
                        <span className="text-[#637083]">
                          {service.metricLabel}
                        </span>
                      </div>

                      <div className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#17243A]/15 bg-[#F3F5F8] text-[#17243A]">
                        {isExpanded ? 'Description Active' : 'Expand'}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* 2. Strategy to Digital Success Section */}
        <section className="py-20 sm:py-28 bg-gradient-to-b from-[#FFFDF8] via-[#FFF8E9]/60 to-[#F1F6FF]/40 border-b border-[#17243A]/[0.06] relative overflow-hidden">
          {/* Subtle Ambient Background Gradient Blobs */}
          <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#FFE7D8]/50 rounded-full blur-[120px] pointer-events-none -z-10" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#3478F6]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Asymmetrical Text & Philosophy Column (Span 5) */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="lg:col-span-5 flex flex-col items-start"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF8A3D]/30 bg-white/90 text-[#FF8A3D] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                  <span>METHODOLOGY & EXECUTION</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-[1.12]">
                  From Strategy to <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3478F6] via-[#FF8A3D] to-[#FFC857]">
                    Digital Success
                  </span>
                </h2>

                <p className="mt-5 text-base sm:text-lg font-body text-[#637083] leading-relaxed">
                  Every successful digital experience starts with the right strategy. We combine creative thinking, thoughtful design and modern technology to help businesses build a stronger digital presence.
                </p>

                {/* Trust/Process Pill */}
                <div className="mt-8 pt-6 border-t border-[#17243A]/[0.08] flex items-center gap-3 w-full">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#17243A]/[0.08] flex items-center justify-center text-[#3478F6] shadow-2xs shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-body">
                    <span className="font-heading font-bold text-[#17243A] block">
                      End-to-End Alignment
                    </span>
                    <span className="text-[#637083]">
                      Seamless collaboration from initial ideation to long-term digital growth.
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Right Visual Content Blocks (Span 7) */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="lg:col-span-7 flex flex-col gap-4 sm:gap-5"
              >
                {STRATEGY_BLOCKS.map((block) => {
                  const BlockIcon = block.icon;

                  return (
                    <motion.div
                      key={block.number}
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className={`rounded-2xl p-6 sm:p-7 ${block.bg} border ${block.border} shadow-[0_4px_20px_rgba(23,36,58,0.03)] hover:shadow-[0_10px_30px_rgba(23,36,58,0.06)] transition-all flex items-start gap-5`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl ${block.badgeBg} flex items-center justify-center shrink-0 shadow-2xs border border-[#17243A]/[0.05]`}
                      >
                        <BlockIcon className={`w-6 h-6 ${block.badgeText}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h3 className="font-heading font-bold text-lg text-[#17243A] tracking-tight">
                            {block.title}
                          </h3>
                          <span className="font-mono text-xs font-bold text-[#637083]">
                            PHASE // {block.number}
                          </span>
                        </div>

                        <p className="text-sm font-body text-[#637083] leading-relaxed">
                          {block.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Bottom Contact CTA — Short & Premium */}
        <section className="py-20 sm:py-24 bg-[#101827] text-white relative overflow-hidden">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#3478F6]/15 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-[#FF8A3D]/15 rounded-full blur-[130px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl mx-auto text-center flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#63B3FF] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                <span>START A CONVERSATION</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Have a Project in Mind?
              </h2>

              <p className="mt-4 text-base sm:text-lg font-body text-slate-300 leading-relaxed max-w-xl">
                Let&apos;s discuss how the right digital solution can help your business move forward.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-heading font-semibold text-[#101827] bg-white hover:bg-[#F3F5F8] shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4 text-[#101827] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
