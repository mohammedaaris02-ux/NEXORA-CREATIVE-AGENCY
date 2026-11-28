'use client';

import { motion } from 'framer-motion';
import { Palette, Code2, Fingerprint, TrendingUp, ArrowUpRight, Sparkles } from 'lucide-react';

const SERVICES = [
  {
    number: '01',
    title: 'UI/UX DESIGN',
    description: 'Crafting intuitive, engaging and user-focused digital experiences.',
    icon: Palette,
  },
  {
    number: '02',
    title: 'WEB DEVELOPMENT',
    description: 'Building fast, scalable and high-performance websites and applications.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'BRAND IDENTITY',
    description: 'Creating memorable visual identities that make brands stand out.',
    icon: Fingerprint,
  },
  {
    number: '04',
    title: 'DIGITAL STRATEGY',
    description: 'Helping businesses grow through smart digital solutions and strategy.',
    icon: TrendingUp,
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
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[320px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md text-violet-300 text-xs font-semibold tracking-wider uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>OUR EXPERTISE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            What We Do
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
            We combine creativity, strategy and technology to build digital experiences that help businesses grow.
          </p>
        </div>

        {/* Responsive 4-Column Grid (Desktop 4, Tablet 2, Mobile 1) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="group relative rounded-3xl p-7 sm:p-8 bg-gradient-to-b from-white/[0.05] via-[#0E0F17]/80 to-[#08090D] border border-white/[0.08] hover:border-violet-500/40 backdrop-blur-sm transition-colors duration-300 hover:shadow-2xl hover:shadow-violet-950/40 flex flex-col justify-between"
              >
                {/* Ambient Card Top Glow on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl bg-gradient-to-r from-transparent via-violet-500/0 to-transparent group-hover:via-violet-500/50 transition-all duration-300" />

                <div>
                  {/* Card Header: Icon & Number Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-violet-600/20 via-purple-600/15 to-indigo-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 group-hover:scale-105 group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-400 group-hover:shadow-lg group-hover:shadow-violet-600/30 transition-all duration-300">
                      <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <span className="text-xs sm:text-sm font-mono font-semibold text-neutral-500 group-hover:text-violet-300 px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.05] transition-colors duration-300">
                      {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white tracking-tight mt-7 mb-3 group-hover:text-violet-200 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer: Subtle Arrow & Accent */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-neutral-500 group-hover:text-violet-300 transition-colors duration-300">
                  <span className="font-medium tracking-wide">Explore Capability</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
