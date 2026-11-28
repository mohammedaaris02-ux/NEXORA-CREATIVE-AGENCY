'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ArrowRight } from 'lucide-react';

export default function HomeCTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-[#101827] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#3478F6]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#FF8A3D]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#63B3FF] text-xs font-heading font-bold tracking-wider uppercase mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
            Ready to Move Your Business Forward?
          </h2>

          <p className="mt-6 text-base sm:text-xl font-body text-slate-300 leading-relaxed max-w-2xl">
            We collaborate with forward-thinking brands to engineer digital experiences that build authority and drive measurable impact.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-heading font-semibold text-[#101827] bg-white hover:bg-[#F3F5F8] shadow-lg active:scale-95 transition-all duration-200"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 text-[#101827]" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-heading font-medium text-white hover:text-[#63B3FF] bg-white/5 hover:bg-white/10 border border-white/15 active:scale-95 transition-all duration-200"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
