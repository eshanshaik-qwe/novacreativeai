'use client';

import { motion, type MotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
  href?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  whileTap?: MotionProps['whileTap'];
  whileHover?: MotionProps['whileHover'];
  'data-testid'?: string;
  id?: string;
  style?: React.CSSProperties;
  tabIndex?: number;
  role?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  'aria-pressed'?: boolean;
  'aria-disabled'?: boolean;
}

const buttonVariants = {
  primary: 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 shadow-[0_4px_20px_rgba(217,163,58,0.4)] hover:shadow-[0_8px_30px_rgba(217,163,58,0.5)]',
  secondary: 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100 border border-neutral-700 hover:border-neutral-600',
  outline: 'border-2 border-amber-500 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300',
  ghost: 'text-neutral-300 hover:text-amber-400 hover:bg-amber-500/5',
};

const buttonSizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading, children, className, disabled, whileTap, whileHover, href, type = 'button', onClick, ...props }, ref) => {
    const isAnchor = !!href;
    const Component = isAnchor ? motion.a : motion.button;

    const anchorProps = isAnchor ? { href } : {};
    const buttonProps = !isAnchor ? { disabled: disabled || isLoading, type } : {};

    return (
      <Component
        ref={ref as any}
        className={cn(
          'relative inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none',
          buttonVariants[variant],
          buttonSizes[size],
          className
        )}
        whileTap={whileTap ?? { scale: 0.97 }}
        whileHover={whileHover ?? { y: -2 }}
        aria-disabled={disabled || isLoading}
        onClick={onClick}
        {...anchorProps}
        {...buttonProps}
        {...(props as any)}
      >
        {isLoading ? (
          <>
            <motion.span
              className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </Component>
    );
  }
);

Button.displayName = 'Button';