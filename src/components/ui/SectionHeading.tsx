import React from 'react';
import { cn } from '../../lib/utils';
import { Badge, BadgeProps } from './Badge';
import { FadeUp } from '../animation/FadeUp';

export interface SectionHeadingProps {
  badge?: string;
  badgeVariant?: BadgeProps['variant'];
  title: string;
  gradientWord?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  badgeVariant = 'violet',
  title,
  gradientWord,
  description,
  align = 'center',
  className,
}) => {
  return (
    <FadeUp
      y={20}
      duration={0.6}
      className={cn(
        'space-y-3',
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl',
        className
      )}
    >
      {badge && (
        <div>
          <Badge variant={badgeVariant} dot size="sm">
            {badge}
          </Badge>
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
        {title}
        {gradientWord && (
          <>
            {' '}
            <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
              {gradientWord}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </FadeUp>
  );
};
