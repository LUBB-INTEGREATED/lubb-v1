'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MagneticButton } from './MagneticButton';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPosition = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#101111]/86 backdrop-blur-xl border-b border-[#E6E2DA]/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1380px] items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#E6E2DA] whitespace-nowrap shrink-0"
            aria-label="LUBB Integrated Home"
          >
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#A6824A] via-[#154230] to-[#5D1E21] ring-1 ring-[#A6824A]/50 shadow-[0_0_16px_rgba(166,130,74,0.45)]"
            />
            <span>LUBB</span>
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-[#E6E2DA]' : 'text-[#A6A196] hover:text-[#E6E2DA]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] w-full origin-left bg-gradient-to-r from-[#A6824A] to-[#E6E2DA] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <MagneticButton
                type="button"
                size="sm"
                variant="primary"
                onClick={onStartProject}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#E6E2DA]/[0.14] bg-[#E6E2DA]/[0.04] text-[#E6E2DA] transition-colors hover:bg-[#E6E2DA]/[0.08]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#101111]/97 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#E6E2DA]/[0.08]">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.25 }}
                  onClick={() => handleNavClick(item.href)}
                  className="flex items-center justify-between py-4 font-display text-2xl font-medium text-[#E6E2DA] hover:text-[#C9A76E] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#8C877D] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 pt-6 border-t border-[#E6E2DA]/[0.08]">
              <p className="text-sm text-[#A6A196]">
                Saudi Arabia · Netherlands · International Clients
              </p>
              <MagneticButton
                type="button"
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onStartProject();
                }}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
