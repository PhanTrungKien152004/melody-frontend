import type { HTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-md bg-surface-elevated motion-reduce:animate-none',
        className,
      )}
      {...props}
    />
  );
}

export default Skeleton;
