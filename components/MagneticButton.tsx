'use client';

import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function MagneticButton({
  children,
  className,
  strength = 0.2,
  variant = 'primary',
  size = 'md',
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    setOffset({ x: 0, y: 0 });
  };

  /* Official LUBB Button Spec:
   * Primary: Solid Emerald (#154230) with Soft Cream (#E6E2DA) text; hover transitions smoothly to Emerald-to-Gold gradient.
   * Secondary: Transparent with Soft Cream text and subtle Antique Gold (#A6824A) border.
   */
  const variantClasses = {
    primary:
      'relative overflow-hidden bg-[#154230] text-[#E6E2DA] border border-[#A6824A]/35 hover:border-[#A6824A]/75 shadow-[0_6px_26px_rgba(21,66,48,0.35)]',
    secondary:
      'bg-transparent hover:bg-[#A6824A]/10 text-[#E6E2DA] border border-[#A6824A]/55 hover:border-[#A6824A]',
    ghost:
      'bg-transparent hover:bg-[#E6E2DA]/[0.05] text-[#C8C3B8] hover:text-[#E6E2DA] border border-transparent',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs sm:text-sm min-h-[40px]',
    md: 'px-6 py-3 text-sm min-h-[44px]',
    lg: 'px-7 py-3.5 text-sm sm:text-[15px] min-h-[48px]',
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-lg font-medium tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out active:scale-[0.985]',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
          style={{
            backgroundImage:
              'linear-gradient(120deg, #154230 0%, #326044 45%, #A6824A 100%)',
          }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
