'use client';

import React from 'react';
import { WHY_LUBB_ITEMS } from '@/lib/lubb-data';

export function WhyLubbSection() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44 bg-[#5D1E21] text-[#E6E2DA] overflow-hidden">
      {/* Subtle architectural burgundy depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-36 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#101111]/45 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-8%] h-[420px] w-[420px] rounded-full bg-[#A6824A]/18 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Manifesto Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#E4CFA8]">
              <span className="font-mono">Why LUBB</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#E4CFA8]/60" />
              <span>One Accountable Partner</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.03em] leading-[1.04] text-[#E6E2DA]">
              One Partner.{' '}
              <span className="italic text-[#E8D5B2]">
                A Complete Digital Ecosystem.
              </span>
            </h2>
            <p className="text-base leading-[1.75] text-[#E6E2DA]/82 max-w-md">
              Instead of coordinating separate branding studios, web freelancers, hosting
              vendors, and automation consultants, you partner with one cohesive team
              engineered around long-term clarity.
            </p>

            <div className="pt-7 border-t border-[#E6E2DA]/20 space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#E6E2DA]/90">
                <span>Operating Philosophy</span>
                <span className="font-mono text-xs text-[#E8D5B2]">Integrated</span>
              </div>
              <div className="flex items-center justify-between text-[#E6E2DA]/90">
                <span>Markets</span>
                <span className="font-mono text-xs text-[#E6E2DA]/75">
                  Saudi Arabia · Netherlands · Global
                </span>
              </div>
              <div className="flex items-center justify-between text-[#E6E2DA]/90">
                <span>Partnership Model</span>
                <span className="font-mono text-xs text-[#E6E2DA]/75">
                  Delivery &amp; Ongoing Evolution
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Numbered Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[#E6E2DA]/20">
            {WHY_LUBB_ITEMS.map((item) => (
              <div
                key={item.number}
                className="group py-8 border-b border-[#E6E2DA]/18 transition-colors duration-200 hover:border-[#E8D5B2]/60"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-[#E8D5B2] tabular-nums">
                    {item.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#E6E2DA]/25 group-hover:w-14 group-hover:bg-[#E8D5B2] transition-all duration-300"
                  />
                </div>
                <h3 className="font-display text-2xl font-normal text-[#E6E2DA] tracking-tight mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#E6E2DA]/78">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
