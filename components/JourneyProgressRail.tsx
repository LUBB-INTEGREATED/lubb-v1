'use client';

import React, { useEffect, useState } from 'react';

const JOURNEY_CHAPTERS = [
  { id: 'home', code: '01', label: 'Arrival' },
  { id: 'about', code: '02', label: 'Perspective' },
  { id: 'services', code: '03', label: 'Capabilities' },
  { id: 'work', code: '04', label: 'Execution' },
  { id: 'ai-automation', code: '05', label: 'Intelligence' },
  { id: 'process', code: '06', label: 'Method' },
  { id: 'contact', code: '07', label: 'Begin' },
];

export function JourneyProgressRail() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(pct);

      const marker = window.scrollY + window.innerHeight * 0.35;
      for (let i = JOURNEY_CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(JOURNEY_CHAPTERS[i].id);
        if (el && el.offsetTop <= marker) {
          setActiveId(JOURNEY_CHAPTERS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* 2px Antique Gold Journey Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#154230] via-[#A6824A] to-[#E6E2DA] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Desktop Chapter Journey Spine */}
      <nav
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
      >
        {JOURNEY_CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={isActive ? 'step' : undefined}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 text-[#A6824A] translate-x-0'
                    : 'opacity-0 translate-x-2 text-[#8C877C] group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {chapter.code} {chapter.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#A6824A]'
                    : 'w-2.5 bg-[#A6824A]/35 group-hover:w-5 group-hover:bg-[#A6824A]/80'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
