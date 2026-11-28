'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFFDF8]/90 backdrop-blur-md border-b border-[#17243A]/[0.08] shadow-[0_4px_30px_rgba(23,36,58,0.05)]'
          : 'bg-[#FFFDF8]/70 backdrop-blur-xs border-b border-[#17243A]/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] rounded-xl p-1"
            aria-label="NEXORA Home"
          >
            <div className="w-9 h-9 rounded-xl bg-[#101827] border border-[#17243A]/10 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-all duration-200">
              <span className="font-heading font-black text-sm tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-[#3478F6] via-[#63B3FF] to-[#FF8A3D]">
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

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-1.5 bg-[#F3F5F8]/90 border border-[#17243A]/[0.08] px-3 py-1.5 rounded-full backdrop-blur-sm"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isContact = link.href === '/contact';
              const isActive = pathname === link.href;

              const handleNavClick = (e) => {
                if (isContact && pathname === '/contact') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  if (window.location.hash) {
                    window.history.pushState(null, '', '/contact');
                  }
                }
              };

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`relative px-4 py-1.5 text-sm font-heading font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] ${
                    isActive
                      ? 'text-[#101827] font-semibold bg-white shadow-xs'
                      : 'text-[#637083] hover:text-[#17243A] hover:bg-white/50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              onClick={(e) => {
                if (pathname === '/contact') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  if (window.location.hash) {
                    window.history.pushState(null, '', '/contact');
                  }
                }
              }}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-heading font-semibold text-white bg-[#101827] hover:bg-[#17243A] shadow-sm hover:shadow-md active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
            >
              <span>Let&apos;s Talk</span>
              <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl border border-[#17243A]/[0.08] text-[#17243A] hover:bg-[#F3F5F8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-b border-[#17243A]/[0.08] bg-[#FFFDF8]/98 backdrop-blur-xl px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isContact = link.href === '/contact';
                const isActive = pathname === link.href;

                const handleMobileClick = (e) => {
                  closeMenu();
                  if (isContact && pathname === '/contact') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    if (window.location.hash) {
                      window.history.pushState(null, '', '/contact');
                    }
                  }
                };

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleMobileClick}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-heading font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F1F6FF] text-[#3478F6]'
                        : 'text-[#17243A] hover:bg-[#F3F5F8]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className={`w-4 h-4 ${isActive ? 'text-[#3478F6]' : 'text-[#637083]'}`} />
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#17243A]/[0.06]">
                <Link
                  href="/contact"
                  onClick={(e) => {
                    closeMenu();
                    if (pathname === '/contact') {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      if (window.location.hash) {
                        window.history.pushState(null, '', '/contact');
                      }
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-base font-heading font-semibold text-white bg-[#101827] hover:bg-[#17243A] shadow-md transition-colors"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
