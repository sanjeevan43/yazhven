import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  variant?: 'gold' | 'glass';
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

/**
 * Tactile pill button that subtly tracks the desktop cursor (~4px magnetic pull)
 * while respecting prefers-reduced-motion and touch-only devices.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  to,
  onClick,
  variant = 'gold',
  className,
  ariaLabel,
  type = 'button',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || typeof window === 'undefined') return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({
      x: Math.max(-4.5, Math.min(4.5, relX * 4)),
      y: Math.max(-4.5, Math.min(4.5, relY * 4)),
    });
  };

  const resetOffset = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const variantClasses =
    variant === 'gold'
      ? 'bg-[#E8C27A] text-[#1a1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_24px_rgba(0,0,0,0.32)] hover:bg-[#edd092] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_0_28px_rgba(232,194,122,0.35)]'
      : 'border border-white/15 bg-white/[0.05] text-[#F5F1E8] backdrop-blur-[12px] hover:border-white/30 hover:bg-white/[0.1]';

  const sharedClassName = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-[15px] font-semibold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080d]',
    variantClasses,
    className,
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      style={
        prefersReduced
          ? undefined
          : {
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 280ms cubic-bezier(0.22,1,0.36,1)'
                  : 'transform 80ms linear',
            }
      }
      className="inline-flex w-full sm:w-auto justify-center"
    >
      {to ? (
        <Link to={to} onClick={onClick} aria-label={ariaLabel} className={cn(sharedClassName, 'w-full sm:w-auto')}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={cn(sharedClassName, 'w-full sm:w-auto cursor-pointer')}
        >
          {children}
        </button>
      )}
    </div>
  );
};
