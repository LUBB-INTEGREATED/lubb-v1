'use client';

import React, { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ServiceCategory } from '@/lib/lubb-data';
import { MagneticButton } from './MagneticButton';

interface ServiceDetailDrawerProps {
  service: ServiceCategory | null;
  onClose: () => void;
  onStartProject: (serviceTitle: string) => void;
}

export function ServiceDetailDrawer({
  service,
  onClose,
  onStartProject,
}: ServiceDetailDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/78 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-xl overflow-y-auto border-l border-[#A6824A]/30 bg-[#121413] p-7 sm:p-10 flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E6E2DA]/[0.1]">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-[#C9A76E] tabular-nums">
                    Category {service.number} · Integrated Service Suite
                  </p>
                  <h3
                    id="service-drawer-title"
                    className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#E6E2DA]"
                  >
                    {service.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close service details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E2DA]/[0.14] bg-[#E6E2DA]/[0.05] text-[#E6E2DA] hover:bg-[#E6E2DA]/[0.1] transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-base font-medium leading-[1.6] text-[#E6E2DA]">
                  {service.tagline}
                </p>
                <p className="text-sm leading-[1.75] text-[#B3AEA2]">
                  {service.description}
                </p>
              </div>

              <div className="rounded-xl border border-[#A6824A]/25 bg-[#154230]/20 p-5 space-y-2">
                <p className="text-xs font-medium text-[#D5B886]">
                  Role in the LUBB Ecosystem
                </p>
                <p className="text-sm leading-[1.7] text-[#DDD8CE]">
                  {service.ecosystemRole}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-medium text-[#948F84]">
                  Included Capabilities ({service.items.length})
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#E6E2DA]"
                    >
                      <Check className="h-4 w-4 text-[#C9A76E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E6E2DA]/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-[#8C877C]">
                Available standalone or integrated end-to-end.
              </span>
              <MagneticButton
                type="button"
                variant="primary"
                size="md"
                onClick={() => {
                  const title = service.title;
                  onClose();
                  onStartProject(title);
                }}
              >
                <span>Discuss This Service</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
