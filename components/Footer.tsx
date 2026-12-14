'use client';

import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICE_CATEGORIES, type ServiceCategory } from '@/lib/lubb-data';

type LegalDocKey = 'privacy' | 'terms' | 'cookies';

const LEGAL_DOCS: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'LUBB Integrated respects your privacy and handles project inquiries strictly for evaluating and responding to your request.',
      'Information submitted through the contact interface—such as your name, business email, organization, and project scope—is never sold or shared with third-party data brokers.',
      'Replace this summary with LUBB Integrated’s finalized legal privacy notice for Saudi Arabia (PDPL) and Netherlands/EU (GDPR) compliance before commercial production.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'All creative concepts, architecture blueprints, and sample editorial materials displayed on this website represent LUBB Integrated’s demonstration showcase.',
      'Commercial engagements, deliverables, service-level commitments, and intellectual property transfers are governed exclusively by signed client statements of work.',
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    paragraphs: [
      'This website prioritizes clean performance and avoids intrusive tracking scripts. Essential technical preferences may be stored locally in your browser to preserve smooth navigation.',
      'When production analytics are enabled, transparent consent controls aligned with EU/Netherlands and international regulations should be configured.',
    ],
  },
};

interface FooterProps {
  onSelectService: (service: ServiceCategory) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const [activeLegal, setActiveLegal] = useState<LegalDocKey | null>(null);
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B0C0C] text-[#A6A196]">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E6E2DA]/[0.09]">
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-[#E6E2DA]"
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#A6824A] via-[#154230] to-[#5D1E21] ring-1 ring-[#A6824A]/50"
              />
              <span>LUBB Integrated</span>
            </a>
            <p className="text-sm leading-[1.75] text-[#9E998E] max-w-sm">
              Full-service digital innovation and transformation agency uniting strategy,
              design, web engineering, digital infrastructure, marketing, and custom AI
              automation.
            </p>
            <p className="font-display text-sm font-medium text-[#E6E2DA]">
              We design. We develop. We automate. We accelerate.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display text-sm font-semibold text-[#E6E2DA]">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Our Work', href: '#work' },
                { label: 'Insights', href: '#insights' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#E6E2DA] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-semibold text-[#E6E2DA]">Services</h4>
            <ul className="space-y-3 text-sm">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(category)}
                    className="hover:text-[#E6E2DA] transition-colors text-left cursor-pointer py-0.5"
                  >
                    {category.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h4 className="font-display text-sm font-semibold text-[#E6E2DA]">Contact</h4>
              <div className="space-y-2 text-sm">
                <p className="text-[#E6E2DA]">hello@lubb-integrated.example</p>
                <p className="text-[#9E998E]">+966 / +31 — Contact Placeholder</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-[#CFCAC0]">
                {[
                  { label: 'LinkedIn', href: '#contact' },
                  { label: 'X / Twitter', href: '#contact' },
                  { label: 'Instagram', href: '#contact' },
                  { label: 'GitHub', href: '#contact' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="inline-flex items-center gap-1 hover:text-[#E6E2DA] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#C9A76E]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#E6E2DA]/[0.08]">
              <h4 className="font-display text-sm font-semibold text-[#E6E2DA]">Markets</h4>
              <p className="text-sm text-[#A6A196]">
                Saudi Arabia · Netherlands · International Clients
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#858075]">
          <p>© {year} LUBB Integrated. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveLegal('privacy')}
              className="hover:text-[#E6E2DA] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveLegal('terms')}
              className="hover:text-[#E6E2DA] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setActiveLegal('cookies')}
              className="hover:text-[#E6E2DA] transition-colors cursor-pointer"
            >
              Cookie Policy
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeLegal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLegal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="legal-modal-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#A6824A]/30 bg-[#141615] p-7 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E2DA]/[0.1]">
                <h3
                  id="legal-modal-title"
                  className="font-display text-xl font-semibold text-[#E6E2DA]"
                >
                  {LEGAL_DOCS[activeLegal].title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveLegal(null)}
                  aria-label="Close policy dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E2DA]/[0.14] bg-[#E6E2DA]/[0.05] text-[#E6E2DA] hover:bg-[#E6E2DA]/[0.1] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                {LEGAL_DOCS[activeLegal].paragraphs.map((text, idx) => (
                  <p key={idx} className="text-sm leading-[1.75] text-[#CFCAC0]">
                    {text}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
