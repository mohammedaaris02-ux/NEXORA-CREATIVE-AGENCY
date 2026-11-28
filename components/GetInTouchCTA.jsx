'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Mail, CheckCircle2 } from 'lucide-react';

export default function GetInTouchCTA() {
  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-b from-[#FFFDF8] via-[#FFE7D8]/30 to-[#FFF8E9] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden">
      {/* Precision Column Guide Lines (Straight-Line Architectural Aesthetic) */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none flex justify-between" aria-hidden="true">
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-[#17243A]/[0.03] hidden lg:block" />
        <div className="w-px h-full bg-[#17243A]/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="relative rounded-3xl p-8 sm:p-14 lg:p-16 bg-gradient-to-br from-[#FFE7D8]/70 via-[#FFF1B8]/40 to-[#FFFDF8] border border-[#FF8A3D]/30 shadow-[0_20px_60px_rgba(23,36,58,0.06)] overflow-hidden"
        >
          {/* Ambient Lighting Orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#3478F6]/10 rounded-full blur-[100px] pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF8A3D]/10 rounded-full blur-[90px] pointer-events-none -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-8 flex flex-col items-start">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF8A3D]/30 bg-white/80 text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-5 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                <span>GET IN TOUCH</span>
              </div>

              {/* Large Expressive Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-[#17243A] tracking-tight leading-[1.08]">
                Have a project in mind? <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3478F6] via-[#FF8A3D] to-[#FFC857]">
                  Let&apos;s make it happen.
                </span>
              </h2>

              {/* Supporting Text */}
              <p className="mt-5 text-base sm:text-lg font-body text-[#637083] leading-relaxed max-w-2xl">
                Have an idea or looking for a digital partner? Tell us about your project. We&apos;d love to hear from you.
              </p>

              {/* Contact Teaser Chips */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#17243A]/[0.08] text-xs sm:text-sm font-heading font-semibold text-[#17243A] shadow-2xs">
                  <Mail className="w-4 h-4 text-[#3478F6]" />
                  <span>hello@nexora.studio</span>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#17243A]/[0.08] text-xs sm:text-sm font-heading font-semibold text-[#17243A] shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Open for new projects</span>
                </div>
              </div>
            </div>

            {/* Right Action Column: Required "Get In Touch" Button */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full text-base sm:text-lg font-heading font-semibold text-white bg-[#3478F6] hover:bg-[#2563EB] shadow-[0_12px_28px_rgba(52,120,246,0.3)] hover:shadow-[0_16px_35px_rgba(52,120,246,0.4)] active:scale-[0.98] transition-all duration-200 group text-center"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <p className="mt-3 text-xs font-body text-[#637083] text-center lg:text-right">
                Navigates to direct inquiry form
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
