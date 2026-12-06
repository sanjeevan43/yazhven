import React from 'react';
import { cn } from '../../lib/utils';

export interface GlassPillProps {
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
  pulseDot?: boolean;
}

/**
 * Reusable liquid-glass badge pill with optional champagne gold status indicator.
 */
export const GlassPill: React.FC<GlassPillProps> = ({
  children,
  className,
  dot = false,
  pulseDot = false,
}) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.10] bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[rgba(245,241,232,0.68)] backdrop-blur-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        className,
      )}
    >
      {dot && (
        <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
          {pulseDot && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8C27A] opacity-60" />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E8C27A]" />
        </span>
      )}
      <span>{children}</span>
    </div>
  );
};
