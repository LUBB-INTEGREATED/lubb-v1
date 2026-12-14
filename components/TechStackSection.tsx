'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TECH_CATEGORIES } from '@/lib/lubb-data';

export function TechStackSection() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="technology"
      className="relative py-28 sm:py-36 bg-[#101111] text-[#E6E2DA] border-b border-[#E6E2DA]/[0.09]"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9A76E]">
              Technology Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.05] text-[#E6E2DA]">
              Built With the{' '}
              <span className="italic gradient-text-lubb">Right Technology.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-[1.75] text-[#B3AEA2]">
              An engineering-first stack chosen for speed, security, and maintainability—
              calibrated to your operational roadmap rather than short-lived trends.
            </p>
          </div>
        </div>

        {/* Clean Filter Strip */}
        <div
          role="tablist"
          aria-label="Filter technology domains"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-6 border-b border-[#E6E2DA]/[0.12]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
              selectedId === 'all'
                ? 'text-[#E4CFA8] border-b border-[#A6824A]'
                : 'text-[#8C877C] hover:text-[#E6E2DA]'
            }`}
          >
            All ({TECH_CATEGORIES.length})
          </button>
          {TECH_CATEGORIES.map((category) => {
            const active = selectedId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(category.id)}
                className={`py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[#E4CFA8] border-b border-[#A6824A]'
                    : 'text-[#8C877C] hover:text-[#E6E2DA]'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Developer-Editorial Architectural Ledger (Zero Boxed Cards) */}
        <div className="divide-y divide-[#E6E2DA]/[0.09] border-b border-[#E6E2DA]/[0.09]">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22 }}
              className="group py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline hover:bg-[#E6E2DA]/[0.02] transition-colors px-2 -mx-2 rounded-lg"
            >
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#A6824A] tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-normal text-[#E6E2DA] tracking-tight">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#8E897E]">{category.description}</p>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {category.tools.map((tool) => (
                  <div key={tool.name} className="space-y-0.5">
                    <p className="text-sm font-medium text-[#E6E2DA]">{tool.name}</p>
                    <p className="font-mono text-[11px] text-[#8A857A]">{tool.role}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
