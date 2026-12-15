'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { MagneticButton } from './MagneticButton';
import { LubbEcosystemIllustration } from './LubbEcosystemIllustration';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-copy-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#101111] pt-24 md:pt-28"
    >
      {/* Subtle Dimensional Charcoal Lighting — Emerald, Antique Gold & Burgundy Depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 right-[4%] h-[580px] w-[580px] rounded-full bg-[#154230]/34 blur-[160px]" />
        <div className="absolute bottom-[-8%] left-[-10%] h-[460px] w-[460px] rounded-full bg-[#5D1E21]/24 blur-[160px]" />
        <div className="absolute top-[34%] right-[26%] h-[280px] w-[280px] rounded-full bg-[#A6824A]/[0.09] blur-[130px]" />
      </div>

      {/* Editorial Asymmetrical Main Viewport */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] flex-1 flex items-center px-6 lg:px-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* LEFT SIDE — Editorial Copy & Primary Actions */}
          <div className="lg:col-span-5 space-y-7">
            {/* Eyebrow */}
            <div className="hero-copy-reveal flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#A6824A] shrink-0"
              />
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.14em] text-[#A6824A] uppercase">
                The Core of Your Business. The Potential of What’s Next.
              </p>
            </div>

            {/* Main Headline — Syne display with Cormorant Garamond editorial contrast */}
            <h1 className="hero-copy-reveal text-[#E6E2DA] leading-[0.98] tracking-[-0.03em]">
              <span className="block font-syne font-bold text-[clamp(2.5rem,4.6vw,4.25rem)]">
                YOUR BUSINESS.
              </span>
              <span className="block mt-1 font-syne font-bold text-[clamp(2.5rem,4.6vw,4.25rem)]">
                BUILT TO{' '}
                <span className="block font-display italic font-medium tracking-[-0.015em] text-[clamp(3.1rem,5.7vw,5.2rem)] leading-[0.96] gradient-text-signature pt-1">
                  Move Forward.
                </span>
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="hero-copy-reveal text-[15px] sm:text-base leading-[1.78] text-[#C8C3B8] max-w-lg">
              We bring strategy, creativity and technology together to help you build your
              business, connect what matters and create lasting growth.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-copy-reveal flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton
                type="button"
                size="lg"
                variant="primary"
                onClick={onStartProject}
              >
                <span>Let’s Build Together</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>

              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-transparent hover:bg-[#A6824A]/10 text-sm sm:text-[15px] font-medium text-[#E6E2DA] border border-[#A6824A]/55 hover:border-[#A6824A] transition-all duration-300 whitespace-nowrap shrink-0"
              >
                <span>Explore What We Do</span>
                <ArrowDown className="h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Clean Unboxed Metadata */}
            <div className="hero-copy-reveal pt-5 border-t border-[#E6E2DA]/[0.1] flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-[0.14em] text-[#9E998E] uppercase">
              <span>Strategy</span>
              <span aria-hidden="true" className="text-[#A6824A]">
                ·
              </span>
              <span>Creative</span>
              <span aria-hidden="true" className="text-[#A6824A]">
                ·
              </span>
              <span>Technology</span>
              <span aria-hidden="true" className="text-[#A6824A]">
                ·
              </span>
              <span>Growth</span>
            </div>
          </div>

          {/* RIGHT SIDE — THE LUBB BUSINESS ECOSYSTEM ILLUSTRATION */}
          <div className="lg:col-span-7">
            <LubbEcosystemIllustration />
          </div>
        </div>
      </div>

      {/* Quiet Editorial Horizon Line */}
      <div className="relative z-10 border-t border-[#E6E2DA]/[0.08] bg-[#101111]/80 backdrop-blur-sm">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-[#9E998E] tracking-wide">
            <span className="font-display italic text-sm text-[#A6824A] mr-2">لُبّ</span>
            Understand the core · Bring the right things together · Move business forward
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#A6A196] hover:text-[#E6E2DA] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore the ecosystem</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#A6824A]" />
          </a>
        </div>
      </div>
    </section>
  );
}
