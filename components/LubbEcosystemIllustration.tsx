'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface EcosystemNodeMeta {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  caption: string;
  accent: 'burgundy' | 'emerald' | 'gold';
}

const CAPABILITIES: EcosystemNodeMeta[] = [
  {
    id: 'branding',
    number: '01',
    title: 'Branding & Design',
    shortLabel: 'BRANDING & DESIGN',
    caption: 'Visual identity, typography systems, and art direction shaped around your core.',
    accent: 'burgundy',
  },
  {
    id: 'websites',
    number: '02',
    title: 'Websites & Digital Experiences',
    shortLabel: 'WEBSITES & EXPERIENCES',
    caption: 'Editorial web flagships and responsive digital journeys built for clarity and conversion.',
    accent: 'emerald',
  },
  {
    id: 'software',
    number: '03',
    title: 'Software & Applications',
    shortLabel: 'SOFTWARE & APPS',
    caption: 'Custom dashboards, portals, and structured applications tailored to operations.',
    accent: 'emerald',
  },
  {
    id: 'ai',
    number: '04',
    title: 'AI & Automation',
    shortLabel: 'AI & AUTOMATION',
    caption: 'Intelligent assistants and purposeful automated workflows connecting your tools.',
    accent: 'gold',
  },
  {
    id: 'marketing',
    number: '05',
    title: 'Marketing & Growth',
    shortLabel: 'MARKETING & GROWTH',
    caption: 'Search architecture, analytics, and campaigns structured for compounding demand.',
    accent: 'burgundy',
  },
  {
    id: 'infrastructure',
    number: '06',
    title: 'Digital Infrastructure',
    shortLabel: 'DIGITAL INFRASTRUCTURE',
    caption: 'Cloud hosting, domains, business email, security, and resilient technical foundations.',
    accent: 'emerald',
  },
];

const PHASES = [
  { id: 1, label: '01 Core' },
  { id: 2, label: '02 Capabilities' },
  { id: 3, label: '03 Connection' },
  { id: 4, label: '04 Growth' },
];

export function LubbEcosystemIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activePhase, setActivePhase] = useState<number>(4);
  const [mobileSelectedId, setMobileSelectedId] = useState<string>('branding');

  const activeCapability = CAPABILITIES.find((c) => c.id === hoveredId) ?? null;
  const mobileActive =
    CAPABILITIES.find((c) => c.id === mobileSelectedId) ?? CAPABILITIES[0];

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      // Prepare initial entrance states smoothly inside GSAP context
      gsap.set('.eco-core-layer', { scale: 0.88, opacity: 0, transformOrigin: '390px 322px' });
      gsap.set('.eco-compass-ring', { strokeDasharray: 560, strokeDashoffset: 560, opacity: 0.7 });
      gsap.set('.eco-cap-group', { opacity: 0, y: 12 });
      gsap.set('.eco-conduit-lit', { strokeDasharray: 260, strokeDashoffset: 260, opacity: 0 });
      gsap.set('.eco-signal-pulse', { opacity: 0 });
      gsap.set('.eco-growth-halo', { scale: 0.85, opacity: 0, transformOrigin: '390px 322px' });
      gsap.set('.eco-mkt-curve', { strokeDasharray: 185, strokeDashoffset: 185 });

      // Initial deliberate 4-phase entrance sequence
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // PHASE 1 — THE CORE
      intro
        .call(() => setActivePhase(1))
        .to('.eco-core-layer', {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
        })
        .to(
          '.eco-compass-ring',
          {
            strokeDashoffset: 0,
            duration: 1.3,
            ease: 'power2.inOut',
          },
          '-=0.75'
        );

      // PHASE 2 — THE CAPABILITIES & DISTINCTIVE MICRO-ANIMATIONS
      intro
        .call(() => setActivePhase(2), undefined, '-=0.25')
        .to(
          '.eco-cap-group',
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.22,
          },
          '-=0.15'
        )
        // Branding swatch gently fans out
        .fromTo(
          '.eco-brand-swatch',
          { x: -12, y: 8, opacity: 0.4 },
          { x: 0, y: 0, opacity: 1, duration: 0.8 },
          '-=1.6'
        )
        // Website layout bars slide in
        .fromTo(
          '.eco-web-line',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.65, stagger: 0.08 },
          '-=1.35'
        )
        // Dashboard data activates
        .fromTo(
          '.eco-app-bar',
          { scaleX: 0.15, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.75, stagger: 0.1 },
          '-=1.15'
        )
        // AI assistant workflow illuminates
        .fromTo(
          '.eco-ai-step',
          { opacity: 0.35, x: -4 },
          { opacity: 1, x: 0, duration: 0.55, stagger: 0.16 },
          '-=0.95'
        )
        // Marketing growth curve draws upward
        .to(
          '.eco-mkt-curve',
          { strokeDashoffset: 0, duration: 1.05, ease: 'power2.out' },
          '-=0.8'
        )
        // Infrastructure tiers lock into alignment
        .fromTo(
          '.eco-infra-tier',
          { opacity: 0.35, y: 5 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.12 },
          '-=0.75'
        );

      // PHASE 3 — CONNECTION PATHWAYS
      intro
        .call(() => setActivePhase(3))
        .to('.eco-conduit-lit', {
          opacity: 0.85,
          strokeDashoffset: 0,
          duration: 1.25,
          stagger: 0.14,
          ease: 'power2.inOut',
        });

      // PHASE 4 — UNIFIED GROWTH & LAUNCH INTO SEAMLESS BREATHING LOOP
      intro
        .call(() => setActivePhase(4))
        .to('.eco-growth-halo', {
          scale: 1.06,
          opacity: 0.72,
          duration: 1.35,
          ease: 'sine.inOut',
        })
        .to(
          '.eco-unified-stage',
          {
            y: -6,
            duration: 1.4,
            ease: 'sine.inOut',
          },
          '<'
        );

      // SEAMLESS CONTINUOUS CYCLE (No abrupt reset or blank flash)
      const loop = gsap.timeline({
        repeat: -1,
        delay: intro.duration() + 0.4,
        defaults: { ease: 'sine.inOut' },
      });

      // Stage A: Gentle core & compass resonance
      loop
        .call(() => setActivePhase(1))
        .to('.eco-unified-stage', { y: 0, duration: 1.8 })
        .to('.eco-growth-halo', { scale: 0.96, opacity: 0.42, duration: 1.8 }, '<')
        .to('.eco-core-kernel', { scale: 1.04, duration: 1.3, yoyo: true, repeat: 1, transformOrigin: '390px 322px' }, '<');

      // Stage B: Quiet capability activity ripple
      loop
        .call(() => setActivePhase(2))
        .to('.eco-brand-swatch', { x: 4, y: -3, duration: 0.9, yoyo: true, repeat: 1 })
        .to('.eco-web-accent', { opacity: 1, duration: 0.8, yoyo: true, repeat: 1 }, '-=1.2')
        .to('.eco-app-bar', { scaleX: 0.82, duration: 0.85, stagger: 0.08, yoyo: true, repeat: 1, transformOrigin: 'left center' }, '-=1.1')
        .to('.eco-ai-check', { opacity: 1, scale: 1.12, duration: 0.7, stagger: 0.2, yoyo: true, repeat: 1, transformOrigin: 'center' }, '-=1.0')
        .to('.eco-mkt-apex', { scale: 1.35, duration: 0.8, yoyo: true, repeat: 1, transformOrigin: 'center' }, '-=0.9')
        .to('.eco-infra-pin', { opacity: 1, duration: 0.7, stagger: 0.14, yoyo: true, repeat: 1 }, '-=0.9');

      // Stage C: Fine architectural connection pulses flowing into the LUBB Core
      loop
        .call(() => setActivePhase(3))
        .fromTo(
          '.eco-signal-pulse',
          { strokeDashoffset: 180, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 0.95,
            duration: 2.1,
            stagger: 0.18,
            ease: 'power1.inOut',
          }
        )
        .to('.eco-signal-pulse', { opacity: 0, duration: 0.7 }, '-=0.45');

      // Stage D: Unified upward growth expansion
      loop
        .call(() => setActivePhase(4))
        .to('.eco-growth-halo', { scale: 1.1, opacity: 0.78, duration: 1.8 })
        .to('.eco-unified-stage', { y: -7, duration: 1.9 }, '<')
        .to({}, { duration: 1.2 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const dimIfOtherHovered = (id: string) =>
    hoveredId && hoveredId !== id ? 'opacity-45' : 'opacity-100';

  const conduitHighlight = (id: string) =>
    hoveredId === id ? 'opacity-100' : hoveredId ? 'opacity-20' : 'opacity-85';

  return (
    <div ref={containerRef} className="relative w-full select-none">
      {/* ===================================================================== */}
      {/* DESKTOP & TABLET ART-DIRECTED ARCHITECTURAL ILLUSTRATION (md+)        */}
      {/* ===================================================================== */}
      <div className="hidden md:block relative">
        <div className="relative w-full aspect-[780/630] max-w-[780px] mx-auto">
          <svg
            viewBox="0 0 780 630"
            role="img"
            aria-label="The LUBB Business Ecosystem illustration connecting six capabilities around one central business core"
            className="w-full h-full overflow-visible"
          >
            <defs>
              {/* Official LUBB Gradients */}
              <linearGradient id="ecoSigGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#154230" />
                <stop offset="40%" stopColor="#326044" />
                <stop offset="78%" stopColor="#A6824A" />
                <stop offset="100%" stopColor="#E6E2DA" />
              </linearGradient>

              <linearGradient id="ecoGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A6824A" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#E6E2DA" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#A6824A" stopOpacity="0.45" />
              </linearGradient>

              <linearGradient id="ecoEmeraldPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E543E" />
                <stop offset="55%" stopColor="#154230" />
                <stop offset="100%" stopColor="#0E241B" />
              </linearGradient>

              <linearGradient id="ecoBurgundyPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6E2428" />
                <stop offset="60%" stopColor="#5D1E21" />
                <stop offset="100%" stopColor="#2A1112" />
              </linearGradient>

              <radialGradient id="ecoCoreAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#154230" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#A6824A" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#101111" stopOpacity="0" />
              </radialGradient>

              <filter id="ecoSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle Architectural Construction Geometry Backdrop */}
            <g aria-hidden="true" opacity="0.55">
              <circle
                cx="390"
                cy="322"
                r="268"
                fill="none"
                stroke="#E6E2DA"
                strokeOpacity="0.06"
                strokeDasharray="3 7"
              />
              <circle
                cx="390"
                cy="322"
                r="176"
                fill="none"
                stroke="#A6824A"
                strokeOpacity="0.11"
              />
              <line
                x1="390"
                y1="28"
                x2="390"
                y2="608"
                stroke="#E6E2DA"
                strokeOpacity="0.05"
              />
              <line
                x1="28"
                y1="322"
                x2="752"
                y2="322"
                stroke="#E6E2DA"
                strokeOpacity="0.05"
              />
            </g>

            {/* Unified Breathing Stage */}
            <g className="eco-unified-stage">
              {/* Phase 4 Growth Atmospheric Aura */}
              <circle
                cx="390"
                cy="322"
                r="172"
                fill="url(#ecoCoreAura)"
                className="eco-growth-halo"
              />

              {/* ========================================================= */}
              {/* ARCHITECTURAL CONDUIT PATHWAYS TO THE CENTRAL CORE        */}
              {/* ========================================================= */}
              {[
                { id: 'branding', d: 'M 222 154 L 274 154 L 332 260' },
                { id: 'websites', d: 'M 526 164 L 492 164 L 448 260' },
                { id: 'software', d: 'M 234 322 L 304 322' },
                { id: 'ai', d: 'M 544 322 L 476 322' },
                { id: 'marketing', d: 'M 252 468 L 288 468 L 334 384' },
                { id: 'infrastructure', d: 'M 522 468 L 488 468 L 446 384' },
              ].map((conduit) => (
                <g
                  key={conduit.id}
                  className={`transition-opacity duration-300 ${conduitHighlight(conduit.id)}`}
                >
                  {/* Structural architectural channel */}
                  <path
                    d={conduit.d}
                    fill="none"
                    stroke="#E6E2DA"
                    strokeOpacity="0.14"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Illuminated Emerald-to-Gold integration conduit */}
                  <path
                    d={conduit.d}
                    fill="none"
                    stroke="url(#ecoSigGrad)"
                    strokeWidth={hoveredId === conduit.id ? '2.2' : '1.45'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="eco-conduit-lit"
                  />
                  {/* Travelling antique gold light pulse during Phase 3 */}
                  <path
                    d={conduit.d}
                    fill="none"
                    stroke="url(#ecoGoldLine)"
                    strokeWidth="2.4"
                    strokeDasharray="24 180"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="eco-signal-pulse"
                  />
                </g>
              ))}

              {/* ========================================================= */}
              {/* CENTRAL ARCHITECTURAL STRUCTURE — THE LUBB BUSINESS CORE  */}
              {/* ========================================================= */}
              <g className="eco-core-group">
                {/* Outer Precision Brass Compass Ring */}
                <circle
                  cx="390"
                  cy="322"
                  r="86"
                  fill="none"
                  stroke="#A6824A"
                  strokeOpacity="0.48"
                  strokeWidth="1.1"
                  className="eco-compass-ring"
                />
                {/* Fine architectural compass ticks at 6 port positions */}
                {[
                  [332, 260],
                  [448, 260],
                  [304, 322],
                  [476, 322],
                  [334, 384],
                  [446, 384],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="3.2"
                    fill="#101111"
                    stroke="#A6824A"
                    strokeWidth="1.4"
                    className="eco-core-layer"
                  />
                ))}

                {/* Outer Chamfered Architectural Octagon (Charcoal + Brass Edge) */}
                <polygon
                  points="356,254 424,254 458,288 458,356 424,390 356,390 322,356 322,288"
                  fill="#131615"
                  stroke="#A6824A"
                  strokeOpacity="0.55"
                  strokeWidth="1.15"
                  className="eco-core-layer"
                />

                {/* Middle Emerald Architectural Chamber */}
                <polygon
                  points="363,266 417,266 446,295 446,349 417,378 363,378 334,349 334,295"
                  fill="url(#ecoEmeraldPlate)"
                  stroke="#E6E2DA"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  className="eco-core-layer"
                />

                {/* Inner Sanctuary Kernel (لُبّ — The Essence) */}
                <g className="eco-core-layer eco-core-kernel">
                  <polygon
                    points="390,280 432,322 390,364 348,322"
                    fill="#101111"
                    stroke="#A6824A"
                    strokeWidth="1.35"
                    filter="url(#ecoSoftGlow)"
                  />
                  <polygon
                    points="390,288 424,322 390,356 356,322"
                    fill="none"
                    stroke="#E6E2DA"
                    strokeOpacity="0.16"
                    strokeWidth="0.75"
                  />
                  <text
                    x="390"
                    y="314"
                    textAnchor="middle"
                    fill="#A6824A"
                    fontSize="13"
                    fontFamily="var(--font-display), Georgia, serif"
                    fontStyle="italic"
                  >
                    لُبّ
                  </text>
                  <text
                    x="390"
                    y="330"
                    textAnchor="middle"
                    fill="#E6E2DA"
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="2.2"
                    fontFamily="var(--font-syne), sans-serif"
                  >
                    LUBB
                  </text>
                  <text
                    x="390"
                    y="343"
                    textAnchor="middle"
                    fill="#B3AEA2"
                    fontSize="7.5"
                    letterSpacing="1.6"
                    fontFamily="var(--font-mono), monospace"
                  >
                    CORE
                  </text>
                </g>
              </g>

              {/* ========================================================= */}
              {/* ELEMENT 01 — BRANDING & DESIGN (Top-Left, Burgundy Folio) */}
              {/* ========================================================= */}
              <g
                className={`eco-cap-group cursor-pointer transition-opacity duration-300 ${dimIfOtherHovered('branding')}`}
                onMouseEnter={() => setHoveredId('branding')}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Tilted Burgundy Brand Identity Folio */}
                <g transform="translate(34, 34) rotate(-4)">
                  <rect
                    x="0"
                    y="0"
                    width="138"
                    height="118"
                    rx="8"
                    fill="url(#ecoBurgundyPlate)"
                    stroke="#A6824A"
                    strokeOpacity="0.48"
                    strokeWidth="1.1"
                  />
                  {/* Golden-ratio proportion circles etched on folio */}
                  <circle
                    cx="46"
                    cy="50"
                    r="24"
                    fill="none"
                    stroke="#E6E2DA"
                    strokeOpacity="0.24"
                    strokeWidth="0.9"
                  />
                  <circle
                    cx="60"
                    cy="50"
                    r="14"
                    fill="none"
                    stroke="#A6824A"
                    strokeOpacity="0.65"
                    strokeWidth="0.9"
                  />
                  <line
                    x1="16"
                    y1="96"
                    x2="92"
                    y2="96"
                    stroke="#E6E2DA"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                </g>

                {/* Overlapping Soft Cream Typography & Palette Swatch Card */}
                <g className="eco-brand-swatch" transform="translate(106, 56)">
                  <rect
                    x="0"
                    y="0"
                    width="116"
                    height="110"
                    rx="7"
                    fill="#E6E2DA"
                    stroke="#A6824A"
                    strokeOpacity="0.7"
                    strokeWidth="1.1"
                  />
                  {/* Expressive editorial serif glyph */}
                  <text
                    x="16"
                    y="52"
                    fill="#101111"
                    fontSize="40"
                    fontFamily="var(--font-display), Georgia, serif"
                    fontStyle="italic"
                    fontWeight="600"
                  >
                    Aa
                  </text>
                  <line
                    x1="16"
                    y1="66"
                    x2="98"
                    y2="66"
                    stroke="#101111"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />
                  {/* Official tactile color swatch chips */}
                  <rect x="16" y="76" width="22" height="18" rx="3" fill="#154230" />
                  <rect x="44" y="76" width="22" height="18" rx="3" fill="#5D1E21" />
                  <rect x="72" y="76" width="26" height="18" rx="3" fill="#A6824A" />
                </g>

                <text
                  x="38"
                  y="188"
                  fill="#A6824A"
                  fontSize="9"
                  letterSpacing="1.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  01 · BRANDING &amp; DESIGN
                </text>
              </g>

              {/* ========================================================= */}
              {/* ELEMENT 02 — WEBSITES & DIGITAL EXPERIENCES (Top-Right)   */}
              {/* ========================================================= */}
              <g
                className={`eco-cap-group cursor-pointer transition-opacity duration-300 ${dimIfOtherHovered('websites')}`}
                onMouseEnter={() => setHoveredId('websites')}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Landscape Architectural Browser Window */}
                <g transform="translate(526, 40)">
                  <rect
                    x="0"
                    y="0"
                    width="202"
                    height="128"
                    rx="9"
                    fill="#141716"
                    stroke="#E6E2DA"
                    strokeOpacity="0.18"
                    strokeWidth="1.1"
                  />
                  {/* Minimal Browser Top Bar */}
                  <line
                    x1="0"
                    y1="24"
                    x2="202"
                    y2="24"
                    stroke="#E6E2DA"
                    strokeOpacity="0.1"
                  />
                  <circle cx="14" cy="12" r="2.5" fill="#A6824A" opacity="0.85" />
                  <circle cx="24" cy="12" r="2.5" fill="#E6E2DA" opacity="0.28" />
                  <circle cx="34" cy="12" r="2.5" fill="#E6E2DA" opacity="0.28" />
                  <rect
                    x="56"
                    y="8.5"
                    width="90"
                    height="7"
                    rx="3.5"
                    fill="#E6E2DA"
                    opacity="0.09"
                  />

                  {/* Editorial Layout Composition inside Browser */}
                  <rect
                    x="14"
                    y="38"
                    width="82"
                    height="10"
                    rx="2"
                    fill="#E6E2DA"
                    opacity="0.88"
                    className="eco-web-line"
                  />
                  <rect
                    x="14"
                    y="54"
                    width="64"
                    height="6"
                    rx="2"
                    fill="#A6824A"
                    opacity="0.75"
                    className="eco-web-line"
                  />
                  <rect
                    x="14"
                    y="67"
                    width="74"
                    height="4.5"
                    rx="2"
                    fill="#E6E2DA"
                    opacity="0.28"
                    className="eco-web-line"
                  />
                  <rect
                    x="14"
                    y="77"
                    width="58"
                    height="4.5"
                    rx="2"
                    fill="#E6E2DA"
                    opacity="0.2"
                    className="eco-web-line"
                  />
                  {/* Emerald Hero Visual Frame inside Browser */}
                  <rect
                    x="108"
                    y="36"
                    width="78"
                    height="56"
                    rx="5"
                    fill="url(#ecoEmeraldPlate)"
                    stroke="#A6824A"
                    strokeOpacity="0.35"
                    className="eco-web-accent"
                  />
                  <path
                    d="M 122 76 L 146 52 L 172 76"
                    fill="none"
                    stroke="#E6E2DA"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  {/* CTA button inside browser */}
                  <rect
                    x="14"
                    y="94"
                    width="44"
                    height="14"
                    rx="3"
                    fill="#154230"
                    stroke="#A6824A"
                    strokeOpacity="0.55"
                  />
                </g>

                {/* Overlapping Responsive Mobile Companion Viewport */}
                <g transform="translate(694, 90)">
                  <rect
                    x="0"
                    y="0"
                    width="56"
                    height="94"
                    rx="8"
                    fill="#101111"
                    stroke="#A6824A"
                    strokeOpacity="0.65"
                    strokeWidth="1.15"
                  />
                  <rect x="20" y="7" width="16" height="2.5" rx="1.2" fill="#E6E2DA" opacity="0.35" />
                  <rect x="9" y="18" width="38" height="28" rx="4" fill="#154230" />
                  <rect x="9" y="54" width="32" height="5" rx="1.5" fill="#E6E2DA" opacity="0.82" className="eco-web-line" />
                  <rect x="9" y="64" width="24" height="4" rx="1.5" fill="#A6824A" opacity="0.7" className="eco-web-line" />
                  <rect x="9" y="75" width="38" height="9" rx="2.5" fill="#5D1E21" />
                </g>

                <text
                  x="526"
                  y="204"
                  fill="#A6824A"
                  fontSize="9"
                  letterSpacing="1.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  02 · WEBSITES &amp; EXPERIENCES
                </text>
              </g>

              {/* ========================================================= */}
              {/* ELEMENT 03 — SOFTWARE & APPLICATIONS (Mid-Left Dashboard) */}
              {/* ========================================================= */}
              <g
                className={`eco-cap-group cursor-pointer transition-opacity duration-300 ${dimIfOtherHovered('software')}`}
                onMouseEnter={() => setHoveredId('software')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <g transform="translate(18, 254)">
                  <rect
                    x="0"
                    y="0"
                    width="216"
                    height="136"
                    rx="9"
                    fill="#131615"
                    stroke="#E6E2DA"
                    strokeOpacity="0.16"
                    strokeWidth="1.1"
                  />
                  {/* Left Navigation Rail */}
                  <rect
                    x="0"
                    y="0"
                    width="42"
                    height="136"
                    rx="9"
                    fill="#154230"
                    opacity="0.45"
                  />
                  <line x1="42" y1="0" x2="42" y2="136" stroke="#E6E2DA" strokeOpacity="0.1" />
                  <rect x="12" y="18" width="18" height="18" rx="4" fill="#A6824A" opacity="0.85" />
                  <rect x="13" y="48" width="16" height="4" rx="2" fill="#E6E2DA" opacity="0.55" />
                  <rect x="13" y="62" width="16" height="4" rx="2" fill="#E6E2DA" opacity="0.25" />
                  <rect x="13" y="76" width="16" height="4" rx="2" fill="#E6E2DA" opacity="0.25" />
                  <rect x="13" y="90" width="16" height="4" rx="2" fill="#E6E2DA" opacity="0.25" />

                  {/* Structured Modular Workspace & Active Data Rows */}
                  <text
                    x="56"
                    y="24"
                    fill="#E6E2DA"
                    fontSize="8"
                    letterSpacing="1.2"
                    fontFamily="var(--font-mono), monospace"
                    opacity="0.7"
                  >
                    WORKSPACE
                  </text>
                  <rect
                    x="156"
                    y="15"
                    width="46"
                    height="12"
                    rx="3"
                    fill="#154230"
                    stroke="#A6824A"
                    strokeOpacity="0.45"
                  />

                  {/* Three Data Tracks */}
                  <g transform="translate(56, 40)">
                    <rect x="0" y="0" width="146" height="22" rx="4" fill="#101111" stroke="#E6E2DA" strokeOpacity="0.08" />
                    <rect x="8" y="8" width="94" height="6" rx="3" fill="#326044" className="eco-app-bar" />
                    <circle cx="134" cy="11" r="3" fill="#A6824A" />
                  </g>
                  <g transform="translate(56, 70)">
                    <rect x="0" y="0" width="146" height="22" rx="4" fill="#154230" fillOpacity="0.28" stroke="#A6824A" strokeOpacity="0.42" />
                    <rect x="8" y="8" width="118" height="6" rx="3" fill="#A6824A" className="eco-app-bar" />
                    <circle cx="134" cy="11" r="3" fill="#E6E2DA" />
                  </g>
                  <g transform="translate(56, 100)">
                    <rect x="0" y="0" width="146" height="22" rx="4" fill="#101111" stroke="#E6E2DA" strokeOpacity="0.08" />
                    <rect x="8" y="8" width="76" height="6" rx="3" fill="#E6E2DA" fillOpacity="0.45" className="eco-app-bar" />
                    <circle cx="134" cy="11" r="3" fill="#5D1E21" />
                  </g>
                </g>

                <text
                  x="18"
                  y="409"
                  fill="#A6824A"
                  fontSize="9"
                  letterSpacing="1.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  03 · SOFTWARE &amp; APPS
                </text>
              </g>

              {/* ========================================================= */}
              {/* ELEMENT 04 — AI & AUTOMATION (Mid-Right Assistant Flow)   */}
              {/* ========================================================= */}
              <g
                className={`eco-cap-group cursor-pointer transition-opacity duration-300 ${dimIfOtherHovered('ai')}`}
                onMouseEnter={() => setHoveredId('ai')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <g transform="translate(544, 252)">
                  <rect
                    x="0"
                    y="0"
                    width="216"
                    height="140"
                    rx="10"
                    fill="#121B17"
                    stroke="#A6824A"
                    strokeOpacity="0.48"
                    strokeWidth="1.15"
                  />

                  {/* Assistant Inquiry Prompt Strip */}
                  <rect
                    x="14"
                    y="14"
                    width="188"
                    height="26"
                    rx="5"
                    fill="#101111"
                    stroke="#E6E2DA"
                    strokeOpacity="0.12"
                  />
                  <polygon points="26,22 31,27 26,32 21,27" fill="#A6824A" />
                  <rect x="40" y="24" width="114" height="5.5" rx="2.5" fill="#E6E2DA" opacity="0.82" className="eco-ai-step" />

                  {/* Vertical Processing Spine */}
                  <line
                    x1="26"
                    y1="40"
                    x2="26"
                    y2="112"
                    stroke="#A6824A"
                    strokeOpacity="0.4"
                    strokeDasharray="2 3"
                  />

                  {/* Automated Action Step 1 */}
                  <g className="eco-ai-step" transform="translate(38, 52)">
                    <rect
                      x="0"
                      y="0"
                      width="164"
                      height="32"
                      rx="6"
                      fill="#154230"
                      fillOpacity="0.65"
                      stroke="#E6E2DA"
                      strokeOpacity="0.16"
                    />
                    <text
                      x="12"
                      y="14"
                      fill="#E6E2DA"
                      fontSize="8.5"
                      fontFamily="var(--font-mono), monospace"
                    >
                      ANALYZE &amp; ROUTE
                    </text>
                    <rect x="12" y="20" width="90" height="4" rx="2" fill="#E6E2DA" opacity="0.35" />
                    <g className="eco-ai-check" transform="translate(144, 16)">
                      <circle cx="0" cy="0" r="7" fill="#101111" stroke="#A6824A" strokeWidth="1.2" />
                      <path d="M -3 0 L -0.8 2.4 L 3.4 -2.2" fill="none" stroke="#E6E2DA" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>

                  {/* Automated Action Step 2 */}
                  <g className="eco-ai-step" transform="translate(38, 94)">
                    <rect
                      x="0"
                      y="0"
                      width="164"
                      height="32"
                      rx="6"
                      fill="#101111"
                      stroke="#A6824A"
                      strokeOpacity="0.45"
                    />
                    <text
                      x="12"
                      y="14"
                      fill="#A6824A"
                      fontSize="8.5"
                      fontFamily="var(--font-mono), monospace"
                    >
                      EXECUTE WORKFLOW
                    </text>
                    <rect x="12" y="20" width="106" height="4" rx="2" fill="#A6824A" opacity="0.45" />
                    <g className="eco-ai-check" transform="translate(144, 16)">
                      <circle cx="0" cy="0" r="7" fill="#154230" stroke="#A6824A" strokeWidth="1.2" />
                      <path d="M -3 0 L -0.8 2.4 L 3.4 -2.2" fill="none" stroke="#E6E2DA" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                </g>

                <text
                  x="544"
                  y="410"
                  fill="#A6824A"
                  fontSize="9"
                  letterSpacing="1.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  04 · AI &amp; AUTOMATION
                </text>
              </g>

              {/* ========================================================= */}
              {/* ELEMENT 05 — MARKETING & GROWTH (Bottom-Left Trajectory)  */}
              {/* ========================================================= */}
              <g
                className={`eco-cap-group cursor-pointer transition-opacity duration-300 ${dimIfOtherHovered('marketing')}`}
                onMouseEnter={() => setHoveredId('marketing')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <g transform="translate(46, 444)">
                  <rect
                    x="0"
                    y="0"
                    width="206"
                    height="136"
                    rx="9"
                    fill="#141515"
                    stroke="#E6E2DA"
                    strokeOpacity="0.16"
                    strokeWidth="1.1"
                  />

                  {/* Fine Editorial Grid Baseline */}
                  <line x1="20" y1="112" x2="186" y2="112" stroke="#E6E2DA" strokeOpacity="0.16" />
                  <line x1="20" y1="80" x2="186" y2="80" stroke="#E6E2DA" strokeOpacity="0.06" />
                  <line x1="20" y1="48" x2="186" y2="48" stroke="#E6E2DA" strokeOpacity="0.06" />

                  {/* Stepped Campaign Columns (Emerald & Burgundy) */}
                  <rect x="28" y="88" width="18" height="24" rx="2" fill="#154230" opacity="0.8" />
                  <rect x="56" y="76" width="18" height="36" rx="2" fill="#5D1E21" opacity="0.88" />
                  <rect x="84" y="64" width="18" height="48" rx="2" fill="#154230" opacity="0.92" />
                  <rect x="112" y="50" width="18" height="62" rx="2" fill="#326044" />
                  <rect x="140" y="34" width="22" height="78" rx="2" fill="url(#ecoEmeraldPlate)" stroke="#A6824A" strokeOpacity="0.55" />

                  {/* Ascending Antique Gold Trajectory Curve */}
                  <path
                    d="M 28 92 C 62 84, 92 64, 124 44 C 142 33, 160 24, 178 18"
                    fill="none"
                    stroke="url(#ecoGoldLine)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="eco-mkt-curve"
                  />
                  {/* Apex Growth Beacon */}
                  <g className="eco-mkt-apex" transform="translate(178, 18)">
                    <circle cx="0" cy="0" r="8" fill="#A6824A" fillOpacity="0.22" />
                    <circle cx="0" cy="0" r="3.8" fill="#E6E2DA" stroke="#A6824A" strokeWidth="1.5" />
                  </g>

                  <text
                    x="20"
                    y="24"
                    fill="#B3AEA2"
                    fontSize="8"
                    letterSpacing="1"
                    fontFamily="var(--font-mono), monospace"
                  >
                    AUDIENCE &amp; DEMAND
                  </text>
                </g>

                <text
                  x="46"
                  y="598"
                  fill="#A6824A"
                  fontSize="9"
                  letterSpacing="1.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  05 · MARKETING &amp; GROWTH
                </text>
              </g>

              {/* ========================================================= */}
              {/* ELEMENT 06 — DIGITAL INFRASTRUCTURE (Bottom-Right Stack)  */}
              {/* ========================================================= */}
              <g
                className={`eco-cap-group cursor-pointer transition-opacity duration-300 ${dimIfOtherHovered('infrastructure')}`}
                onMouseEnter={() => setHoveredId('infrastructure')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <g transform="translate(522, 444)">
                  {/* Architectural Cloud & Shield Crest Above Tiers */}
                  <g transform="translate(66, 0)">
                    <path
                      d="M 16 42 L 74 42 C 84 42 90 35 90 27 C 90 19 84 13 76 13 C 73 5 64 0 54 0 C 42 0 32 7 29 17 C 27 16 24 16 22 16 C 11 16 4 23 4 31 C 4 38 9 42 16 42 Z"
                      fill="#154230"
                      fillOpacity="0.55"
                      stroke="#A6824A"
                      strokeOpacity="0.65"
                      strokeWidth="1.2"
                    />
                    {/* Precision Security Shield inside Cloud */}
                    <path
                      d="M 48 11 L 59 15.5 L 59 23.5 C 59 30 54 34 48 36.5 C 42 34 37 30 37 23.5 L 37 15.5 Z"
                      fill="#101111"
                      stroke="#E6E2DA"
                      strokeOpacity="0.8"
                      strokeWidth="1.1"
                    />
                    <path
                      d="M 44.5 23.5 L 47 26 L 52 20.5"
                      fill="none"
                      stroke="#A6824A"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Vertical Trunk Connecting Cloud Crest to Stacked System Tiers */}
                  <line x1="114" y1="42" x2="114" y2="58" stroke="#A6824A" strokeOpacity="0.65" strokeWidth="1.2" />

                  {/* Three Interlocked Modular System Tiers */}
                  {[0, 1, 2].map((tierIdx) => (
                    <g
                      key={tierIdx}
                      className="eco-infra-tier"
                      transform={`translate(10, ${58 + tierIdx * 28})`}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="208"
                        height="22"
                        rx="5"
                        fill={tierIdx === 0 ? '#154230' : '#141716'}
                        fillOpacity={tierIdx === 0 ? '0.62' : '1'}
                        stroke={tierIdx === 0 ? '#A6824A' : '#E6E2DA'}
                        strokeOpacity={tierIdx === 0 ? '0.6' : '0.16'}
                        strokeWidth="1"
                      />
                      <circle
                        cx="14"
                        cy="11"
                        r="2.6"
                        fill="#A6824A"
                        opacity="0.7"
                        className="eco-infra-pin"
                      />
                      <circle
                        cx="24"
                        cy="11"
                        r="2.6"
                        fill="#E6E2DA"
                        opacity="0.35"
                      />
                      <rect
                        x="38"
                        y="9"
                        width={tierIdx === 1 ? '94' : '116'}
                        height="4"
                        rx="2"
                        fill="#E6E2DA"
                        opacity={tierIdx === 0 ? '0.75' : '0.32'}
                      />
                      <text
                        x="196"
                        y="14"
                        textAnchor="end"
                        fill="#A6824A"
                        fontSize="7.5"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {tierIdx === 0 ? 'CLOUD' : tierIdx === 1 ? 'DOMAINS' : 'SECURITY'}
                      </text>
                    </g>
                  ))}
                </g>

                <text
                  x="532"
                  y="601"
                  fill="#A6824A"
                  fontSize="9"
                  letterSpacing="1.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  06 · DIGITAL INFRASTRUCTURE
                </text>
              </g>
            </g>
          </svg>
        </div>

        {/* Quiet Editorial Phase & Hover Caption Strip */}
        <div className="mt-3 pt-4 border-t border-[#E6E2DA]/[0.09] flex items-center justify-between gap-4 min-h-[44px]">
          <p className="text-xs text-[#C8C3B8] truncate">
            {activeCapability ? (
              <>
                <span className="font-mono text-[#A6824A] mr-2">
                  {activeCapability.number}
                </span>
                <span className="font-medium text-[#E6E2DA] mr-2">
                  {activeCapability.title}
                </span>
                <span className="text-[#9E998E]">— {activeCapability.caption}</span>
              </>
            ) : (
              <span className="text-[#9E998E]">
                Different capabilities · One connected business ecosystem · Hover any module to inspect
              </span>
            )}
          </p>

          <div
            aria-label="Animation narrative phase"
            className="flex items-center gap-3 font-mono text-[10px] tracking-wider whitespace-nowrap shrink-0"
          >
            {PHASES.map((phase) => (
              <span
                key={phase.id}
                className={`transition-colors duration-300 ${
                  activePhase === phase.id ? 'text-[#A6824A]' : 'text-[#6E6960]'
                }`}
              >
                {phase.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* MOBILE RECOMPOSED ARCHITECTURAL ECOSYSTEM (< md)                      */}
      {/* Purpose-built vertical core-to-capabilities composition               */}
      {/* ===================================================================== */}
      <div className="md:hidden space-y-5">
        {/* Mobile Central LUBB Core Emblem */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex items-center justify-center w-full rounded-2xl border border-[#A6824A]/35 lubb-grad-dark-emerald py-6 px-5">
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rotate-45 rounded-lg border border-[#A6824A]/70 bg-[#101111]"
                />
                <div className="relative z-10 text-center leading-tight">
                  <span className="block font-display italic text-xs text-[#A6824A]">
                    لُبّ
                  </span>
                  <span className="block font-syne text-[11px] font-bold tracking-widest text-[#E6E2DA]">
                    LUBB
                  </span>
                </div>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#A6824A] uppercase">
                  Central Business Core
                </p>
                <p className="font-display text-xl text-[#E6E2DA] leading-snug">
                  One Connected Ecosystem
                </p>
              </div>
            </div>
          </div>

          {/* Connecting Vertical Stem */}
          <div
            aria-hidden="true"
            className="h-6 w-px bg-gradient-to-b from-[#A6824A] to-[#154230]"
          />
        </div>

        {/* Touch-Friendly 2-Column Staggered Distinct Modules */}
        <div className="grid grid-cols-2 gap-3">
          {CAPABILITIES.map((cap) => {
            const selected = cap.id === mobileSelectedId;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setMobileSelectedId(cap.id)}
                className={`text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer min-h-[92px] flex flex-col justify-between ${
                  selected
                    ? cap.accent === 'burgundy'
                      ? 'lubb-grad-burgundy border-[#A6824A]/75'
                      : 'lubb-grad-dark-emerald border-[#A6824A]/75'
                    : 'bg-[#141615] border-[#E6E2DA]/[0.1] hover:border-[#A6824A]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#A6824A] tabular-nums">
                    {cap.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-4 rounded-full ${
                      cap.accent === 'burgundy'
                        ? 'bg-[#5D1E21]'
                        : cap.accent === 'gold'
                          ? 'bg-[#A6824A]'
                          : 'bg-[#154230]'
                    }`}
                  />
                </div>
                <span className="font-syne text-xs font-semibold text-[#E6E2DA] leading-snug mt-3">
                  {cap.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Active Capability Explanation */}
        <div className="rounded-xl border border-[#A6824A]/25 bg-[#141615] p-4 space-y-1">
          <p className="font-mono text-[10px] text-[#A6824A]">
            {mobileActive.number} · {mobileActive.shortLabel}
          </p>
          <p className="text-xs leading-[1.65] text-[#CFCAC0]">
            {mobileActive.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
