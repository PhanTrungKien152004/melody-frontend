import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly label: string;
  readonly icon: ReactNode;
  readonly isActive?: boolean;
  readonly size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'size-9',
  md: 'size-11',
  lg: 'size-12',
} as const;

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, icon, isActive, label, size = 'md', type = 'button', ...props },
  ref,
) {
  return (
    <button
      aria-label={label}
      aria-pressed={isActive === undefined ? undefined : isActive}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        isActive
          ? 'bg-primary/15 text-primary-light hover:bg-primary/25'
          : 'bg-surface-elevated text-muted hover:bg-border hover:text-foreground',
        sizeClasses[size],
        className,
      )}
      ref={ref}
      type={type}
      {...props}
    >
      {icon}
    </button>
  );
});

export default IconButton;
