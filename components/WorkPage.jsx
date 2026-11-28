'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
  X,
  Layers,
  Eye,
  Calendar,
  Briefcase,
  ChevronRight,
  Monitor,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PROJECTS = [
  {
    id: 'fintech-dashboard',
    number: '01',
    title: 'Fintech Dashboard',
    category: 'UI/UX Design',
    categorySlug: 'design',
    description: 'A modern financial dashboard experience.',
    extendedOverview:
      'Designed an intuitive, real-time data visualization interface engineered for fast decision-making and rapid liquidity monitoring with zero visual clutter.',
    problemSolution:
      'Legacy institutional financial systems often suffer from cognitive overload. We redesigned the information architecture using high-contrast visual tokens, customizable widget telemetry, and sub-100ms streaming balance charts.',
    image: '/projects/fintech-dashboard.jpg',
    tags: ['Data Visualization', 'Design Systems', 'Fintech Architecture'],
    deliverables: [
      'Real-Time Telemetry & Liquidity Feeds',
      'Atomic Design System & Color Tokens',
      'Multi-Currency Data Visualization',
      'Full WCAG 2.1 AA Contrast Compliance',
    ],
    techStack: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    role: 'UI/UX Design & Architecture',
    timeline: '8 Weeks',
    accent: '#3478F6',
    accentBorder: 'hover:border-[#3478F6]/40',
    tagColor: 'bg-[#F1F6FF] text-[#3478F6] border-[#3478F6]/20',
  },
  {
    id: 'ecommerce-platform',
    number: '02',
    title: 'E-Commerce Platform',
    category: 'Web Development',
    categorySlug: 'dev',
    description: 'A seamless online shopping experience.',
    extendedOverview:
      'Built a high-performance headless e-commerce storefront with instantaneous cart transitions, responsive product catalogs, and frictionless checkout flows.',
    problemSolution:
      'Modern digital consumers expect sub-second catalog navigation and instant micro-cart updates. We leveraged server-side generation with edge-cached dynamic product pages to maintain lightning-fast page responsiveness.',
    image: '/projects/ecommerce-platform.jpg',
    tags: ['Next.js 16', 'Sub-second Cart', 'Headless Storefront'],
    deliverables: [
      'Sub-Second Edge Rendering & Cart Sync',
      'Modular Headless Product Architecture',
      'Fluid Responsive Mobile Storefront UI',
      'High-Performance Image Optimization',
    ],
    techStack: ['React 19', 'Next.js 16', 'Tailwind CSS', 'Headless Commerce API'],
    role: 'Full-Stack Web Engineering',
    timeline: '10 Weeks',
    accent: '#FF8A3D',
    accentBorder: 'hover:border-[#FF8A3D]/40',
    tagColor: 'bg-[#FFF8E9] text-[#FF8A3D] border-[#FF8A3D]/25',
  },
  {
    id: 'brand-identity',
    number: '03',
    title: 'Brand Identity',
    category: 'Branding',
    categorySlug: 'branding',
    description: 'A distinctive visual identity for a modern brand.',
    extendedOverview:
      'Constructed a bespoke visual identity foundation featuring vector logo geometry, comprehensive brand style guidelines, and scalable design tokens.',
    problemSolution:
      'Emerging modern ventures require consistent visual recognition across digital platforms, physical packaging, and marketing collateral. We crafted a versatile typographic system with harmonized color spaces.',
    image: '/projects/brand-identity.jpg',
    tags: ['Vector Geometry', 'Typography Tokens', 'Style Standards'],
    deliverables: [
      'Bespoke Vector Logo Mark & Monogram',
      'Typography Hierarchy & Token Standards',
      'Harmonized Digital & Print Color Palettes',
      'Cross-Platform Brand Consistency Audits',
    ],
    techStack: ['Vector Geometry', 'Design Tokens', 'Typography Hierarchy', 'Brand Book'],
    role: 'Creative Direction & Identity',
    timeline: '6 Weeks',
    accent: '#FFC857',
    accentBorder: 'hover:border-[#FFC857]/50',
    tagColor: 'bg-[#FFF0B8]/40 text-[#17243A] border-[#FFC857]/40',
  },
  {
    id: 'saas-landing-page',
    number: '04',
    title: 'SaaS Landing Page',
    category: 'Web Design',
    categorySlug: 'design',
    description: 'A conversion-focused digital experience.',
    extendedOverview:
      'Created a high-converting software landing experience with engaging interactive feature tours, responsive typography, and optimal conversion journeys.',
    problemSolution:
      'Converting sophisticated technical buyers requires clarity of value and interactive product demonstrations. We designed a sequenced narrative structure that explains capabilities dynamically.',
    image: '/projects/saas-landing-page.jpg',
    tags: ['Conversion Architecture', 'Responsive UI', 'Interaction Flow'],
    deliverables: [
      'Conversion Architecture & Funnel Design',
      'Interactive Feature Demonstrations',
      'Fluid Responsive Micro-Interactions',
      'Sub-Second First Contentful Paint',
    ],
    techStack: ['Next.js 16', 'Framer Motion', 'Tailwind CSS', 'Conversion CRO'],
    role: 'Web Design & CRO Strategy',
    timeline: '5 Weeks',
    accent: '#63B3FF',
    accentBorder: 'hover:border-[#63B3FF]/50',
    tagColor: 'bg-[#EAF3FF] text-[#3478F6] border-[#3478F6]/20',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'design', label: 'UI/UX & Web Design' },
  { id: 'dev', label: 'Development' },
  { id: 'branding', label: 'Branding' },
];

export default function WorkPage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categorySlug === activeFilter);

  const openProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // Lock body scroll and handle Escape key when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          closeProject();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedProject, closeProject]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#17243A] selection:bg-[#3478F6]/20 selection:text-[#17243A]">
      <Navbar />

      <main className="relative">
        {/* Portfolio Page Hero */}
        <section className="relative py-20 sm:py-28 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden">
          {/* Subtle Architectural Straight Guides */}
          <div
            className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between"
            aria-hidden="true"
          >
            <div className="w-px h-full bg-[#17243A]/[0.035]" />
            <div className="w-px h-full bg-[#17243A]/[0.025] hidden sm:block" />
            <div className="w-px h-full bg-[#17243A]/[0.025] hidden lg:block" />
            <div className="w-px h-full bg-[#17243A]/[0.035]" />
          </div>

          {/* Ambient Background Warm Gradient */}
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[850px] h-[400px] bg-gradient-to-tr from-[#F1F6FF] via-[#FFF8E9]/70 to-[#FFF0B8]/40 rounded-full blur-[140px] pointer-events-none -z-10"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl mx-auto text-center"
            >
              {/* Badge */}
              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full border border-[#17243A]/10 bg-[#F1F6FF] text-[#3478F6] text-xs font-heading font-bold tracking-wider uppercase mb-6 shadow-2xs">
                <div className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#3478F6] shrink-0" />
                  <span>SELECTED WORK</span>
                </div>
                <span className="w-1 h-1 rounded-full bg-[#3478F6]/40 hidden xs:inline-block" />
                <span className="font-mono text-[#637083]">04 CURATED PROJECTS</span>
              </div>

              {/* Exact Suggested Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[#17243A] tracking-tight leading-[1.06]">
                Selected Work
              </h1>

              {/* Exact Supporting Text */}
              <p className="mt-5 text-lg sm:text-xl font-body text-[#637083] leading-relaxed max-w-2xl mx-auto font-normal">
                Explore a selection of digital experiences, creative solutions and projects built to make an impact.
              </p>

              {/* Editorial Category Filter Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2 pt-4 border-t border-[#17243A]/[0.06]">
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#637083] mr-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#3478F6]" />
                  <span>FILTER:</span>
                </div>
                {CATEGORIES.map((cat) => {
                  const isActive = activeFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveFilter(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#101827] text-white shadow-xs'
                          : 'bg-white text-[#637083] hover:text-[#17243A] border border-[#17243A]/[0.08] hover:border-[#17243A]/20'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 1 & 2. Structured Horizontal Portfolio Showcase Rows (Equal Sizing & Symmetrical Alignment) */}
        <section className="py-20 sm:py-28 bg-[#F3F5F8] border-b border-[#17243A]/[0.06] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="space-y-10 sm:space-y-14 lg:space-y-16"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const isEven = index % 2 === 1;

                  return (
                    <motion.article
                      key={project.id}
                      layout={!prefersReducedMotion}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, scale: 0.98 }}
                      onClick={() => openProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openProject(project);
                        }
                      }}
                      aria-label={`Open project details for ${project.title}`}
                      className="group relative rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300 ease-in-out cursor-pointer overflow-hidden border-[1.5px] border-[#101010] bg-white text-[#17243A] shadow-[9px_9px_0px_#FFC928] hover:shadow-[9px_9px_0px_#101010]"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Image Showcase Column: Always exactly 7 cols with 16:10 aspect ratio */}
                        <div
                          className={`lg:col-span-7 ${
                            isEven ? 'lg:order-2' : 'lg:order-1'
                          } order-1`}
                        >
                          <div
                            className="relative rounded-2xl overflow-hidden bg-[#101827] border-[1.5px] border-[#101010] shadow-md group-hover:shadow-xl transition-shadow duration-300 group/img cursor-pointer"
                            onClick={() => openProject(project)}
                          >
                            {/* Browser / Viewport Mockup Header Bar */}
                            <div className="px-4 py-2.5 bg-[#171D29] border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                                <span className="ml-2 text-[11px] text-slate-400 hidden sm:inline">
                                  nexora.agency/work/{project.id}
                                </span>
                              </div>

                              <div className="flex items-center gap-1 text-[11px] text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="font-heading font-semibold">Active Build</span>
                              </div>
                            </div>

                            {/* Consistent 16:10 Aspect Ratio Image Container */}
                            <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
                              <img
                                src={project.image}
                                alt={`${project.title} - ${project.category} preview by NEXORA`}
                                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                                loading="lazy"
                              />

                              {/* Refined Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/70 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />

                              {/* Floating Interaction Pills on Hover */}
                              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                                <div className="px-3 py-1.5 rounded-lg bg-[#101827]/85 backdrop-blur-md border border-white/15 text-white text-xs font-heading font-medium shadow-md flex items-center gap-2">
                                  <Eye className="w-3.5 h-3.5 text-[#63B3FF]" />
                                  <span>{project.deliverables[0]}</span>
                                </div>

                                <div className="px-3.5 py-1.5 rounded-lg bg-white/95 backdrop-blur-md text-[#101827] text-xs font-heading font-bold shadow-md hidden sm:flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                                  <span>Explore Case Details</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Content Column: Always exactly 5 cols with aligned typography */}
                        <div
                          className={`lg:col-span-5 ${
                            isEven ? 'lg:order-1' : 'lg:order-2'
                          } order-2 flex flex-col justify-between`}
                        >
                          <div>
                            {/* Project Identification Badge */}
                            <div className="flex items-center justify-between gap-4 mb-4">
                              <div className="flex items-center gap-2.5">
                                <span className="font-mono text-xs font-bold text-[#637083] tracking-wider uppercase">
                                  PROJECT // {project.number}
                                </span>
                                <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold border border-[#17243A]/10 bg-[#F3F5F8] text-[#17243A]">
                                  {project.category}
                                </span>
                              </div>

                              <div className="w-9 h-9 rounded-full bg-[#F3F5F8] text-[#17243A] border border-[#17243A]/[0.08] group-hover:bg-[#101827] group-hover:text-white transition-all duration-300 flex items-center justify-center shrink-0">
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>
                            </div>

                            {/* Project Title */}
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#17243A] group-hover:text-[#3478F6] tracking-tight transition-colors duration-200">
                              {project.title}
                            </h2>

                            {/* Supporting Description */}
                            <p className="mt-3 text-base sm:text-lg font-body text-[#637083] leading-relaxed">
                              {project.description}
                            </p>

                            {/* Deliverables Checklist */}
                            <div className="mt-6 space-y-2.5">
                              {project.deliverables.slice(0, 3).map((item, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-body text-[#17243A]">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>

                            {/* Project Tags */}
                            <div className="mt-6 flex flex-wrap gap-2">
                              {project.tags.map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="px-2.5 py-1 rounded-md text-[11px] font-heading font-medium bg-[#F3F5F8] border border-[#17243A]/[0.08] text-[#17243A]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action Button */}
                          <div className="mt-8 pt-6 border-t border-[#17243A]/[0.08] flex items-center justify-between">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openProject(project);
                              }}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-heading font-bold text-white bg-[#101827] hover:bg-[#3478F6] transition-all shadow-sm active:scale-95 cursor-pointer"
                            >
                              <span>Explore Project</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </button>

                            <span className="text-xs font-mono text-[#637083] hidden sm:inline">
                              Click row to view specs
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Project Detail View — Premium Interactive Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto bg-[#101827]/80 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              onClick={closeProject}
            >
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 20 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFFDF8] rounded-3xl border border-[#17243A]/10 shadow-[0_25px_80px_rgba(16,24,39,0.25)] my-auto flex flex-col text-[#17243A]"
              >
                {/* Modal Top Control Bar */}
                <div className="sticky top-0 z-20 px-6 sm:px-8 py-4 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#17243A]/[0.08] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="font-bold text-[#3478F6]">NEXORA // CASE STUDY</span>
                    <span className="text-[#637083] hidden sm:inline">
                      • {selectedProject.number} ({selectedProject.category})
                    </span>
                  </div>

                  {/* Prominent Back to Work / Close Button */}
                  <button
                    type="button"
                    onClick={closeProject}
                    aria-label="Close project detail view"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-heading font-bold text-[#17243A] bg-[#F3F5F8] hover:bg-[#101827] hover:text-white border border-[#17243A]/[0.08] transition-all duration-200 cursor-pointer shadow-xs active:scale-95"
                  >
                    <X className="w-4 h-4" />
                    <span>Back to Work</span>
                  </button>
                </div>

                {/* Modal Body Content */}
                <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                  {/* Hero Image Presentation */}
                  <div className="relative rounded-2xl overflow-hidden bg-[#101827] border border-[#17243A]/10 shadow-lg">
                    {/* Viewport bar */}
                    <div className="px-4 py-2.5 bg-[#171D29] border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 text-slate-300">nexora.agency/work/{selectedProject.id}</span>
                      </div>
                      <span className="text-[11px] text-emerald-400 font-semibold hidden sm:inline">
                        Verified Production Build
                      </span>
                    </div>

                    <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[440px] overflow-hidden bg-slate-900">
                      <img
                        src={selectedProject.image}
                        alt={`${selectedProject.title} detailed visual presentation`}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Project Metadata & Headline Area */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#17243A]/[0.08]">
                    <div className="max-w-2xl">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-heading font-semibold border mb-3 bg-[#F1F6FF] text-[#3478F6] border-[#3478F6]/20">
                        <span>{selectedProject.category}</span>
                      </div>

                      <h2
                        id="project-modal-title"
                        className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight"
                      >
                        {selectedProject.title}
                      </h2>

                      <p className="mt-3 text-lg font-body text-[#637083] leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Quick Specs Pill Box */}
                    <div className="p-4 rounded-2xl bg-[#F3F5F8] border border-[#17243A]/[0.06] flex flex-col gap-2 min-w-[240px]">
                      <div className="flex items-center gap-2 text-xs font-body text-[#637083]">
                        <Briefcase className="w-3.5 h-3.5 text-[#3478F6]" />
                        <span>Role:</span>
                        <span className="font-semibold text-[#17243A]">{selectedProject.role}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-body text-[#637083]">
                        <Calendar className="w-3.5 h-3.5 text-[#FF8A3D]" />
                        <span>Duration:</span>
                        <span className="font-semibold text-[#17243A]">{selectedProject.timeline}</span>
                      </div>
                    </div>
                  </div>

                  {/* In-Depth Overview Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left: Project Narrative (Span 7) */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <h3 className="text-base font-heading font-bold text-[#17243A] uppercase tracking-wider mb-2">
                          Project Overview
                        </h3>
                        <p className="text-sm sm:text-base font-body text-[#637083] leading-relaxed">
                          {selectedProject.extendedOverview}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-base font-heading font-bold text-[#17243A] uppercase tracking-wider mb-2">
                          Engineering & Architectural Scope
                        </h3>
                        <p className="text-sm sm:text-base font-body text-[#637083] leading-relaxed">
                          {selectedProject.problemSolution}
                        </p>
                      </div>

                      {/* Tech Stack Chips */}
                      <div>
                        <h3 className="text-xs font-heading font-bold text-[#17243A] uppercase tracking-wider mb-3">
                          Technologies & Frameworks
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#F3F5F8] text-[#17243A] border border-[#17243A]/[0.08]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Core Deliverables Checklist (Span 5) */}
                    <div className="lg:col-span-5 rounded-2xl bg-white border border-[#17243A]/[0.08] p-6 sm:p-7 shadow-xs flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-heading font-bold text-[#17243A] uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-[#3478F6]" />
                          <span>Core Deliverables</span>
                        </h3>

                        <ul className="space-y-3.5">
                          {selectedProject.deliverables.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-body text-[#17243A]">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Modal Direct Inquiry CTA */}
                      <div className="mt-8 pt-6 border-t border-[#17243A]/[0.08]">
                        <span className="text-xs font-body text-[#637083] block mb-3">
                          Looking to build something similar?
                        </span>
                        <Link
                          href="/contact"
                          onClick={() => {
                            closeProject();
                          }}
                          className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full font-heading font-bold text-xs sm:text-sm bg-[#101827] text-white hover:bg-[#3478F6] transition-colors shadow-md active:scale-98"
                        >
                          <span>Discuss {selectedProject.title}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* =========================================================================
            3. NEW Editorial Section — "More Than Just Design"
            Approach, Digital Capabilities & Project Execution Workflow
            ========================================================================= */}
        <section className="relative py-24 sm:py-32 bg-[#FFFDF8] border-b border-[#17243A]/[0.06] overflow-hidden">
          {/* Subtle Architectural Grid Accent Lines */}
          <div
            className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between"
            aria-hidden="true"
          >
            <div className="w-px h-full bg-[#17243A]/[0.03]" />
            <div className="w-px h-full bg-[#17243A]/[0.02] hidden sm:block" />
            <div className="w-px h-full bg-[#17243A]/[0.02] hidden lg:block" />
            <div className="w-px h-full bg-[#17243A]/[0.03]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 lg:items-stretch items-start">
              {/* Left Column: Comprehensive Editorial Narrative & Creative Approach */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 flex flex-col justify-between h-auto lg:h-full space-y-6"
              >
                {/* 1. Header & Introductory Area */}
                <div>
                  {/* Small Creative Label */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#17243A]/10 bg-[#FFF8E9] text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                    <span>OUR APPROACH</span>
                  </div>

                  {/* Large Expressive Heading */}
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-[1.12]">
                    More Than <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17243A] via-[#3478F6] to-[#FF8A3D]">
                      Just Design.
                    </span>
                  </h2>

                  {/* Short Supporting Paragraph */}
                  <p className="mt-4 text-base sm:text-lg font-body text-[#637083] leading-relaxed">
                    We bring ideas to life through thoughtful design, purposeful development, and digital experiences built to make an impact.
                  </p>

                  {/* Strategic Capability Tags */}
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-mono text-[#637083]">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F5F8] border border-[#17243A]/[0.06] text-[#17243A] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3478F6]" />
                      Strategy-First Mindset
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F5F8] border border-[#17243A]/[0.06] text-[#17243A] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D]" />
                      Bespoke Systems
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F5F8] border border-[#17243A]/[0.06] text-[#17243A] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFC928]" />
                      Measurable Impact
                    </span>
                  </div>
                </div>

                {/* 2. Our Approach to Every Project */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#17243A]/[0.08] shadow-2xs">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#3478F6] block mb-2">
                    METHODOLOGY // EXECUTION
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#17243A] tracking-tight">
                    Our Approach to Every Project
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-body text-[#637083] leading-relaxed">
                    At NEXORA, our approach to every project is grounded in strategic clarity, intentional creativity, and human-centered design. We turn ambitious business concepts into cohesive digital experiences by balancing brand elegance with technical performance, ensuring every touchpoint delivers measurable value.
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#17243A]/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-body text-[#17243A]">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3478F6]" />
                      <span>Strategic Vision Alignment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D]" />
                      <span>User-Centric Architecture</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFC928]" />
                      <span>Design System Foundations</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Production-Ready Engineering</span>
                    </div>
                  </div>
                </div>

                {/* 3. What Makes Our Work Meaningful — 4 Structured Content Blocks */}
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 pb-1">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#637083] whitespace-nowrap shrink-0">
                      CORE PILLARS
                    </span>
                    <span className="font-heading font-extrabold text-xs sm:text-sm text-[#17243A] uppercase tracking-wider text-right">
                      What Makes Our Work Meaningful
                    </span>
                  </div>

                  {[
                    {
                      num: '01',
                      title: 'Understanding the Vision',
                      desc: 'We begin by understanding the idea, business goals, and intended audience.',
                      accentBg: 'bg-[#F1F6FF] text-[#3478F6] border-[#3478F6]/20',
                      points: [
                        'Deep stakeholder interviews & objective mapping',
                        'Target audience personas & behavioral insights',
                      ],
                    },
                    {
                      num: '02',
                      title: 'Creating the Experience',
                      desc: 'We bring together visual design, usability, and clear information structure.',
                      accentBg: 'bg-[#FFF8E9] text-[#FF8A3D] border-[#FF8A3D]/25',
                      points: [
                        'Design systems with reusable atomic tokens',
                        'Interactive prototypes & intuitive user flows',
                      ],
                    },
                    {
                      num: '03',
                      title: 'Building with Purpose',
                      desc: 'We focus on responsive development, functional details, and consistent quality.',
                      accentBg: 'bg-[#FFF0B8]/50 text-[#17243A] border-[#FFC928]/40',
                      points: [
                        'Clean, type-safe modern component stack',
                        'Sub-second page speeds & cross-device rigor',
                      ],
                    },
                    {
                      num: '04',
                      title: 'Continuous Attention to Detail',
                      desc: 'We refine the experience to ensure the final digital product feels cohesive and professional.',
                      accentBg: 'bg-[#F1F6FF] text-[#3478F6] border-[#3478F6]/20',
                      points: [
                        'Micro-interactions & accessible typography',
                        'Rigorous cross-browser QA & seamless launch',
                      ],
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="group p-5 rounded-2xl bg-white border border-[#17243A]/[0.08] hover:border-[#3478F6]/30 transition-all duration-200 shadow-2xs hover:shadow-xs relative overflow-hidden"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md border ${item.accentBg}`}
                        >
                          {item.num}
                        </span>
                        <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#17243A] tracking-tight group-hover:text-[#3478F6] transition-colors">
                          {item.num} — {item.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm font-body text-[#637083] leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="mt-3.5 pt-3 border-t border-[#17243A]/[0.04] flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-body text-[#17243A]/80">
                        {item.points.map((pt, pIdx) => (
                          <span key={pIdx} className="inline-flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#3478F6]" />
                            {pt}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4. Closing Statement Callout Card */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF8E9]/80 border border-[#FF8A3D]/25 relative overflow-hidden shadow-2xs">
                  <div className="flex items-start gap-3.5">
                    <Sparkles className="w-5 h-5 text-[#FF8A3D] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF8A3D] block mb-1">
                        NEXORA PHILOSOPHY
                      </span>
                      <p className="text-sm sm:text-base font-body font-medium italic text-[#17243A] leading-relaxed">
                        &ldquo;Great digital experiences come from thoughtful ideas, purposeful design, and careful execution.&rdquo;
                      </p>
                      <p className="mt-2 text-xs font-body text-[#637083] leading-relaxed">
                        From initial strategy through final deployment, every project is built to deliver lasting brand impact and functional performance.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 5. Preserved CTA Button Linking to Services */}
                <div className="pt-4 mt-auto">
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-4 pt-4 border-t border-[#17243A]/[0.06]">
                    <div>
                      <span className="text-xs font-heading font-bold text-[#17243A] block">
                        Explore Our Capabilities
                      </span>
                      <span className="text-xs font-body text-[#637083]">
                        Discover how our services align with your project objectives.
                      </span>
                    </div>
                    <Link
                      href="/services"
                      className="group shrink-0 inline-flex items-center justify-center gap-3 px-6 xl:px-7 py-3.5 rounded-full text-sm font-heading font-semibold text-white bg-[#101827] hover:bg-[#17243A] shadow-md hover:shadow-lg active:scale-98 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] w-full sm:w-auto lg:w-full xl:w-auto"
                    >
                      <span>Let&apos;s Discuss Your Project</span>
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </div>
                    </Link>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 4 Visually Distinct Editorial Content Blocks */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                {[
                  {
                    step: '01',
                    title: 'Discover',
                    summary: 'Understand the project goals, audience, and requirements through research and structured discovery.',
                    accentColor: '#3478F6',
                    accentBg: 'bg-[#F1F6FF]',
                    accentText: 'text-[#3478F6]',
                    badge: 'RESEARCH & STRATEGY',
                    deliverables: [
                      {
                        label: 'Stakeholder Discovery',
                        desc: 'In-depth interviews and business goal alignment to clarify project vision.',
                      },
                      {
                        label: 'Audience Research',
                        desc: 'User persona mapping and behavioral insight gathering for tailored solutions.',
                      },
                      {
                        label: 'Opportunity Benchmarking',
                        desc: 'Competitor analysis and digital positioning to carve a distinct market space.',
                      },
                      {
                        label: 'Architecture Roadmap',
                        desc: 'Scope definition, technical stack evaluation, and project milestone planning.',
                      },
                    ],
                  },
                  {
                    step: '02',
                    title: 'Design',
                    summary: 'Create thoughtful interfaces, design systems, and cohesive visual brand experiences.',
                    accentColor: '#FF8A3D',
                    accentBg: 'bg-[#FFF8E9]',
                    accentText: 'text-[#FF8A3D]',
                    badge: 'UI/UX & PROTOTYPING',
                    deliverables: [
                      {
                        label: 'Design System Tokens',
                        desc: 'Reusable component libraries, atomic tokens, and consistent typography.',
                      },
                      {
                        label: 'Interactive Prototypes',
                        desc: 'High-fidelity clickable user flows for early validation and user testing.',
                      },
                      {
                        label: 'Visual Aesthetics',
                        desc: 'Carefully crafted layouts balancing brand personality with clarity and elegance.',
                      },
                      {
                        label: 'Accessibility Standards',
                        desc: 'WCAG 2.1 AA contrast compliance, inclusive design, and motion choreography.',
                      },
                    ],
                  },
                  {
                    step: '03',
                    title: 'Develop',
                    summary: 'Build responsive, functional digital experiences engineered for speed and reliability.',
                    accentColor: '#FFC928',
                    accentBg: 'bg-[#FFF0B8]/40',
                    accentText: 'text-[#17243A]',
                    badge: 'ENGINEERING & PERFORMANCE',
                    deliverables: [
                      {
                        label: 'Modern Stack Engineering',
                        desc: 'Clean, type-safe architecture with Next.js, React, and modular components.',
                      },
                      {
                        label: 'Sub-Second Page Loads',
                        desc: 'Server-side rendering, asset optimization, and edge caching for rapid speed.',
                      },
                      {
                        label: 'Cross-Device Rigor',
                        desc: 'Flawless responsive behavior across desktop, tablet, and mobile viewports.',
                      },
                      {
                        label: 'Quality Assurance & Launch',
                        desc: 'Thorough browser testing, semantic SEO hygiene, and seamless production deploy.',
                      },
                    ],
                  },
                  {
                    step: '04',
                    title: 'What We Focus On',
                    summary: 'The core execution principles guiding every digital product and brand experience we ship.',
                    accentColor: '#3478F6',
                    accentBg: 'bg-[#F1F6FF]',
                    accentText: 'text-[#3478F6]',
                    badge: 'CORE PRINCIPLES',
                    deliverables: [
                      {
                        label: 'User-focused experiences',
                        desc: 'Design interfaces around real user needs, intuitive journeys, and effortless interaction.',
                      },
                      {
                        label: 'Purposeful creativity',
                        desc: 'Combine visual quality and brand elegance with practical, conversion-focused functionality.',
                      },
                      {
                        label: 'Responsive development',
                        desc: 'Build experiences that work seamlessly and perform reliably across all modern devices.',
                      },
                      {
                        label: 'Attention to detail',
                        desc: 'Maintain pixel consistency, usability rigor, and long-term codebase maintainability.',
                      },
                    ],
                  },
                ].map((block, idx) => (
                  <motion.div
                    key={block.step}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReducedMotion ? 0 : idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative rounded-2xl p-7 sm:p-9 bg-white border border-[#17243A]/[0.08] hover:border-[#3478F6]/40 hover:bg-[#FDFEFE] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,36,58,0.06)] overflow-hidden"
                  >
                    {/* Left Edge Accent Bar on Hover */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-[#3478F6] transition-colors duration-300"
                      aria-hidden="true"
                    />

                    {/* Top Row: Number, Badge, and Arrow */}
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#17243A]/[0.06]">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-2xl sm:text-3xl font-black text-[#17243A]/25 group-hover:text-[#3478F6] transition-colors duration-300 tracking-tight">
                          {block.step}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-[#17243A]/20" />
                        <span
                          className={`font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${block.accentBg} ${block.accentText}`}
                        >
                          {block.badge}
                        </span>
                      </div>

                      <div className="w-8 h-8 rounded-full bg-[#F3F5F8] group-hover:bg-[#F1F6FF] text-[#637083] group-hover:text-[#3478F6] flex items-center justify-center transition-all duration-200">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>

                    {/* Middle: Title & Main Summary */}
                    <div className="mt-5">
                      <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#17243A] tracking-tight group-hover:text-[#101827] transition-colors">
                        {block.step} — {block.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base font-body text-[#637083] leading-relaxed">
                        {block.summary}
                      </p>
                    </div>

                    {/* Bottom: Editorial Focus Checklist */}
                    <ul className="mt-5 pt-4 border-t border-[#17243A]/[0.05] space-y-2.5">
                      {block.deliverables.map((item, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-body text-[#17243A]/90"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3478F6] shrink-0 mt-1.5" />
                          <div>
                            <span className="font-heading font-bold text-[#17243A] mr-1.5">
                              {item.label}
                            </span>
                            <span className="text-[#637083] font-normal">
                              — {item.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Contact CTA */}
        <section className="py-20 sm:py-28 bg-[#101827] text-white relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#3478F6]/20 via-[#FF8A3D]/10 to-transparent rounded-full blur-[120px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl mx-auto text-center flex flex-col items-center"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#63B3FF] text-xs font-heading font-bold tracking-wider uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                <span>NEXT STEP</span>
              </div>

              {/* Exact Suggested Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Have a Project in Mind?
              </h2>

              {/* Exact Suggested Description */}
              <p className="mt-4 text-base sm:text-lg font-body text-slate-300 max-w-xl leading-relaxed">
                Let&apos;s create something meaningful for your business.
              </p>

              {/* Exact Suggested Button */}
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-heading font-semibold text-[#101827] bg-white hover:bg-[#F3F5F8] shadow-md hover:shadow-xl active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
                >
                  <span>Start a Project</span>
                  <div className="w-6 h-6 rounded-full bg-[#101827]/10 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5 text-[#101827]" />
                  </div>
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
