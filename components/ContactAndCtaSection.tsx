'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { SERVICE_CATEGORIES } from '@/lib/lubb-data';
import { MagneticButton } from './MagneticButton';

interface ContactAndCtaSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  market: string;
  message: string;
}

const SCOPE_CHOICES = [
  'Full Digital Ecosystem',
  ...SERVICE_CATEGORIES.map((c) => c.title),
];

const MARKET_CHOICES = ['Saudi Arabia', 'Netherlands', 'International'];

export function ContactAndCtaSection({
  selectedService,
  onServiceChange,
}: ContactAndCtaSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    market: 'Saudi Arabia',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message =
        'Please share a brief overview of your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const scrollToForm = () => {
    const el = document.getElementById('project-inquiry-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="contact"
      className="relative bg-[#101111] text-[#E6E2DA] overflow-hidden"
    >
      {/* Dramatic Full-Bleed Closing Curtain CTA */}
      <div className="relative py-28 sm:py-36 lg:py-44 border-b border-[#E6E2DA]/[0.1]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-[5%] h-[460px] w-[460px] rounded-full bg-[#154230]/55 blur-[150px]" />
          <div className="absolute -bottom-24 right-[4%] h-[460px] w-[480px] rounded-full bg-[#5D1E21]/55 blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[240px] w-[580px] rounded-full bg-[#A6824A]/18 blur-[130px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="max-w-4xl space-y-7">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#E4CFA8]">
              <span className="font-mono">07</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]" />
              <span>The Next Chapter Starts Here</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-[5.25rem] font-normal tracking-[-0.025em] leading-[0.98] text-[#E6E2DA]">
              Have Something Great{' '}
              <span className="italic gradient-text-signature">in Mind?</span>
            </h2>

            <p className="text-lg sm:text-2xl font-light text-[#DDD8CE] leading-[1.55] max-w-2xl">
              Let’s turn your next big idea into something real.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <MagneticButton
                type="button"
                size="lg"
                variant="primary"
                onClick={scrollToForm}
              >
                <span>Let’s Talk</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>

              <a
                href="#services"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-transparent hover:bg-[#A6824A]/10 text-sm sm:text-[15px] font-medium text-[#E6E2DA] border border-[#A6824A]/55 hover:border-[#A6824A] transition-all duration-300 whitespace-nowrap shrink-0"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Guided Editorial Project Builder */}
      <div
        id="project-inquiry-form"
        className="mx-auto max-w-[1380px] px-6 lg:px-10 py-24 sm:py-32 border-b border-[#E6E2DA]/[0.09]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Editorial Contact Notes */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C9A76E]">
                Start a Conversation
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#E6E2DA]">
                Shape your project brief.
              </h3>
              <p className="text-sm sm:text-base leading-[1.75] text-[#B3AEA2]">
                Select the capability you are exploring, choose your primary market, and
                tell us what you want to build or automate.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-[#E6E2DA]/[0.1] text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="h-4 w-4 text-[#C9A76E] mt-1 shrink-0" />
                <div>
                  <p className="text-[#E6E2DA] font-medium">
                    hello@lubb-integrated.example
                  </p>
                  <p className="text-xs text-[#8A857A] mt-0.5">
                    Placeholder inbox — ready for live LUBB email
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="h-4 w-4 text-[#C9A76E] mt-1 shrink-0" />
                <div>
                  <p className="text-[#E6E2DA] font-medium">
                    Saudi Arabia · Netherlands · International
                  </p>
                  <p className="text-xs text-[#8A857A] mt-0.5">
                    Serving regional and cross-border digital ecosystems
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Guided Inquiry Flow */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="py-16 border-t border-b border-[#A6824A]/35 space-y-5">
                <div className="inline-flex items-center gap-3 text-[#E4CFA8]">
                  <CheckCircle2 className="h-6 w-6" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Inquiry Confirmed
                  </span>
                </div>
                <h4 className="font-display text-3xl sm:text-4xl font-normal italic text-[#E6E2DA]">
                  Thank you, {form.name}. We have your brief.
                </h4>
                <p className="text-sm sm:text-base leading-[1.75] text-[#B3AEA2] max-w-xl">
                  Your request focused on{' '}
                  <span className="text-[#E4CFA8]">{selectedService}</span> ({form.market})
                  has been recorded. Our strategy and engineering leads will reply to{' '}
                  <span className="text-[#E6E2DA]">{form.email}</span>.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onServiceChange('Full Digital Ecosystem');
                      setForm({
                        name: '',
                        email: '',
                        company: '',
                        market: 'Saudi Arabia',
                        message: '',
                      });
                    }}
                    className="text-sm font-medium text-[#E4CFA8] border-b border-[#A6824A] pb-1 hover:text-[#E6E2DA] transition-colors cursor-pointer"
                  >
                    Start another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-10">
                {/* Step 01: Interactive Scope Selector */}
                <div className="space-y-4">
                  <p className="font-mono text-xs text-[#C9A76E]">
                    01. What are we building together?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SCOPE_CHOICES.map((scope) => {
                      const active = selectedService === scope;
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => onServiceChange(scope)}
                          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer min-h-[40px] ${
                            active
                              ? 'bg-[#154230] text-[#E6E2DA] border border-[#A6824A]/70'
                              : 'border border-[#E6E2DA]/[0.14] text-[#B3AEA2] hover:text-[#E6E2DA] hover:border-[#A6824A]/45'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 02: Primary Market Selector */}
                <div className="space-y-4">
                  <p className="font-mono text-xs text-[#C9A76E]">
                    02. Primary market
                  </p>
                  <div className="inline-flex flex-wrap gap-2">
                    {MARKET_CHOICES.map((market) => {
                      const active = form.market === market;
                      return (
                        <button
                          key={market}
                          type="button"
                          onClick={() => setForm({ ...form, market })}
                          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer min-h-[40px] ${
                            active
                              ? 'bg-[#5D1E21] text-[#E6E2DA] border border-[#A6824A]/65'
                              : 'border border-[#E6E2DA]/[0.14] text-[#B3AEA2] hover:text-[#E6E2DA] hover:border-[#A6824A]/45'
                          }`}
                        >
                          {market}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 03: Hairline Editorial Fields */}
                <div className="space-y-7 pt-2">
                  <p className="font-mono text-xs text-[#C9A76E]">
                    03. Your details &amp; vision
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs text-[#9E998E] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full min-h-[44px] bg-transparent border-b border-[#E6E2DA]/22 py-2.5 text-sm text-[#E6E2DA] placeholder:text-[#6E6960] focus:border-[#A6824A] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#E58A8E]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs text-[#9E998E] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[44px] bg-transparent border-b border-[#E6E2DA]/22 py-2.5 text-sm text-[#E6E2DA] placeholder:text-[#6E6960] focus:border-[#A6824A] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#E58A8E]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs text-[#9E998E] mb-1.5"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full min-h-[44px] bg-transparent border-b border-[#E6E2DA]/22 py-2.5 text-sm text-[#E6E2DA] placeholder:text-[#6E6960] focus:border-[#A6824A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs text-[#9E998E] mb-1.5"
                    >
                      Tell us about your project, goals, or timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe what you would like to design, develop, or automate..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full bg-transparent border-b border-[#E6E2DA]/22 py-2.5 text-sm text-[#E6E2DA] placeholder:text-[#6E6960] focus:border-[#A6824A] focus:outline-none transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#E58A8E]">{errors.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#8C877C]">
                    Direct response from our strategy &amp; engineering leads.
                  </p>
                  <MagneticButton type="submit" variant="primary" size="lg">
                    <span>Send Project Brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
