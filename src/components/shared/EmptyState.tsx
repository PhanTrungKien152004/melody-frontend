import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface EmptyStateProps {
  readonly icon: ReactNode;
  readonly title: string;
  readonly description: string;
  readonly action?: ReactNode;
  readonly className?: string;
}

function EmptyState({ action, className, description, icon, title }: EmptyStateProps) {
  return (
    <section
      className={cn(
        'flex min-h-44 flex-col items-center justify-center rounded-xl bg-surface p-6 text-center',
        className,
      )}
    >
      <span className="mb-3 text-primary-light">{icon}</span>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}

export default EmptyState;
