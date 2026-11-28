'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles, Mail } from 'lucide-react';

export default function ContactShortcut() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden">
      {/* Precision Column Guide Lines (Straight-Line Architectural Aesthetic) */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between" aria-hidden="true">
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden lg:block" />
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-[#FFF8E9] via-[#FFF0B8]/30 to-[#FFE7D8]/40 border border-[#FFC857]/60 shadow-[0_20px_50px_rgba(23,36,58,0.06)] overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8"
        >
          {/* Ambient Card Background Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#3478F6]/10 rounded-full blur-[90px] pointer-events-none -z-10" />

          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFC857] bg-[#FFF0B8] text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
              <span>START A CONVERSATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#17243A] tracking-tight leading-tight">
              Ready to Move Your Business Forward?
            </h2>

            <p className="mt-4 text-base sm:text-lg font-body text-[#637083] leading-relaxed">
              Have an idea or looking for a digital partner? Tell us about your project. We&apos;d love to hear from you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0 w-full sm:w-auto">
            {/* Primary Contact Shortcut navigating directly to #contact */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-base font-heading font-semibold text-white bg-[#3478F6] hover:bg-[#2563EB] shadow-[0_10px_25px_rgba(52,120,246,0.25)] hover:shadow-[0_14px_30px_rgba(52,120,246,0.35)] active:scale-[0.98] transition-all duration-200"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 text-white/90" />
            </a>

            {/* Secondary Shortcut navigating to #work */}
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-base font-heading font-medium text-[#17243A] hover:text-[#3478F6] bg-white hover:bg-[#FFFDF8] border border-[#17243A]/[0.12] hover:border-[#3478F6]/40 shadow-xs active:scale-[0.98] transition-all duration-200"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 text-[#637083]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
