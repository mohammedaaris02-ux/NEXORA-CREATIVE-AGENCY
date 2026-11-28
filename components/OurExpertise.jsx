'use client';

import { motion } from 'framer-motion';
import { Palette, Code2, Fingerprint, TrendingUp, ArrowUpRight, Sparkles } from 'lucide-react';

const SERVICES_DATA = [
  {
    id: 'ui-ux',
    number: '01',
    title: 'UI/UX DESIGN',
    description: 'Crafting intuitive, engaging and user-focused digital experiences.',
    icon: Palette,
    accent: '#FF8A3D',
    bg: 'bg-gradient-to-br from-[#FFF8E9] via-white to-white',
    border: 'border-[#FFC857]/50 hover:border-[#FF8A3D]/60',
    iconBg: 'bg-[#FFF0B8]',
    iconColor: 'text-[#FF8A3D]',
    span: 'md:col-span-7',
    features: ['User Research', 'Design Systems', 'Interactive Prototyping'],
  },
  {
    id: 'web-dev',
    number: '02',
    title: 'WEB DEVELOPMENT',
    description: 'Building fast, scalable and high-performance websites and applications.',
    icon: Code2,
    accent: '#3478F6',
    bg: 'bg-gradient-to-br from-[#EAF3FF] via-white to-white',
    border: 'border-[#3478F6]/25 hover:border-[#3478F6]/60',
    iconBg: 'bg-[#EAF3FF]',
    iconColor: 'text-[#3478F6]',
    span: 'md:col-span-5',
    features: ['Next.js 16 Architecture', 'Sub-Second Speeds'],
  },
  {
    id: 'branding',
    number: '03',
    title: 'BRAND IDENTITY',
    description: 'Creating memorable visual identities that make brands stand out.',
    icon: Fingerprint,
    accent: '#FFC857',
    bg: 'bg-gradient-to-br from-[#FFF0B8]/35 via-white to-white',
    border: 'border-[#FFC857]/45 hover:border-[#FFC857]/80',
    iconBg: 'bg-[#FFF0B8]',
    iconColor: 'text-[#17243A]',
    span: 'md:col-span-5',
    features: ['Visual Identity Kits', 'Typography & Guidelines'],
  },
  {
    id: 'strategy',
    number: '04',
    title: 'DIGITAL STRATEGY',
    description: 'Helping businesses grow through smart digital solutions and strategy.',
    icon: TrendingUp,
    accent: '#3478F6',
    bg: 'bg-gradient-to-br from-[#EAF3FF]/60 via-white to-[#FFE7D8]/30',
    border: 'border-[#3478F6]/25 hover:border-[#3478F6]/60',
    iconBg: 'bg-[#EAF3FF]',
    iconColor: 'text-[#3478F6]',
    span: 'md:col-span-7',
    features: ['Conversion Optimization', 'Growth Roadmaps', 'Scalable Solutions'],
  },
];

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

export default function OurExpertise() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-[#FFF8E9] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden"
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FFC857] bg-[#FFF0B8] text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
            <span>OUR EXPERTISE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-tight">
            What We Do
          </h2>

          <p className="mt-4 text-base sm:text-lg font-body text-[#637083] leading-relaxed font-normal">
            We combine creativity, strategy and technology to build digital experiences that help businesses grow.
          </p>
        </div>

        {/* Asymmetric 12-Column Grid with Varied Card Spans */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch"
        >
          {SERVICES_DATA.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`${service.span} ${service.bg} ${service.border} group relative rounded-3xl p-8 sm:p-10 border shadow-[0_6px_30px_rgba(23,36,58,0.04)] hover:shadow-[0_20px_45px_rgba(23,36,58,0.09)] transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  {/* Top Row: Icon & Number Badge */}
                  <div className="flex items-center justify-between mb-8 pb-5 border-b border-[#17243A]/[0.06]">
                    <div className={`w-13 h-13 rounded-2xl ${service.iconBg} ${service.iconColor} border border-[#17243A]/[0.08] flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="font-mono text-xs sm:text-sm font-bold text-[#637083] group-hover:text-[#17243A] px-3.5 py-1 rounded-full bg-white border border-[#17243A]/[0.08] transition-colors">
                      {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#17243A] tracking-tight mb-3 group-hover:text-[#3478F6] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base font-body text-[#637083] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Visual Features List */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {service.features.map((feat) => (
                      <span
                        key={feat}
                        className="px-3 py-1.5 rounded-xl text-xs font-heading font-medium bg-white/80 border border-[#17243A]/[0.07] text-[#17243A]"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-9 pt-5 border-t border-[#17243A]/[0.06] flex items-center justify-between text-xs sm:text-sm font-heading font-semibold text-[#17243A] group-hover:text-[#3478F6] transition-colors">
                  <span>Explore Capability</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
