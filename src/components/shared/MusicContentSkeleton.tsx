import Skeleton from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';

interface MusicContentSkeletonProps {
  readonly compact?: boolean;
  readonly className?: string;
}

function MusicContentSkeleton({ className, compact = false }: MusicContentSkeletonProps) {
  return (
    <div className={cn('space-y-8', className)} role="status" aria-label="Loading music content">
      <div className={cn('rounded-2xl bg-surface p-6', compact ? 'h-36' : 'h-52 sm:h-60')}>
        <Skeleton className="h-5 w-28" />
        <Skeleton className="mt-5 h-9 w-2/3 max-w-md" />
        <Skeleton className="mt-3 h-5 w-1/2 max-w-xs" />
      </div>
      <div>
        <Skeleton className="h-7 w-44" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: compact ? 3 : 5 }, (_, index) => (
            <div key={index}>
              <Skeleton className="aspect-square w-full rounded-xl" />
              <Skeleton className="mt-3 h-4 w-3/4" />
              <Skeleton className="mt-2 h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default MusicContentSkeleton;
