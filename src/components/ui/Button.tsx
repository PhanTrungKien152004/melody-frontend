import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';

import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly isLoading?: boolean;
  readonly leadingIcon?: ReactNode;
  readonly trailingIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-hover text-white shadow-sm hover:bg-primary-hover/90 disabled:bg-primary-hover disabled:text-white/60',
  secondary: 'bg-surface-elevated text-foreground hover:bg-border disabled:text-muted',
  outline:
    'border border-border bg-transparent text-foreground hover:border-primary-light hover:bg-surface disabled:text-muted',
  ghost:
    'bg-transparent text-muted hover:bg-surface-elevated hover:text-foreground disabled:text-muted',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 gap-2 px-4 text-sm',
  md: 'min-h-11 gap-2 px-5 text-sm',
  lg: 'min-h-12 gap-2.5 px-6 text-base',
};

function Button({
  children,
  className,
  disabled,
  isLoading = false,
  leadingIcon,
  size = 'md',
  trailingIcon,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      aria-busy={isLoading || undefined}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      disabled={disabled || isLoading}
      type={type}
      {...props}
    >
      {isLoading ? (
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin motion-reduce:animate-none"
        />
      ) : (
        leadingIcon
      )}
      <span>{children}</span>
      {!isLoading ? trailingIcon : null}
    </button>
  );
}

export default Button;
