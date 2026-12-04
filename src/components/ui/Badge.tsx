import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'violet' | 'purple' | 'magenta' | 'cyan' | 'neutral' | 'outline' | 'gold' | 'emerald' | 'amber' | 'lavender' | 'blush';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'violet',
  size = 'sm',
  className,
  dot = false,
}) => {
  const variantStyles = {
    violet: 'bg-violet-50 text-violet-700 border-violet-200',
    purple: 'bg-violet-50 text-violet-700 border-violet-200',
    magenta: 'bg-purple-50 text-purple-700 border-purple-200',
    cyan: 'bg-sky-50 text-sky-700 border-sky-200',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
    outline: 'bg-white text-slate-600 border-slate-300',
    lavender: 'bg-violet-50 text-violet-800 border-violet-200',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-violet-50 text-violet-700 border-violet-200',
    gold: 'bg-sky-50 text-sky-700 border-sky-200',
    blush: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  const dotColors = {
    violet: 'bg-violet-600',
    purple: 'bg-violet-600',
    magenta: 'bg-purple-600',
    cyan: 'bg-sky-500',
    neutral: 'bg-slate-500',
    outline: 'bg-slate-500',
    lavender: 'bg-violet-600',
    emerald: 'bg-emerald-500',
    amber: 'bg-violet-600',
    gold: 'bg-sky-500',
    blush: 'bg-purple-600',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 gap-1.5 font-medium tracking-wide',
    md: 'text-xs px-2.5 py-1 gap-2 font-medium tracking-wide',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border uppercase text-xs',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />}
      <span>{children}</span>
    </span>
  );
};
