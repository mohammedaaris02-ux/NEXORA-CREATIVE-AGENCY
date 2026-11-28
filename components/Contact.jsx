'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RotateCcw,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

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

    // Clear specific error on change if already flagged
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

    // Simulate frontend submission feedback (no backend required for assignment)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[400px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[300px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Information & Availability */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md text-violet-300 text-xs font-semibold tracking-wider uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span>GET IN TOUCH</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Have a project in mind? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-300">
                Let&apos;s make it happen.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              Have an idea or looking for a digital partner? Tell us about your project. We&apos;d love to hear from you.
            </p>

            {/* Information Cards */}
            <div className="mt-8 sm:mt-10 space-y-4 w-full">
              {/* Direct Email Card */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1">
                  Direct Inquiries
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-10 h-10 rounded-xl bg-violet-600/15 border border-violet-500/30 flex items-center justify-center text-violet-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <a
                      href="mailto:hello@nexora.studio"
                      className="text-base font-semibold text-white hover:text-violet-300 transition-colors"
                    >
                      hello@nexora.studio
                    </a>
                    <p className="text-xs text-neutral-400">Demo Agency Contact</p>
                  </div>
                </div>
              </div>

              {/* Core Services Pills */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                  Services Provided
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-medium text-neutral-200 bg-white/[0.04] border border-white/[0.08]">
                    UI/UX Design
                  </span>
                  <span className="px-3 py-1 rounded-lg text-xs font-medium text-neutral-200 bg-white/[0.04] border border-white/[0.08]">
                    Web Development
                  </span>
                  <span className="px-3 py-1 rounded-lg text-xs font-medium text-neutral-200 bg-white/[0.04] border border-white/[0.08]">
                    Branding
                  </span>
                </div>
              </div>

              {/* Status / Availability Indicator */}
              <div className="p-4 rounded-2xl bg-violet-500/5 border border-violet-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-neutral-200">
                    Availability: <strong className="text-white">Open for new projects</strong>
                  </span>
                </div>
                <span className="text-[11px] font-mono text-violet-400 uppercase">Q1 / Q2</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl p-6 sm:p-9 bg-gradient-to-b from-white/[0.06] via-[#0E0F17]/90 to-[#08090D] border border-white/[0.1] backdrop-blur-xl shadow-2xl shadow-black/80">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  /* Success State Confirmation */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="py-10 text-center flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/30 text-white mb-6">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      Thank You, {submittedName}!
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-md leading-relaxed">
                      Your message has been validated successfully. In this frontend demo, your submission was simulated with zero external dependencies.
                    </p>

                    <div className="mt-6 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-neutral-400 max-w-md text-left space-y-1">
                      <p className="text-violet-300 font-semibold">Demo Submission Details:</p>
                      <p>Status: 200 OK (Client-Side Simulated)</p>
                      <p>Validation: Passed (Name, Email, Message Length &ge; 10)</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] hover:border-violet-400/40 transition-all duration-200"
                    >
                      <RotateCcw className="w-4 h-4 text-violet-300" />
                      <span>Send Another Message</span>
                    </button>
                  </motion.div>
                ) : (
                  /* Interactive Contact Form */
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        Start a Conversation
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                        Fill out the details below and we&apos;ll get back to you shortly.
                      </p>
                    </div>

                    {/* Full Name Field */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2"
                      >
                        Full Name <span className="text-violet-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        placeholder="e.g. Alex Morgan"
                        className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-neutral-500 text-sm focus:outline-none transition-all duration-200 ${
                          errors.name
                            ? 'border-rose-500/80 focus:ring-2 focus:ring-rose-500/30'
                            : 'border-white/[0.1] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30'
                        }`}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address Field */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2"
                      >
                        Email Address <span className="text-violet-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="alex@company.com"
                        className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-neutral-500 text-sm focus:outline-none transition-all duration-200 ${
                          errors.email
                            ? 'border-rose-500/80 focus:ring-2 focus:ring-rose-500/30'
                            : 'border-white/[0.1] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider"
                        >
                          Message <span className="text-violet-400">*</span>
                        </label>
                        <span className="text-[11px] text-neutral-500">Min 10 characters</span>
                      </div>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        placeholder="Tell us about your project goals, timeline, or scope..."
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-white placeholder-neutral-500 text-sm focus:outline-none transition-all duration-200 resize-none ${
                          errors.message
                            ? 'border-rose-500/80 focus:ring-2 focus:ring-rose-500/30'
                            : 'border-white/[0.1] focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30'
                        }`}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:via-purple-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 text-violet-200 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4 text-violet-200" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[11px] text-neutral-500">
                      Frontend demonstration · Client-side validation active
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
