'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIAL_SLOTS } from '@/lib/lubb-data';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIAL_SLOTS[index];

  return (
    <section
      aria-label="Client Endorsements"
      className="relative py-24 sm:py-32 bg-[#0D0E0E] text-[#E6E2DA] border-b border-[#E6E2DA]/[0.09]"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-[#E6E2DA]/[0.1]">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9A76E]">
              Trust Is Built Through Great Work
            </p>
            <p className="text-xs text-[#8A857A]">
              Reserved for verified, attributed client endorsements · No fabricated reviews
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-[#A6A196] tabular-nums mr-1">
              {current.slotNumber} / 0{TESTIMONIAL_SLOTS.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setIndex((prev) =>
                  prev === 0 ? TESTIMONIAL_SLOTS.length - 1 : prev - 1
                )
              }
              aria-label="Previous endorsement slot"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2DA]/[0.16] text-[#E6E2DA] hover:border-[#A6824A] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setIndex((prev) =>
                  prev === TESTIMONIAL_SLOTS.length - 1 ? 0 : prev + 1
                )
              }
              aria-label="Next endorsement slot"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2DA]/[0.16] text-[#E6E2DA] hover:border-[#A6824A] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Single Monograph Spotlight Quote */}
        <div className="py-14 sm:py-20">
          <Quote className="h-8 w-8 text-[#A6824A]/65 mb-7" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              <blockquote className="font-display text-2xl sm:text-4xl font-normal italic leading-[1.32] tracking-[-0.02em] text-[#E6E2DA] max-w-4xl">
                “{current.placeholderNote}”
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E6E2DA]/[0.09]">
                <div>
                  <p className="font-display text-lg text-[#E6E2DA]">
                    Verified Client Name
                  </p>
                  <p className="text-xs text-[#9A958A] mt-0.5">
                    Position · {current.sector} · Pending Client Approval
                  </p>
                </div>
                <span className="font-mono text-xs text-[#C9A76E]">
                  {current.region}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
