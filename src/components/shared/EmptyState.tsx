import type { ElementType, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface EmptyStateProps {
  readonly icon: ReactNode;
  readonly title: string;
  readonly description: string;
  readonly action?: ReactNode;
  readonly className?: string;
  readonly headingLevel?: 1 | 2 | 3;
}

function EmptyState({
  action,
  className,
  description,
  headingLevel = 3,
  icon,
  title,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as ElementType;

  return (
    <section
      className={cn(
        'flex min-h-44 flex-col items-center justify-center rounded-xl bg-surface p-6 text-center',
        className,
      )}
    >
      <span className="mb-3 text-primary-light">{icon}</span>
      <Heading className="font-semibold text-foreground">{title}</Heading>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}

export default EmptyState;
