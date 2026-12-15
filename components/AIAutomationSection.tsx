'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { AI_WORKFLOW_SCENARIOS, AI_CAPABILITY_LIST } from '@/lib/lubb-data';
import { MagneticButton } from './MagneticButton';

interface AIAutomationSectionProps {
  onExploreAI: () => void;
}

const STEP_DESCRIPTIONS: Record<string, string[]> = {
  'lead-qualification': [
    'Captures structured inquiry details from your website, chat widget, or messaging channels.',
    'Evaluates project scope, timeline, and service fit against your commercial criteria.',
    'Logs enriched prospect profile and context directly into your CRM without manual entry.',
    'Triggers an immediate tailored response and routes qualified leads to discovery scheduling.',
  ],
  'customer-support': [
    'Receives incoming customer questions across web chat, email, or client portals.',
    'Retrieves verified answers strictly from your approved policy and product documentation.',
    'Drafts or delivers an accurate, on-brand resolution in seconds.',
    'Escalates nuanced or high-value requests to human staff with a concise context summary.',
  ],
  'process-automation': [
    'Listens for key business triggers such as a signed proposal, invoice, or new order.',
    'Coordinates multi-step rules across your internal tools with full error handling.',
    'Provisions client workspaces, task lists, and folder structures automatically.',
    'Updates billing systems and notifies account leads in real time.',
  ],
  'custom-agents': [
    'Connects securely to approved internal APIs and structured operational records.',
    'Indexes private documentation within strict role-based access boundaries.',
    'Synthesizes cross-department activity into clear natural-language answers.',
    'Delivers decision-ready briefs directly to leadership without manual spreadsheet work.',
  ],
};

export function AIAutomationSection({ onExploreAI }: AIAutomationSectionProps) {
  const [activeId, setActiveId] = useState(AI_WORKFLOW_SCENARIOS[0].id);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const scenario =
    AI_WORKFLOW_SCENARIOS.find((item) => item.id === activeId) ??
    AI_WORKFLOW_SCENARIOS[0];

  const descriptions = STEP_DESCRIPTIONS[scenario.id] ?? [];
  const activeNode = scenario.nodes[activeStepIdx] ?? scenario.nodes[0];

  useEffect(() => {
    if (!isSimulating) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => {
        if (prev >= scenario.nodes.length - 1) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);

    return () => window.clearInterval(timer);
  }, [isSimulating, scenario.nodes.length]);

  const handleSelectScenario = (id: string) => {
    setActiveId(id);
    setActiveStepIdx(0);
    setIsSimulating(false);
  };

  const handleRunSimulation = () => {
    setActiveStepIdx(0);
    setIsSimulating(true);
  };

  const getNodeById = (id: string) =>
    scenario.nodes.find((node) => node.id === id);

  return (
    <section
      id="ai-automation"
      className="relative overflow-hidden py-28 sm:py-36 lg:py-44 bg-[#101111] text-[#E6E2DA] border-t border-[#E6E2DA]/[0.08]"
    >
      {/* Official Dark Emerald Atmospheric Gradient on Charcoal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lubb-grad-dark-emerald opacity-65"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[15%] left-[-10%] h-[520px] w-[520px] rounded-full bg-[#154230]/45 blur-[160px]" />
        <div className="absolute bottom-[-12%] right-[-4%] h-[420px] w-[420px] rounded-full bg-[#A6824A]/14 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 lg:pb-16 border-b border-[#E6E2DA]/[0.1]">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 text-xs tracking-wide text-[#A6824A]">
              <span className="font-mono">05</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#A6824A]/70" />
              <span>AI &amp; Business Process Automation</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-normal tracking-[-0.02em] leading-[1.02] text-[#E6E2DA]">
              The Future of Business Is{' '}
              <span className="italic gradient-text-signature">Intelligent.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.75] text-[#C8C3B8]">
              Go beyond traditional digital solutions. We build intelligent systems that
              automate repetitive work, connect your tools, and help your business operate
              more efficiently.
            </p>
          </div>
        </div>

        {/* Interactive Scenario Bar + Simulation Trigger */}
        <div className="py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E6E2DA]/[0.09]">
          <div
            role="tablist"
            aria-label="Interactive AI workflow scenarios"
            className="flex flex-wrap items-center gap-2"
          >
            {AI_WORKFLOW_SCENARIOS.map((item) => {
              const selected = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectScenario(item.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer min-h-[40px] ${
                    selected
                      ? 'bg-[#154230] text-[#E6E2DA] border border-[#A6824A]/65'
                      : 'text-[#B3AEA2] border border-[#E6E2DA]/[0.12] hover:text-[#E6E2DA] hover:border-[#A6824A]/45'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleRunSimulation}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-transparent hover:bg-[#A6824A]/10 border border-[#A6824A]/55 hover:border-[#A6824A] text-xs font-medium text-[#E6E2DA] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto min-h-[40px]"
          >
            {isSimulating ? (
              <>
                <RotateCcw className="h-3.5 w-3.5 text-[#A6824A] animate-spin" />
                <span>Simulating Flow...</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#A6824A]" />
                <span>Run Workflow Simulation</span>
              </>
            )}
          </button>
        </div>

        {/* Live Architectural Canvas & Step Narration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 py-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-[#A6824A]/28 bg-[#101111]/90 p-5 sm:p-8 overflow-x-auto backdrop-blur-sm">
              <svg
                viewBox="0 0 700 220"
                role="img"
                aria-label={`Interactive workflow architecture for ${scenario.title}`}
                className="w-full min-w-[540px] h-auto"
              >
                <defs>
                  <linearGradient id="lubbEdgeOfficial" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#154230" stopOpacity="0.95" />
                    <stop offset="38%" stopColor="#326044" stopOpacity="0.95" />
                    <stop offset="78%" stopColor="#A6824A" stopOpacity="1" />
                    <stop offset="100%" stopColor="#E6E2DA" stopOpacity="0.95" />
                  </linearGradient>
                  <filter id="lubbGoldHalo" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <pattern
                  id="lubbDotMatrix"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1" cy="1" r="0.75" fill="rgba(230,226,218,0.1)" />
                </pattern>
                <rect width="700" height="220" fill="url(#lubbDotMatrix)" rx="12" />

                {scenario.edges.map((edge, idx) => {
                  const fromNode = getNodeById(edge.from);
                  const toNode = getNodeById(edge.to);
                  if (!fromNode || !toNode) return null;
                  const fromIdx = scenario.nodes.findIndex((n) => n.id === edge.from);
                  const isEdgeActive = activeStepIdx >= fromIdx;
                  const midX = (fromNode.x + toNode.x) / 2;
                  const d = `M ${fromNode.x} ${fromNode.y} C ${midX} ${fromNode.y}, ${midX} ${toNode.y}, ${toNode.x} ${toNode.y}`;

                  return (
                    <g key={`${edge.from}-${edge.to}-${idx}`}>
                      <path
                        d={d}
                        fill="none"
                        stroke="rgba(230,226,218,0.12)"
                        strokeWidth="1.5"
                      />
                      <path
                        d={d}
                        fill="none"
                        stroke="url(#lubbEdgeOfficial)"
                        strokeWidth={isEdgeActive ? '2.4' : '1.4'}
                        opacity={isEdgeActive ? 1 : 0.4}
                        className="animate-data-flow"
                      />
                    </g>
                  );
                })}

                {scenario.nodes.map((node, idx) => {
                  const isCurrent = idx === activeStepIdx;
                  const isReached = idx <= activeStepIdx;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => {
                        setIsSimulating(false);
                        setActiveStepIdx(idx);
                      }}
                      className="cursor-pointer"
                    >
                      <rect
                        x="-86"
                        y="-31"
                        width="172"
                        height="62"
                        rx="10"
                        fill={
                          isCurrent
                            ? '#154230'
                            : isReached
                              ? '#161918'
                              : '#101111'
                        }
                        stroke={
                          isCurrent
                            ? '#A6824A'
                            : isReached
                              ? 'rgba(166, 130, 74, 0.5)'
                              : 'rgba(230, 226, 218, 0.16)'
                        }
                        strokeWidth={isCurrent ? '1.75' : '1'}
                        filter={isCurrent ? 'url(#lubbGoldHalo)' : undefined}
                      />
                      <text
                        x="0"
                        y="-7"
                        textAnchor="middle"
                        fill={isCurrent ? '#E6E2DA' : '#A6824A'}
                        fontSize="10"
                        fontFamily="var(--font-mono), monospace"
                      >
                        0{idx + 1} · {node.role}
                      </text>
                      <text
                        x="0"
                        y="13"
                        textAnchor="middle"
                        fill="#E6E2DA"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-sans), sans-serif"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E6E2DA]/[0.1] pt-5">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#A6824A] tabular-nums">
                  Active Stage 0{activeStepIdx + 1} / 0{scenario.nodes.length} ·{' '}
                  {activeNode.label}
                </p>
                <p className="text-sm text-[#E6E2DA]/90 leading-[1.65]">
                  {descriptions[activeStepIdx] ?? scenario.summary}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {scenario.nodes.map((node, idx) => (
                  <button
                    key={node.id}
                    type="button"
                    aria-label={`Inspect stage ${idx + 1}: ${node.label}`}
                    onClick={() => {
                      setIsSimulating(false);
                      setActiveStepIdx(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === activeStepIdx
                        ? 'w-7 bg-[#A6824A]'
                        : 'w-2 bg-[#E6E2DA]/25 hover:bg-[#E6E2DA]/55'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="font-display text-3xl sm:text-4xl font-normal italic text-[#E6E2DA] tracking-tight leading-[1.1]">
              {scenario.title}
            </h3>
            <p className="text-[15px] leading-[1.78] text-[#C8C3B8]">
              {scenario.summary}
            </p>
            <div className="pt-5 border-t border-[#E6E2DA]/[0.12] space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A6824A]">
                Business Value
              </p>
              <p className="text-sm leading-[1.7] text-[#E6E2DA]">
                {scenario.outcome}
              </p>
            </div>
            <div className="pt-3">
              <MagneticButton
                type="button"
                variant="primary"
                size="lg"
                onClick={onExploreAI}
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Unboxed 8-Capability Index */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E6E2DA]/[0.12]">
          {AI_CAPABILITY_LIST.map((capability, idx) => (
            <div
              key={capability}
              className="py-6 sm:pr-6 border-b border-[#E6E2DA]/[0.08] flex items-baseline gap-3.5"
            >
              <span className="font-mono text-xs text-[#A6824A] tabular-nums">
                0{idx + 1}
              </span>
              <span className="font-display text-xl text-[#E6E2DA]">
                {capability}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
