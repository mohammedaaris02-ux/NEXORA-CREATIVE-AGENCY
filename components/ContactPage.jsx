'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Clock,
  Phone,
  MapPin,
  Lock,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/* Dedicated SVGs for Authentic Brand Recognition */
function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function TwitterXIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScrollToForm = () => {
      const el = document.getElementById('contact-form-container') || document.getElementById('contact-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (window.location.hash === '#contact-form' || window.location.hash === '#form') {
      const timer = setTimeout(handleScrollToForm, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }

    const onHashChange = () => {
      if (window.location.hash === '#contact-form' || window.location.hash === '#form') {
        handleScrollToForm();
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Project message is required.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmittedName(formData.name.trim());

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedName('');
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#17243A] selection:bg-[#3478F6]/20 selection:text-[#17243A]">
      <Navbar />

      <main className="relative">
        {/* =========================================================================
            SECTION A — Contact Introduction
            ========================================================================= */}
        <section className="relative pt-20 pb-14 sm:pt-28 sm:pb-16 bg-[#FFFDF8] bg-grid-light border-b border-[#17243A]/[0.06] overflow-hidden">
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
              {/* Category Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#17243A]/10 bg-[#FFF8E9] text-[#17243A] text-xs font-heading font-bold tracking-wider uppercase mb-6 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
                <span>START A CONVERSATION</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[#17243A] tracking-tight leading-[1.08]">
                Let&apos;s Build Something <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17243A] via-[#3478F6] to-[#FF8A3D]">
                  Great Together.
                </span>
              </h1>

              {/* Supporting Description */}
              <p className="mt-5 text-base sm:text-lg lg:text-xl font-body text-[#637083] leading-relaxed max-w-2xl mx-auto">
                Have an idea, a project, or a digital challenge? Reach out to NEXORA for website development, UI/UX design, brand identity, and scalable digital solutions. Let&apos;s explore the right roadmap together.
              </p>

              {/* Clean Horizontal Trust Metrics */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-heading font-semibold text-[#637083]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#3478F6]" />
                  <span>24hr Initial Response Guarantee</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#17243A]/20 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Mutual NDA Protected</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#17243A]/20 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8A3D]" />
                  <span>Direct Senior Partner Scoping</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================================================
            SECTION B & C & D — Main Contact Body
            ========================================================================= */}
        <section className="py-16 sm:py-24 bg-[#F3F5F8] border-b border-[#17243A]/[0.06] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">

            {/* ---------------------------------------------------------------------
                SECTION B — Horizontal Contact Information Layout
                4 Structured Cards across Desktop (2x2 Tablet, 1x4 Mobile)
                --------------------------------------------------------------------- */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {/* Block 1: Email Contact */}
              <motion.div
                variants={itemVariants}
                className="rounded-2xl p-6 bg-white border border-[#17243A]/[0.08] shadow-[0_10px_30px_rgba(23,36,58,0.03)] flex flex-col justify-between hover:border-[#3478F6]/30 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F1F6FF] border border-[#3478F6]/15 flex items-center justify-center text-[#3478F6] group-hover:scale-105 transition-transform duration-200">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#637083]">
                      PRIMARY
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#637083] block">
                    Email Inquiries
                  </span>
                  <a
                    href="mailto:hello@nexora.studio"
                    className="mt-1 text-sm lg:text-[13px] xl:text-base font-heading font-extrabold text-[#17243A] group-hover:text-[#3478F6] transition-colors break-all sm:break-normal inline-flex items-center gap-1"
                  >
                    <span>hello@nexora.studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#637083] group-hover:text-[#3478F6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
                <p className="text-xs font-body text-[#637083] mt-3 pt-3 border-t border-[#17243A]/[0.06]">
                  Direct channel for briefs, scopes & RFP documents.
                </p>
              </motion.div>

              {/* Block 2: Phone / Studio Line */}
              <motion.div
                variants={itemVariants}
                className="rounded-2xl p-6 bg-white border border-[#17243A]/[0.08] shadow-[0_10px_30px_rgba(23,36,58,0.03)] flex flex-col justify-between hover:border-[#FF8A3D]/30 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF8E9] border border-[#FF8A3D]/20 flex items-center justify-center text-[#FF8A3D] group-hover:scale-105 transition-transform duration-200">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#637083]">
                      DIRECT LINE
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#637083] block">
                    Studio Telephone
                  </span>
                  <a
                    href="tel:+15552348900"
                    className="mt-1 text-base font-heading font-extrabold text-[#17243A] group-hover:text-[#FF8A3D] transition-colors inline-flex items-center gap-1"
                  >
                    <span>+1 (555) 234-8900</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#637083] group-hover:text-[#FF8A3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
                <p className="text-xs font-body text-[#637083] mt-3 pt-3 border-t border-[#17243A]/[0.06]">
                  Mon — Fri, 9:00 AM — 6:00 PM EST studio hours.
                </p>
              </motion.div>

              {/* Block 3: Location / Studio Hub */}
              <motion.div
                variants={itemVariants}
                className="rounded-2xl p-6 bg-white border border-[#17243A]/[0.08] shadow-[0_10px_30px_rgba(23,36,58,0.03)] flex flex-col justify-between hover:border-[#17243A]/20 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F3F5F8] border border-[#17243A]/10 flex items-center justify-center text-[#17243A] group-hover:scale-105 transition-transform duration-200">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#637083]">
                      GLOBAL
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#637083] block">
                    Studio Hub
                  </span>
                  <span className="mt-1 text-base font-heading font-extrabold text-[#17243A] block">
                    New York / Remote
                  </span>
                </div>
                <p className="text-xs font-body text-[#637083] mt-3 pt-3 border-t border-[#17243A]/[0.06]">
                  Operating with global partners across NA, EU and APAC.
                </p>
              </motion.div>

              {/* Block 4: Studio Status & Availability */}
              <motion.div
                variants={itemVariants}
                className="rounded-2xl p-6 bg-white border border-[#17243A]/[0.08] shadow-[0_10px_30px_rgba(23,36,58,0.03)] flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF7EE] border border-emerald-500/20 flex items-center justify-center text-emerald-700 group-hover:scale-105 transition-transform duration-200">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF7EE] border border-emerald-500/20">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      <span className="text-[10px] font-heading font-bold text-emerald-800 uppercase tracking-wider">
                        ACTIVE
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#637083] block">
                    Availability
                  </span>
                  <span className="mt-1 text-base font-heading font-extrabold text-[#17243A] block">
                    Open for Projects
                  </span>
                </div>
                <p className="text-xs font-body text-[#637083] mt-3 pt-3 border-t border-[#17243A]/[0.06]">
                  Current Booking: Q3 / Q4 2026 sprint engagements.
                </p>
              </motion.div>
            </motion.div>

            {/* ---------------------------------------------------------------------
                SECTION C — Social Media & WhatsApp Contact Area
                Dedicated, visually polished horizontal bar
                --------------------------------------------------------------------- */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl p-6 sm:p-7 bg-white border border-[#17243A]/[0.08] shadow-[0_10px_35px_rgba(23,36,58,0.03)] flex flex-col md:flex-row items-center justify-between gap-6"
            >
              {/* Left Side: Section Label & Description */}
              <div className="flex items-center gap-4 text-center md:text-left">
                <div className="w-11 h-11 rounded-xl bg-[#FFF8E9] border border-[#FF8A3D]/20 flex items-center justify-center text-[#FF8A3D] shrink-0 hidden sm:flex">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#637083] block">
                    FAST CHANNELS // CONNECT
                  </span>
                  <h3 className="text-base sm:text-lg font-heading font-extrabold text-[#17243A]">
                    Social Media & Instant Messaging
                  </h3>
                  <p className="text-xs font-body text-[#637083] mt-0.5">
                    Connect directly on social platforms or initiate a quick conversation.
                  </p>
                </div>
              </div>

              {/* Right Side: WhatsApp Button + Social Icons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* Dedicated WhatsApp Option */}
                <a
                  href="https://wa.me/15552348900?text=Hello%20NEXORA%20team,%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#EAF7EE] hover:bg-[#D7F2DE] text-[#075E54] border border-[#25D366]/30 font-heading font-bold text-xs transition-all duration-200 active:scale-95 shadow-2xs group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#075E54]/70 group-hover:text-[#075E54] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* Divider Line */}
                <div className="h-6 w-px bg-[#17243A]/10 hidden sm:block" aria-hidden="true" />

                {/* Social Media Links */}
                <div className="flex items-center gap-2">
                  {[
                    {
                      name: 'LinkedIn',
                      href: 'https://linkedin.com',
                      icon: LinkedInIcon,
                      ariaLabel: 'NEXORA on LinkedIn',
                    },
                    {
                      name: 'GitHub',
                      href: 'https://github.com',
                      icon: GitHubIcon,
                      ariaLabel: 'NEXORA on GitHub',
                    },
                    {
                      name: 'Twitter / X',
                      href: 'https://twitter.com',
                      icon: TwitterXIcon,
                      ariaLabel: 'NEXORA on X (formerly Twitter)',
                    },
                    {
                      name: 'YouTube',
                      href: 'https://www.youtube.com/',
                      icon: YouTubeIcon,
                      ariaLabel: 'NEXORA on YouTube',
                    },
                  ].map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={idx}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                        className="w-10 h-10 rounded-xl bg-[#F9FAFB] hover:bg-[#F1F6FF] border border-[#17243A]/[0.08] hover:border-[#3478F6]/40 text-[#17243A] hover:text-[#3478F6] flex items-center justify-center transition-all duration-200 active:scale-95 shadow-2xs group"
                        title={item.name}
                      >
                        <IconComponent className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* ---------------------------------------------------------------------
                SECTION D — Horizontally Centered Contact Form
                Positioned BELOW the horizontal info & social sections
                Main Form Box: White #FFFFFF, Black #101010 Border, Yellow #FFC928 Offset Edge
                STRICT: NO HOVER EFFECT ON THE MAIN CARD
                --------------------------------------------------------------------- */}
            <motion.div
              id="contact-form"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl mx-auto w-full scroll-mt-28 sm:scroll-mt-32"
            >
              <div
                id="contact-form-container"
                className="rounded-3xl p-8 sm:p-12 bg-white border-[1.5px] border-[#101010] shadow-[9px_9px_0px_#FFC928] relative overflow-hidden scroll-mt-28 sm:scroll-mt-32"
              >
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    /* Success Confirmation State */
                    <motion.div
                      key="success-box"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35 }}
                      className="py-10 text-center flex flex-col items-center"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600 mb-6 shadow-xs">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>

                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 mb-2">
                        INQUIRY TRANSMITTED // CONFIRMED
                      </span>

                      <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#17243A] tracking-tight">
                        Thank you, {submittedName}!
                      </h2>

                      <p className="mt-3 text-base font-body text-[#637083] max-w-md leading-relaxed">
                        We&apos;ve received your project inquiry. A senior member of the NEXORA team will review your specifications and follow up within 24 business hours.
                      </p>

                      <div className="mt-8 p-4 rounded-2xl bg-[#FFFDF8] border border-[#17243A]/[0.10] max-w-md w-full text-xs font-body text-[#637083] text-left space-y-1.5">
                        <div className="flex items-center gap-2 font-heading font-bold text-[#17243A]">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Submission Confirmation</span>
                        </div>
                        <p>
                          A confirmation notice has been logged. Our design director and engineering lead will evaluate scope alignment and prepare next steps.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-heading font-semibold text-[#17243A] bg-[#F3F5F8] hover:bg-[#EAF3FF] border border-[#17243A]/[0.12] active:scale-95 transition-all cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4 text-[#3478F6]" />
                        <span>Send Another Message</span>
                      </button>
                    </motion.div>
                  ) : (
                    /* Interactive Validated Contact Form State */
                    <motion.form
                      key="contact-form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      {/* Form Header */}
                      <div className="border-b border-[#17243A]/[0.08] pb-6 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                          <span className="w-2 h-2 rounded-full bg-[#3478F6] shrink-0" />
                          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#637083]">
                            PROJECT BRIEF // INQUIRY FORM
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#17243A] tracking-tight">
                          Tell Us About Your Project
                        </h2>
                        <p className="text-sm font-body text-[#637083] mt-2 leading-relaxed">
                          Please provide your project context below. Our team reviews all submissions promptly with strict confidentiality.
                        </p>
                      </div>

                      {/* Field 1: Full Name - Clean Reference Rectangular Input */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-heading font-bold uppercase tracking-wider text-[#17243A] mb-2"
                        >
                          Full Name <span className="text-[#FF8A3D]">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex Morgan"
                          disabled={isSubmitting}
                          className={`w-full px-4 py-3.5 rounded-[4px] bg-white border border-b-[2px] text-sm font-body text-[#17243A] placeholder-[#8A94A6] transition-all duration-200 focus:outline-none focus:ring-0 shadow-none focus:shadow-none ${
                            errors.name
                              ? 'border-red-400 border-b-red-400 focus:border-b-[#101010] focus:border-t-red-400 focus:border-l-red-400 focus:border-r-red-400'
                              : 'border-[#D5D5D5] border-b-[#D5D5D5] focus:border-b-[#101010] focus:border-t-[#D5D5D5] focus:border-l-[#D5D5D5] focus:border-r-[#D5D5D5]'
                          }`}
                        />
                        {errors.name && (
                          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </div>
                        )}
                      </div>

                      {/* Field 2: Email Address - Clean Reference Rectangular Input */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-heading font-bold uppercase tracking-wider text-[#17243A] mb-2"
                        >
                          Email Address <span className="text-[#FF8A3D]">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          disabled={isSubmitting}
                          className={`w-full px-4 py-3.5 rounded-[4px] bg-white border border-b-[2px] text-sm font-body text-[#17243A] placeholder-[#8A94A6] transition-all duration-200 focus:outline-none focus:ring-0 shadow-none focus:shadow-none ${
                            errors.email
                              ? 'border-red-400 border-b-red-400 focus:border-b-[#101010] focus:border-t-red-400 focus:border-l-red-400 focus:border-r-red-400'
                              : 'border-[#D5D5D5] border-b-[#D5D5D5] focus:border-b-[#101010] focus:border-t-[#D5D5D5] focus:border-l-[#D5D5D5] focus:border-r-[#D5D5D5]'
                          }`}
                        />
                        {errors.email && (
                          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </div>
                        )}
                      </div>

                      {/* Field 3: Project Message - Clean Reference Rectangular Textarea */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label
                            htmlFor="message"
                            className="block text-xs font-heading font-bold uppercase tracking-wider text-[#17243A]"
                          >
                            Message <span className="text-[#FF8A3D]">*</span>
                          </label>
                          <span className="text-xs text-[#637083] font-mono">
                            Min. 10 chars
                          </span>
                        </div>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project objectives, scope, timeline, or requirements..."
                          disabled={isSubmitting}
                          className={`w-full px-4 py-3.5 rounded-[4px] bg-white border border-b-[2px] text-sm font-body text-[#17243A] placeholder-[#8A94A6] transition-all duration-200 focus:outline-none focus:ring-0 shadow-none focus:shadow-none resize-y ${
                            errors.message
                              ? 'border-red-400 border-b-red-400 focus:border-b-[#101010] focus:border-t-red-400 focus:border-l-red-400 focus:border-r-red-400'
                              : 'border-[#D5D5D5] border-b-[#D5D5D5] focus:border-b-[#101010] focus:border-t-[#D5D5D5] focus:border-l-[#D5D5D5] focus:border-r-[#D5D5D5]'
                          }`}
                        />
                        {errors.message && (
                          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </div>
                        )}
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-heading font-semibold text-white bg-[#101010] hover:bg-[#17243A] disabled:bg-[#101010]/60 shadow-md hover:shadow-lg active:scale-[0.99] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] cursor-pointer group"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              <span>Transmitting Message...</span>
                            </>
                          ) : (
                            <>
                              <span>Send Message</span>
                              <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </>
                          )}
                        </button>
                      </div>

                      {/* Privacy & Guarantee Notice */}
                      <div className="pt-2 flex items-center justify-center gap-2 text-xs font-body text-[#637083]">
                        <Lock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Strict confidentiality guaranteed. We never share your data.</span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </section>

        {/* =========================================================================
            SECTION E — Workflow & Engagement Process Strip
            ========================================================================= */}
        <section className="py-16 sm:py-20 bg-[#FFFDF8] border-b border-[#17243A]/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#3478F6] block mb-2">
                WHAT HAPPENS NEXT
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#17243A] tracking-tight">
                Our Transparent Onboarding Process
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  step: '01',
                  title: 'Scope Review',
                  desc: 'Within 24 hours, our technical lead and design principal review your brief to assess feasibility and alignment.',
                  badge: 'Day 1',
                  color: 'text-[#3478F6]',
                },
                {
                  step: '02',
                  title: 'Discovery Session',
                  desc: 'A 30-minute consultation to dive deeper into product requirements, tech stack preferences and key milestones.',
                  badge: 'Days 2–3',
                  color: 'text-[#FF8A3D]',
                },
                {
                  step: '03',
                  title: 'Tailored Proposal',
                  desc: 'We deliver a structured project roadmap, timeline, transparent budget scoping and sprint deliverables.',
                  badge: 'Days 4–5',
                  color: 'text-emerald-600',
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="rounded-3xl p-8 bg-white border border-[#17243A]/[0.08] shadow-[0_10px_30px_rgba(23,36,58,0.03)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-2xl font-black text-[#17243A]/20">
                        {item.step}
                      </span>
                      <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F3F5F8] ${item.color}`}>
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-extrabold text-[#17243A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm font-body text-[#637083] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
