'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Code2,
  Cpu,
  TrendingUp,
  Server,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICE_CATEGORIES, type ServiceCategory } from '@/lib/lubb-data';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'design-branding': Compass,
  'web-development': Code2,
  'ai-automation': Cpu,
  'marketing-seo': TrendingUp,
  'digital-infrastructure': Server,
  'creative-content': Layers,
};

/* Official LUBB Service Card Surface System:
 * Charcoal & Dark Emerald Gradient for engineering/AI/infrastructure/growth;
 * Burgundy Gradient for Design & Branding and Creative & Content.
 */
const CARD_TREATMENTS: Record<
  string,
  { surfaceClass: string; hoverGlowClass: string; spanClass: string; labelTone: string }
> = {
  'design-branding': {
    surfaceClass: 'lubb-grad-burgundy',
    hoverGlowClass: 'from-[#5D1E21]/55 via-[#A6824A]/10 to-transparent',
    spanClass: 'lg:col-span-7',
    labelTone: 'Burgundy Edition',
  },
  'web-development': {
    surfaceClass: 'lubb-grad-dark-emerald',
    hoverGlowClass: 'from-[#154230]/55 via-[#326044]/20 to-transparent',
    spanClass: 'lg:col-span-5',
    labelTone: 'Emerald Architecture',
  },
  'ai-automation': {
    surfaceClass: 'lubb-grad-dark-emerald',
    hoverGlowClass: 'from-[#154230]/55 via-[#A6824A]/14 to-transparent',
    spanClass: 'lg:col-span-5',
    labelTone: 'Emerald Intelligence',
  },
  'marketing-seo': {
    surfaceClass: 'bg-[#141615]',
    hoverGlowClass: 'from-[#326044]/35 via-[#A6824A]/12 to-transparent',
    spanClass: 'lg:col-span-7',
    labelTone: 'Charcoal Precision',
  },
  'digital-infrastructure': {
    surfaceClass: 'bg-[#141615]',
    hoverGlowClass: 'from-[#154230]/45 via-[#A6824A]/10 to-transparent',
    spanClass: 'lg:col-span-6',
    labelTone: 'Charcoal Foundation',
  },
  'creative-content': {
    surfaceClass: 'lubb-grad-burgundy',
    hoverGlowClass: 'from-[#5D1E21]/50 via-[#A6824A]/12 to-transparent',
    spanClass: 'lg:col-span-6',
    labelTone: 'Burgundy Studio',
  },
};

interface ServicesSectionProps {
  onSelectService: (service: ServiceCategory) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.lubb-service-card', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.lubb-services-stage',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-28 sm:py-36 lg:py-44 bg-[#101111] text-[#E6E2DA] border-t border-[#E6E2DA]/[0.08] overflow-hidden"
    >
      {/* Subtle atmospheric emerald & gold lighting behind charcoal stage */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-[#154230]/28 blur-[160px]" />
        <div className="absolute bottom-0 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#5D1E21]/22 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-[#E6E2DA]/[0.1]">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#A6824A]">
              <span className="font-mono">03</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]/70" />
              <span>Integrated Capabilities</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-normal tracking-[-0.02em] leading-[1.02] text-[#E6E2DA]">
              Everything Your Business Needs to{' '}
              <span className="italic gradient-text-signature">Go Digital.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-[1.75] text-[#B3AEA2] max-w-sm">
            One integrated team. Every digital capability. Endless possibilities.
          </p>
        </div>

        {/* Distinctive Charcoal, Dark Emerald & Burgundy Asymmetric Architecture */}
        <div className="lubb-services-stage mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Compass;
            const style = CARD_TREATMENTS[category.id] ?? {
              surfaceClass: 'bg-[#141615]',
              hoverGlowClass: 'from-[#154230]/40 to-transparent',
              spanClass: 'lg:col-span-6',
              labelTone: 'Integrated Suite',
            };
            const isExpanded = expandedId === category.id;
            const visibleItems = isExpanded ? category.items : category.items.slice(0, 5);
            const remaining = category.items.length - 5;

            return (
              <article
                key={category.id}
                className={`lubb-service-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A6824A]/22 hover:border-[#A6824A]/60 p-7 sm:p-9 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 ${style.surfaceClass} ${style.spanClass}`}
              >
                {/* Hover gradient sheen */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.hoverGlowClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                {/* Fine metallic gold top hairline on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#A6824A]/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#C9A76E] tabular-nums">
                      {category.number}. {category.shortTitle}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#A6824A]/35 bg-[#101111]/65 text-[#A6824A] transition-all duration-300 group-hover:border-[#A6824A]/75 group-hover:text-[#E6E2DA]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-3xl sm:text-[2.1rem] font-normal tracking-[-0.015em] leading-[1.08] text-[#E6E2DA] group-hover:italic transition-all">
                      {category.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-[1.7] text-[#CFCAC0] max-w-xl">
                      {category.tagline}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E6E2DA]/[0.1]">
                    <p className="text-[13px] leading-[1.95] text-[#E6E2DA]/90">
                      {visibleItems.map((item, idx) => (
                        <React.Fragment key={item}>
                          <span>{item}</span>
                          {idx < visibleItems.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#A6824A]">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>

                    {remaining > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : category.id)
                        }
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#A6824A] hover:text-[#E6E2DA] transition-colors cursor-pointer min-h-[36px]"
                      >
                        <span>
                          {isExpanded
                            ? 'Show fewer capabilities'
                            : `View ${remaining} more capabilities`}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-5 border-t border-[#E6E2DA]/[0.08] flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-[#A6A196]">
                    {category.items.length} integrated capabilities
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(category)}
                    data-cursor="interactive"
                    data-cursor-label="Inspect"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E6E2DA] hover:text-[#A6824A] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <span>Discover Category</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
