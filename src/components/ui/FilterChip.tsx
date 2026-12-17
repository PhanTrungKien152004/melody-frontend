import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  readonly selected?: boolean;
}

function FilterChip({
  children,
  className,
  selected = false,
  type = 'button',
  ...props
}: FilterChipProps) {
  return (
    <button
      aria-pressed={selected}
      className={cn(
        'min-h-9 rounded-full px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        selected
          ? 'bg-primary text-white'
          : 'bg-surface text-muted hover:bg-surface-elevated hover:text-foreground',
        className,
      )}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export default FilterChip;
