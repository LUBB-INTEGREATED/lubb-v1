'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DEMO_PROJECTS, type DemoProject } from '@/lib/lubb-data';
import { MagneticButton } from './MagneticButton';

type FilterOption = 'All' | DemoProject['discipline'];

const FILTERS: FilterOption[] = [
  'All',
  'Web & Platforms',
  'Brand & Commerce',
  'AI & Automation',
];

interface PortfolioSectionProps {
  onDiscussProject: (serviceContext: string) => void;
}

export function PortfolioSection({ onDiscussProject }: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<DemoProject | null>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.discipline === activeFilter);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.portfolio-parallax-img').forEach((imgWrap) => {
        gsap.fromTo(
          imgWrap,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: imgWrap.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-28 sm:py-36 lg:py-44 bg-[#101111] text-[#E6E2DA] border-t border-[#E6E2DA]/[0.08] overflow-hidden"
    >
      {/* Subtle architectural burgundy and gold ambient depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[18%] right-[-10%] h-[500px] w-[500px] rounded-full bg-[#5D1E21]/22 blur-[160px]" />
        <div className="absolute bottom-[12%] left-[-8%] h-[460px] w-[460px] rounded-full bg-[#154230]/24 blur-[160px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Minimal Editorial Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-[#E6E2DA]/[0.1]">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#A6824A]">
              <span className="font-mono">04</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]/70" />
              <span>Selected Execution · Demonstration Concepts</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-normal tracking-[-0.02em] leading-[1.02] text-[#E6E2DA]">
              Good Ideas Deserve{' '}
              <span className="italic gradient-text-signature">
                Great Execution.
              </span>
            </h2>
            <p className="text-sm text-[#A6A196] max-w-xl">
              Editorial demonstration blueprints illustrating LUBB Integrated’s design and
              engineering standards prior to client case study publication.
            </p>
          </div>

          {/* Minimal Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter demonstration projects"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#A6824A]/25 bg-[#151716] p-1 self-start lg:self-end"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-[#154230] text-[#E6E2DA] border border-[#A6824A]/40'
                      : 'text-[#A6A196] hover:text-[#E6E2DA]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Minimal Editorial Project Spreads */}
        <div className="divide-y divide-[#E6E2DA]/[0.09]">
          {visibleProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            const accentTone =
              idx % 2 === 0
                ? 'border-[#154230]/55 hover:border-[#A6824A]/55'
                : 'border-[#5D1E21]/55 hover:border-[#A6824A]/55';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="group py-16 sm:py-22 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Large Controlled-Color Project Frame */}
                <div
                  onClick={() => setSelectedProject(project)}
                  data-cursor="interactive"
                  data-cursor-label="Inspect"
                  className={`lg:col-span-7 relative overflow-hidden rounded-2xl border bg-[#0C0D0D] aspect-[16/10] cursor-pointer transition-colors duration-300 ${accentTone} ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {project.image ? (
                    <div className="portfolio-parallax-img relative -inset-y-6 h-[calc(100%+3rem)] w-full will-change-transform">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        referrerPolicy="no-referrer"
                        className="object-cover object-center sepia-[0.3] saturate-[0.86] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#101111]/65 via-[#154230]/18 to-[#A6824A]/20 mix-blend-color"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101111]/82 via-transparent to-transparent"
                      />
                    </div>
                  ) : (
                    <div className="relative h-full w-full flex flex-col justify-between p-8 sm:p-10 lubb-grad-dark-emerald">
                      <div className="flex items-center justify-between font-mono text-xs text-[#E6E2DA]/80">
                        <span>GLOBAL EDGE ARCHITECTURE</span>
                        <span className="text-[#A6824A]">KSA · NL · EU</span>
                      </div>
                      <div className="my-auto grid grid-cols-3 gap-4 py-6">
                        {[
                          { title: 'Edge DNS & SSL', sub: 'Zero-downtime routing' },
                          { title: 'Corporate Mail', sub: 'SPF · DKIM · DMARC' },
                          { title: 'Managed Core', sub: '24/7 observability' },
                        ].map((layer) => (
                          <div
                            key={layer.title}
                            className="rounded-xl border border-[#A6824A]/28 bg-[#101111]/75 p-4 backdrop-blur-sm"
                          >
                            <p className="font-display text-base font-medium text-[#E6E2DA]">
                              {layer.title}
                            </p>
                            <p className="mt-1 text-xs text-[#B3AEA2]">{layer.sub}</p>
                          </div>
                        ))}
                      </div>
                      <div className="h-px w-full bg-gradient-to-r from-[#A6824A]/70 via-[#E6E2DA]/25 to-transparent" />
                    </div>
                  )}

                  <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between text-xs text-[#E6E2DA]">
                    <span className="font-mono tabular-nums">
                      {project.number} · {project.statusLabel}
                    </span>
                    <span className="text-[#A6824A]">{project.discipline}</span>
                  </div>
                </div>

                {/* Minimal Editorial Story Column */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E998E]">
                    <span className="font-mono text-[#A6824A]">{project.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#E6E2DA]/80">{project.statusLabel}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-[2.5rem] font-normal tracking-[-0.02em] leading-[1.08] text-[#E6E2DA]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left hover:italic hover:text-[#E6E2DA] transition-all cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-[1.78] text-[#B3AEA2]">
                    {project.summary}
                  </p>

                  <div className="pt-5 border-t border-[#E6E2DA]/[0.1] space-y-2.5 text-xs">
                    <p className="text-[#CFCAC0]">
                      <span className="text-[#8C877C]">Capabilities: </span>
                      {project.services.join(' · ')}
                    </p>
                    <p className="font-mono text-[#A6A196]">
                      <span className="font-sans text-[#8C877C]">Stack: </span>
                      {project.technologies.join(' / ')}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group/btn inline-flex items-center gap-2.5 text-sm font-medium text-[#E6E2DA] border-b border-[#A6824A]/55 pb-1 hover:border-[#E6E2DA] hover:text-[#E6E2DA] transition-colors cursor-pointer min-h-[40px]"
                    >
                      <span>View Project Blueprint</span>
                      <ArrowUpRight className="h-4 w-4 text-[#A6824A] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Blueprint Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#A6824A]/35 bg-[#101111] text-[#E6E2DA] p-6 sm:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E6E2DA]/[0.12]">
                <div className="space-y-2">
                  <p className="text-xs text-[#A6824A]">
                    {selectedProject.number} · {selectedProject.industry} ·{' '}
                    {selectedProject.statusLabel}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-3xl sm:text-4xl font-normal italic text-[#E6E2DA] tracking-tight"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project blueprint"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A6824A]/40 bg-transparent text-[#E6E2DA] hover:bg-[#A6824A]/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selectedProject.image && (
                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E6E2DA]/[0.1]">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    referrerPolicy="no-referrer"
                    className="object-cover sepia-[0.28] saturate-[0.86]"
                  />
                </div>
              )}

              <div className="mt-8 space-y-6">
                <div>
                  <h4 className="font-display text-lg font-medium text-[#E6E2DA] mb-2">
                    Business Context
                  </h4>
                  <p className="text-sm leading-[1.75] text-[#B3AEA2]">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-lg font-medium text-[#E6E2DA] mb-2">
                    Integrated Ecosystem Approach
                  </h4>
                  <p className="text-sm leading-[1.75] text-[#B3AEA2]">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E6E2DA]/[0.1]">
                  <div>
                    <h4 className="font-display text-lg font-medium text-[#E6E2DA] mb-3">
                      Capabilities Demonstrated
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.services.map((svc) => (
                        <li
                          key={svc}
                          className="flex items-center gap-2.5 text-sm text-[#DDD8CE]"
                        >
                          <Check className="h-4 w-4 text-[#A6824A] shrink-0" />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-medium text-[#E6E2DA] mb-3">
                      Technology Stack
                    </h4>
                    <p className="font-mono text-sm leading-[1.9] text-[#C8C3B8]">
                      {selectedProject.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E6E2DA]/[0.1] flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#8C877C]">
                  Demonstration blueprint — ready to tailor to your business requirements.
                </p>
                <MagneticButton
                  type="button"
                  size="md"
                  variant="primary"
                  onClick={() => {
                    const context = selectedProject.discipline;
                    setSelectedProject(null);
                    onDiscussProject(context);
                  }}
                >
                  <span>Build a Similar Solution</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
