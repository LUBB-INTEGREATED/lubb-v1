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
  strength = 0.22,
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

  const variantClasses = {
    primary:
      'relative overflow-hidden bg-gradient-to-r from-[#154230] via-[#1C4D39] to-[#8C6A38] text-[#E6E2DA] shadow-[0_0_28px_rgba(166,130,74,0.22)] hover:shadow-[0_0_38px_rgba(166,130,74,0.38)] border border-[#A6824A]/45',
    secondary:
      'bg-[#E6E2DA]/[0.04] hover:bg-[#E6E2DA]/[0.09] text-[#E6E2DA] border border-[#E6E2DA]/[0.16] hover:border-[#A6824A]/50',
    ghost:
      'bg-transparent hover:bg-[#E6E2DA]/[0.05] text-[#C8C3B8] hover:text-[#E6E2DA] border border-transparent',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-sm min-h-[44px]',
    lg: 'px-7 py-3.5 text-base min-h-[48px]',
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
        'group inline-flex items-center justify-center gap-2.5 rounded-lg font-medium whitespace-nowrap shrink-0 cursor-pointer transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out active:scale-[0.98]',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
