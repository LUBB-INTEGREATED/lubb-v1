'use client';

import React from 'react';
import { WHY_LUBB_ITEMS } from '@/lib/lubb-data';

export function WhyLubbSection() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44 bg-[#101111] text-[#E6E2DA] border-t border-[#E6E2DA]/[0.08] overflow-hidden">
      {/* Official LUBB Burgundy Gradient dissolving cleanly into Charcoal Black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-grad-burgundy opacity-80"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#A6824A]/12 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Manifesto Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#A6824A]">
              <span className="font-mono">Why LUBB</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]/70" />
              <span>One Accountable Partner</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-normal tracking-[-0.02em] leading-[1.03] text-[#E6E2DA]">
              One Partner.{' '}
              <span className="italic gradient-text-gold">
                A Complete Digital Ecosystem.
              </span>
            </h2>
            <p className="text-base leading-[1.78] text-[#DDD8CE]/85 max-w-md">
              Instead of coordinating separate branding studios, web freelancers, hosting
              vendors, and automation consultants, you partner with one cohesive team
              engineered around long-term clarity.
            </p>

            <div className="pt-7 border-t border-[#E6E2DA]/18 space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#E6E2DA]/90">
                <span>Operating Philosophy</span>
                <span className="font-mono text-xs text-[#A6824A]">Integrated</span>
              </div>
              <div className="flex items-center justify-between text-[#E6E2DA]/90">
                <span>Markets</span>
                <span className="font-mono text-xs text-[#CFCAC0]">
                  Saudi Arabia · Netherlands · Global
                </span>
              </div>
              <div className="flex items-center justify-between text-[#E6E2DA]/90">
                <span>Partnership Model</span>
                <span className="font-mono text-xs text-[#CFCAC0]">
                  Delivery &amp; Ongoing Evolution
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Numbered Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[#E6E2DA]/18">
            {WHY_LUBB_ITEMS.map((item) => (
              <div
                key={item.number}
                className="group py-8 border-b border-[#E6E2DA]/15 transition-colors duration-200 hover:border-[#A6824A]/65"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-[#A6824A] tabular-nums">
                    {item.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#E6E2DA]/20 group-hover:w-14 group-hover:bg-[#A6824A] transition-all duration-300"
                  />
                </div>
                <h3 className="font-display text-2xl sm:text-[1.7rem] font-normal text-[#E6E2DA] tracking-tight mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#D2CDC2]">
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
