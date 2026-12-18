import { CircleAlert } from 'lucide-react';

import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export interface ErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
  readonly isRetrying?: boolean;
  readonly className?: string;
}

function ErrorState({
  className,
  description = 'Please try again in a moment.',
  isRetrying = false,
  onRetry,
  title = 'Something went wrong',
}: ErrorStateProps) {
  return (
    <section
      className={cn(
        'flex min-h-44 flex-col items-center justify-center rounded-xl bg-surface p-6 text-center',
        className,
      )}
      role="alert"
    >
      <CircleAlert aria-hidden="true" className="mb-4 size-10 text-danger" />
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{description}</p>
      {onRetry ? (
        <Button
          className="mt-5"
          isLoading={isRetrying}
          onClick={onRetry}
          size="sm"
          variant="outline"
        >
          Try again
        </Button>
      ) : null}
    </section>
  );
}

export default ErrorState;
