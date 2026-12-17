import type { HTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly variant?: 'neutral' | 'accent' | 'success';
}

const variantClasses = {
  neutral: 'bg-surface-elevated text-muted',
  accent: 'bg-primary/15 text-primary-light',
  success: 'bg-success/15 text-success',
} as const;

function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-6 items-center rounded-full px-2.5 text-xs font-semibold',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

export default Badge;
