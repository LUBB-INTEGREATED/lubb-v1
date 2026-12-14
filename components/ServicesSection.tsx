'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Code2,
  Cpu,
  TrendingUp,
  Server,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICE_CATEGORIES, type ServiceCategory } from '@/lib/lubb-data';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'design-branding': Compass,
  'web-development': Code2,
  'ai-automation': Cpu,
  'marketing-seo': TrendingUp,
  'digital-infrastructure': Server,
  'creative-content': Layers,
};

interface ServicesSectionProps {
  onSelectService: (service: ServiceCategory) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICE_CATEGORIES[0].id);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeId) ?? SERVICE_CATEGORIES[0];
  const ActiveIcon = CATEGORY_ICONS[activeCategory.id] || Compass;

  return (
    <section
      id="services"
      className="relative py-28 sm:py-36 lg:py-44 bg-[#154230] text-[#E6E2DA] overflow-hidden"
    >
      {/* Subtle sculpted depth inside Emerald chapter */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[580px] w-[580px] rounded-full bg-[#101111]/45 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-8%] h-[460px] w-[460px] rounded-full bg-[#A6824A]/16 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-[#E6E2DA]/20">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#DEC79F]">
              <span className="font-mono">03</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]" />
              <span>Integrated Capabilities</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-[-0.03em] leading-[1.03] text-[#E6E2DA]">
              Everything Your Business Needs to{' '}
              <span className="italic text-[#E4CFA8]">Go Digital.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-[1.7] text-[#D7D3C9] max-w-sm">
            One integrated team. Every digital capability. Hover or select any discipline to
            inspect how it fits inside your ecosystem.
          </p>
        </div>

        {/* Split Editorial Index (Left) + Morphing Obsidian Stage (Right) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Interactive Typographic Index */}
          <div className="lg:col-span-7 divide-y divide-[#E6E2DA]/18 border-b border-[#E6E2DA]/18">
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <div key={category.id} className="group">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(category.id)}
                    onFocus={() => setActiveId(category.id)}
                    onClick={() => {
                      if (isActive) {
                        onSelectService(category);
                      } else {
                        setActiveId(category.id);
                      }
                    }}
                    className="w-full py-7 sm:py-8 text-left flex items-center justify-between gap-6 cursor-pointer transition-all duration-200"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? 'text-[#E4CFA8]' : 'text-[#E6E2DA]/55'
                        }`}
                      >
                        {category.number}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-2xl sm:text-3xl lg:text-[2.15rem] tracking-[-0.02em] transition-all duration-300 ${
                            isActive
                              ? 'italic text-[#E6E2DA] translate-x-2'
                              : 'text-[#E6E2DA]/75 group-hover:text-[#E6E2DA] group-hover:translate-x-1.5'
                          }`}
                        >
                          {category.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#D6D2C7]/75 max-w-md">
                          {category.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline font-mono text-[11px] text-[#E6E2DA]/60 tabular-nums">
                        {category.items.length} services
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                          isActive
                            ? 'border-[#A6824A] bg-[#101111] text-[#E4CFA8] rotate-0'
                            : 'border-[#E6E2DA]/25 text-[#E6E2DA]/70 -rotate-45 group-hover:border-[#E6E2DA]/60'
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {/* Mobile-only inline expansion */}
                  <div className="lg:hidden overflow-hidden">
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25 }}
                        className="pb-7 pl-9 space-y-4"
                      >
                        <p className="text-xs leading-[1.85] text-[#E6E2DA]/90">
                          {category.items.join(' · ')}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectService(category)}
                          className="inline-flex items-center gap-2 text-xs font-medium text-[#E4CFA8] border-b border-[#A6824A] pb-0.5 cursor-pointer"
                        >
                          <span>Open Full Capability Suite</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Charcoal Stage Panel (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-2xl border border-[#A6824A]/40 bg-[#101111] p-9 xl:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#A6824A]/14 blur-[70px]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 space-y-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C9A76E] tabular-nums">
                      Discipline {activeCategory.number} / 06
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A6824A]/35 bg-[#154230]/35 text-[#E4CFA8]">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-3xl font-normal italic text-[#E6E2DA] tracking-tight">
                      {activeCategory.title}
                    </h3>
                    <p className="text-sm leading-[1.75] text-[#B8B3A7]">
                      {activeCategory.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E6E2DA]/[0.1] space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A6824A]">
                      Ecosystem Role
                    </p>
                    <p className="text-sm leading-[1.65] text-[#DDD8CE]">
                      {activeCategory.ecosystemRole}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E6E2DA]/[0.1] space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A958A]">
                      Included Capabilities
                    </p>
                    <p className="text-[13px] leading-[1.95] text-[#E6E2DA]">
                      {activeCategory.items.map((item, idx) => (
                        <React.Fragment key={item}>
                          <span>{item}</span>
                          {idx < activeCategory.items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mx-2 text-[#A6824A]"
                            >
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectService(activeCategory)}
                      data-cursor="interactive"
                      data-cursor-label="Inspect"
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-[#E4CFA8] hover:text-[#E6E2DA] transition-colors cursor-pointer min-h-[42px]"
                    >
                      <span>Explore Full Discipline Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
