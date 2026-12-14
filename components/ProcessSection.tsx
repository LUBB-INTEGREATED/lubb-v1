'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { PROCESS_STAGES } from '@/lib/lubb-data';

export function ProcessSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const focusStage = (idx: number) => {
    setActiveIndex(idx);
    const container = scrollContainerRef.current;
    if (!container) return;
    const child = container.children[idx] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const progressPct = ((activeIndex + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section
      id="process"
      className="relative py-28 sm:py-36 lg:py-44 bg-[#101111] text-[#E6E2DA] border-b border-[#E6E2DA]/[0.09]"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Header & Navigation Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#C9A76E]">
              <span className="font-mono">06</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]" />
              <span>The Six-Stage Delivery Journey</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-[-0.03em] leading-[1.03] text-[#E6E2DA]">
              From First Idea to{' '}
              <span className="italic gradient-text-lubb">What’s Next.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#A6A196] tabular-nums mr-2">
              Phase 0{activeIndex + 1} / 0{PROCESS_STAGES.length}
            </span>
            <button
              type="button"
              onClick={() =>
                focusStage(
                  activeIndex === 0 ? PROCESS_STAGES.length - 1 : activeIndex - 1
                )
              }
              aria-label="Previous stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E2DA]/[0.16] text-[#E6E2DA] hover:border-[#A6824A] hover:text-[#D5B886] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                focusStage(
                  activeIndex === PROCESS_STAGES.length - 1 ? 0 : activeIndex + 1
                )
              }
              aria-label="Next stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E2DA]/[0.16] text-[#E6E2DA] hover:border-[#A6824A] hover:text-[#D5B886] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Continuous Horizontal Progress Rail */}
        <div className="mb-10 space-y-4">
          <div className="h-px w-full bg-[#E6E2DA]/[0.12] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#154230] via-[#A6824A] to-[#E6E2DA] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {PROCESS_STAGES.map((stage, idx) => (
              <button
                key={stage.number}
                type="button"
                onClick={() => focusStage(idx)}
                className={`text-xs font-mono transition-colors cursor-pointer py-1 ${
                  idx === activeIndex
                    ? 'text-[#E4CFA8]'
                    : 'text-[#7F7A70] hover:text-[#E6E2DA]'
                }`}
              >
                {stage.number}. {stage.title}
              </button>
            ))}
          </div>
        </div>

        {/* Panoramic Horizontal Journey Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
        >
          {PROCESS_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={stage.number}
                onClick={() => setActiveIndex(idx)}
                className={`snap-start shrink-0 w-[85vw] sm:w-[440px] lg:w-[480px] flex flex-col justify-between p-8 sm:p-10 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-[#A6824A]/65 bg-gradient-to-b from-[#154230]/28 to-[#141615]'
                    : 'border-[#E6E2DA]/[0.09] bg-[#141615]/70 hover:border-[#E6E2DA]/[0.2]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-5xl sm:text-6xl font-normal italic text-[#A6824A]/80 tabular-nums leading-none">
                      {stage.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#9A958A]">
                      {stage.subtitle}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <h3 className="font-display text-3xl font-normal text-[#E6E2DA] tracking-tight">
                      {stage.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-[1.75] text-[#B3AEA2]">
                      {stage.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E6E2DA]/[0.1] space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#8C877C]">
                    Deliverables
                  </p>
                  <ul className="space-y-2">
                    {stage.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#DDD8CE]"
                      >
                        <Check className="h-3.5 w-3.5 text-[#C9A76E] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
