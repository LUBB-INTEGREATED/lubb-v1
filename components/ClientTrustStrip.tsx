'use client';

import React from 'react';
import { CLIENT_PLACEHOLDER_SLOTS } from '@/lib/lubb-data';

export function ClientTrustStrip() {
  const repeatedSlots = [...CLIENT_PLACEHOLDER_SLOTS, ...CLIENT_PLACEHOLDER_SLOTS];

  return (
    <section
      aria-label="Client & Partner Showcase"
      className="relative border-b border-[#E6E2DA]/[0.08] bg-[#0D0E0E] py-7 overflow-hidden"
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 sm:w-44 bg-gradient-to-r from-[#0D0E0E] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 sm:w-44 bg-gradient-to-l from-[#0D0E0E] to-transparent"
        />

        <div className="animate-marquee items-center gap-10">
          {repeatedSlots.map((slot, index) => (
            <div
              key={`${slot.id}-${index}`}
              className="flex items-center gap-4 text-[#A6A196] hover:text-[#E6E2DA] transition-colors"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[#A6824A]/70 shrink-0"
              />
              <span className="font-display text-base tracking-tight whitespace-nowrap">
                {slot.label}
              </span>
              <span className="font-mono text-[11px] text-[#7D786E] whitespace-nowrap">
                / {slot.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-6 lg:px-10 mt-4 flex items-center justify-between text-[11px] text-[#7A756B]">
        <span>Trusted architecture for ambitious organizations</span>
        <span>Reserved for verified client marks</span>
      </div>
    </section>
  );
}
