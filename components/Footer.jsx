'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, Sparkles, Layers, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#17243A]/[0.08] bg-[#FFF8E9] text-[#17243A] relative overflow-hidden">
      {/* Decorative top hairline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#17243A]/[0.08]">
          {/* Col 1: Brand & Narrative (Span 5) */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#101827] flex items-center justify-center text-white">
                <span className="font-heading font-black text-xs text-transparent bg-clip-text bg-gradient-to-tr from-[#3478F6] via-[#63B3FF] to-[#FF8A3D]">
                  NX
                </span>
              </div>
              <div className="flex items-baseline">
                <span className="font-heading font-extrabold text-xl tracking-tight text-[#17243A]">
                  NEXORA
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A3D] ml-1 inline-block" />
              </div>
            </Link>

            <p className="text-sm font-body text-[#637083] leading-relaxed max-w-sm mt-1">
              We transform bold ideas into meaningful digital experiences through strategy, design and technology.
            </p>

            <div className="flex items-center gap-2 mt-2 px-3 py-1.5 rounded-full bg-white border border-[#17243A]/[0.08] shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-heading font-medium text-[#17243A]">
                Open for new projects
              </span>
            </div>
          </div>

          {/* Col 2: Core Disciplines (Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#17243A]">
              Disciplines
            </span>
            <ul className="space-y-2.5 text-sm font-body text-[#637083]">
              <li>
                <Link href="/services" className="hover:text-[#3478F6] transition-colors">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#3478F6] transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#3478F6] transition-colors">
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#3478F6] transition-colors">
                  Digital Strategy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation Routes (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#17243A]">
              Navigation
            </span>
            <ul className="space-y-2.5 text-sm font-heading font-medium text-[#637083]">
              <li>
                <Link href="/" className="hover:text-[#3478F6] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#3478F6] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#3478F6] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#3478F6] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Contact (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#17243A]">
              Studio Inquiries
            </span>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:hello@nexora.studio"
                className="text-sm font-heading font-medium text-[#17243A] hover:text-[#3478F6] transition-colors inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-[#3478F6]" />
                <span>hello@nexora.studio</span>
              </a>
              <span className="text-xs font-body text-[#637083]">
                Mon — Fri, 9:00 — 18:00
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-body text-[#637083]">
          <p>&copy; 2026 NEXORA. All rights reserved.</p>

          <Link
            href="#top"
            className="hover:text-[#3478F6] transition-colors font-heading font-semibold inline-flex items-center gap-1"
          >
            <span>Back to top</span>
            <span>↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
