'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const MANIFESTO_WORDS =
  'Businesses don’t need disconnected digital services. They need a partner who understands how strategy, creativity, technology, and intelligence move together as one living ecosystem.'.split(
    ' '
  );

const ACCENT_WORDS = new Set([
  'strategy,',
  'creativity,',
  'technology,',
  'intelligence',
  'living',
  'ecosystem.',
]);

const CONTINUUM_STEPS = [
  {
    index: '01',
    verb: 'Clarify',
    title: 'Brand & Positioning',
    detail: 'Every touchpoint speaks one unmistakable visual and verbal language.',
  },
  {
    index: '02',
    verb: 'Engineer',
    title: 'Web & Infrastructure',
    detail: 'Custom platforms, CMS, domains, email, and security engineered for longevity.',
  },
  {
    index: '03',
    verb: 'Automate',
    title: 'Applied Intelligence',
    detail: 'AI agents and workflows wired cleanly into your CRM and operations.',
  },
  {
    index: '04',
    verb: 'Compound',
    title: 'Search & Creative Growth',
    detail: 'Technical SEO and ongoing campaigns built directly into the foundation.',
  },
];

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsWrapRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.scrub-word');
      if (words.length > 0 && wordsWrapRef.current) {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: wordsWrapRef.current,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from('.continuum-item', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.continuum-track',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 sm:py-36 lg:py-48 bg-[#101111]"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Chapter Marker */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-[#E6E2DA]/[0.1]">
          <div className="flex items-center gap-3 text-xs tracking-wide text-[#C9A76E]">
            <span className="font-mono">02</span>
            <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]/60" />
            <span>More Than an Agency · Your Digital Growth Partner</span>
          </div>
          <p className="text-xs text-[#8C877C]">
            Scroll to illuminate the philosophy
          </p>
        </div>

        {/* Scroll-Scrubbed Typographic Awakening */}
        <div className="py-16 sm:py-24 lg:py-28 max-w-5xl">
          <p
            ref={wordsWrapRef}
            className="font-display text-3xl sm:text-5xl lg:text-[3.85rem] font-normal leading-[1.18] tracking-[-0.025em] text-[#E6E2DA]"
          >
            {MANIFESTO_WORDS.map((word, idx) => {
              const isAccent = ACCENT_WORDS.has(word);
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`scrub-word inline-block mr-[0.26em] transition-colors ${
                    isAccent ? 'italic text-[#D5B886]' : ''
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>

        {/* Unbroken Continuum Strip (No Boxes — Pure Editorial Hairlines) */}
        <div className="continuum-track grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#E6E2DA]/[0.12]">
          {CONTINUUM_STEPS.map((step) => (
            <div
              key={step.index}
              className="continuum-item group py-9 md:pr-8 lg:pr-10 border-b lg:border-b-0 lg:border-r border-[#E6E2DA]/[0.09] last:border-r-0 last:border-b-0"
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-mono text-xs text-[#A6824A] tabular-nums">
                  {step.index}
                </span>
                <span className="font-display italic text-sm text-[#9A958A] group-hover:text-[#D5B886] transition-colors">
                  {step.verb}
                </span>
              </div>
              <h3 className="font-display text-2xl font-medium text-[#E6E2DA] tracking-tight mb-3">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.75] text-[#A8A398]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
