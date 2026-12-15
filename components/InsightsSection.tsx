'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INSIGHT_ARTICLES, type InsightArticle } from '@/lib/lubb-data';

export function InsightsSection() {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  return (
    <section
      id="insights"
      className="relative py-28 sm:py-36 lg:py-44 bg-[#101111] text-[#E6E2DA] border-t border-[#E6E2DA]/[0.08]"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Editorial Journal Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E6E2DA]/[0.12]">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A6824A]">
              LUBB Journal · Sample Editorial
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-normal tracking-[-0.02em] leading-[1.02] text-[#E6E2DA]">
              Thoughts, Ideas &amp;{' '}
              <span className="italic gradient-text-signature">
                What’s Next.
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#A6A196] max-w-md">
            Sample perspectives on integrated digital architecture, practical AI systems,
            and enduring brand craft.
          </p>
        </div>

        {/* Unboxed Editorial 3-Column Monograph Journal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-14">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div
                  onClick={() => setActiveArticle(article)}
                  data-cursor="interactive"
                  data-cursor-label="Read"
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6E2DA]/[0.1] group-hover:border-[#A6824A]/55 bg-[#0C0D0D] cursor-pointer transition-colors duration-300"
                >
                  {article.image && (
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover sepia-[0.28] saturate-[0.86] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#101111]/55 via-[#154230]/16 to-[#A6824A]/18 mix-blend-color"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E998E]">
                  <span className="text-[#A6824A]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal tracking-[-0.015em] leading-[1.18] text-[#E6E2DA] group-hover:italic transition-all">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="text-left cursor-pointer"
                  >
                    {article.title}
                  </button>
                </h3>

                <p className="text-sm leading-[1.75] text-[#B3AEA2]">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6E2DA]/[0.1] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#8C877C]">
                  {article.statusLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E6E2DA] hover:text-[#A6824A] transition-colors cursor-pointer min-h-[40px]"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="insight-modal-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#A6824A]/35 bg-[#101111] text-[#E6E2DA] p-7 sm:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E6E2DA]/[0.12]">
                <div className="space-y-2">
                  <p className="text-xs text-[#A6824A]">
                    {activeArticle.category} · {activeArticle.date} ·{' '}
                    {activeArticle.readTime}
                  </p>
                  <h3
                    id="insight-modal-title"
                    className="font-display text-3xl sm:text-4xl font-normal italic tracking-tight text-[#E6E2DA] leading-[1.12]"
                  >
                    {activeArticle.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A6824A]/40 bg-transparent text-[#E6E2DA] hover:bg-[#A6824A]/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {activeArticle.image && (
                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E6E2DA]/[0.1]">
                  <Image
                    src={activeArticle.image}
                    alt={activeArticle.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    referrerPolicy="no-referrer"
                    className="object-cover sepia-[0.28] saturate-[0.86]"
                  />
                </div>
              )}

              <div className="mt-7 space-y-5">
                {activeArticle.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-[1.85] text-[#D8D3C8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
