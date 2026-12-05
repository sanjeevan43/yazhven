import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'magenta' | 'cyan' | 'gold' | 'studio';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  to?: string;
  isExternal?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  to,
  isExternal = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-md transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed select-none text-sm';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] hover:from-[#0284C7] hover:to-[#6D28D9] text-white shadow-sm border border-violet-500/20',
    studio:
      'bg-[#1E1B4B] hover:bg-[#7C3AED] text-white shadow-sm border border-[#312E81]',
    secondary:
      'bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200',
    outline:
      'bg-white text-slate-900 border border-slate-200 hover:border-sky-500 hover:text-violet-700 hover:bg-sky-50/40 shadow-xs',
    ghost:
      'bg-transparent text-slate-600 hover:text-violet-700 hover:bg-violet-50',
    magenta:
      'bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold border border-[#7C3AED] shadow-xs',
    cyan:
      'bg-[#0369A1] hover:bg-[#075985] text-white font-bold border border-[#0369A1] shadow-sm',
    gold:
      'bg-gradient-to-r from-[#38BDF8] to-[#7C3AED] hover:from-[#0EA5E9] hover:to-[#6D28D9] text-white border border-sky-400/30',
  };

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  const content = (
    <>
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : (
        leftIcon && <span className="flex-shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </>
  );

  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (to) {
    if (isExternal) {
      return (
        <a
          href={to}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement> | undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        to={to}
        className={classes}
        onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button disabled={disabled || isLoading} className={classes} {...props}>
      {content}
    </button>
  );
};
