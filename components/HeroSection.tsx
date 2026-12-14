'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroSculptureImg from '@/src/assets/images/hero_abstract_sculpture_1797275935943.jpg';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onStartProject: () => void;
}

const MANIFESTO_PILLARS = [
  'We design.',
  'We develop.',
  'We automate.',
  'We accelerate.',
];

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sculptureRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // GSAP theatrical title mask entrance + scrubbed scroll parallax
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 112,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
      });

      gsap.from('.hero-fade-in', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        delay: 0.35,
        stagger: 0.1,
        ease: 'power3.out',
      });

      if (sculptureRef.current) {
        gsap.to(sculptureRef.current, {
          y: 64,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Delicate ambient orbital silk threads on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let px = 0.5;
    let py = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      px = e.clientX / window.innerWidth;
      py = e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.68 + (px - 0.5) * 32;
      const cy = height * 0.46 + (py - 0.5) * 24;
      const r = Math.min(width, height) * 0.44;

      [0.58, 0.82, 1.08].forEach((s, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(idx * 0.55 + (prefersReduced ? 0 : t * 0.00035 * (idx % 2 === 0 ? 1 : -1)));
        ctx.beginPath();
        ctx.ellipse(0, 0, r * s, r * s * 0.36, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1
            ? 'rgba(166, 130, 74, 0.22)'
            : idx === 0
              ? 'rgba(21, 66, 48, 0.35)'
              : 'rgba(230, 226, 218, 0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      t += 1;
      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#101111] pt-24 md:pt-28"
    >
      {/* Full-Bleed Atmospheric Sculpture Stage */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={sculptureRef}
          className="absolute inset-y-0 right-0 w-full lg:w-[66%] will-change-transform"
        >
          <Image
            src={heroSculptureImg}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center opacity-55 lg:opacity-72 sepia-[0.42] hue-rotate-[-70deg] saturate-[0.88] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#101111] via-[#154230]/28 to-[#A6824A]/22 mix-blend-color" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101111] via-[#101111]/72 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101111] via-transparent to-[#101111]/65" />
        </div>

        {/* Sculpted ambient light pools */}
        <div className="absolute -top-32 right-[8%] h-[540px] w-[540px] rounded-full bg-[#154230]/35 blur-[150px]" />
        <div className="absolute bottom-[5%] left-[-8%] h-[480px] w-[480px] rounded-full bg-[#5D1E21]/30 blur-[150px]" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* Editorial Foreground Story Opening */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] flex-1 flex flex-col justify-center px-6 lg:px-10 py-14 lg:py-20">
        <div className="max-w-4xl space-y-8">
          <div className="hero-fade-in flex items-center gap-3 text-xs sm:text-sm tracking-wide text-[#C8C3B8]">
            <span className="font-mono text-[#A6824A]">01</span>
            <span aria-hidden="true" className="h-px w-10 bg-[#A6824A]/60" />
            <span>Your Digital Growth Partner</span>
            <span aria-hidden="true" className="text-[#E6E2DA]/25">
              ·
            </span>
            <span className="text-[#9E998E]">Saudi Arabia &amp; Netherlands</span>
          </div>

          <h1 className="font-display font-medium tracking-[-0.03em] text-[#E6E2DA] leading-[0.95] text-[clamp(3.25rem,7.8vw,6.75rem)]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">We Build</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-inner block italic gradient-text-lubb">
                What’s Next.
              </span>
            </span>
          </h1>

          <div className="hero-fade-in grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pt-2 items-end">
            <div className="md:col-span-7 space-y-3">
              <p className="text-lg sm:text-xl leading-[1.52] text-[#E6E2DA]/95 font-normal">
                Digital experiences, intelligent technology, and creative solutions that move
                your business forward.
              </p>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#B3AEA2] max-w-xl">
                From strategy and design to development, marketing, and AI automation —
                everything your business needs to thrive in a digital-first world.
              </p>
            </div>

            <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-4">
              <MagneticButton
                type="button"
                size="lg"
                variant="primary"
                onClick={onStartProject}
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>

              <a
                href="#work"
                className="group inline-flex items-center gap-2 py-3 px-2 text-sm font-medium text-[#E6E2DA] border-b border-[#A6824A]/55 hover:border-[#E6E2DA] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Work</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#C9A76E] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Manifesto Horizon */}
      <div className="relative z-10 border-t border-[#E6E2DA]/[0.1] bg-[#101111]/75 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-base sm:text-lg tracking-tight text-[#E6E2DA]">
            {MANIFESTO_PILLARS.map((phrase, index) => (
              <React.Fragment key={phrase}>
                <span className={index === 3 ? 'italic text-[#D5B886]' : ''}>
                  {phrase}
                </span>
                {index < MANIFESTO_PILLARS.length - 1 && (
                  <span aria-hidden="true" className="text-[#A6824A]/50">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#A6A196] hover:text-[#E6E2DA] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Begin the journey</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#A6824A]" />
          </a>
        </div>
      </div>
    </section>
  );
}
