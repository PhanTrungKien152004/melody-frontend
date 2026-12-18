import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface SectionHeaderBaseProps {
  readonly title: string;
  readonly titleId?: string;
  readonly subtitle?: string;
  readonly actionLabel?: string;
  readonly className?: string;
}

type SectionHeaderProps = SectionHeaderBaseProps &
  (
    | { readonly actionTo: string; readonly onAction?: never }
    | { readonly actionTo?: never; readonly onAction?: () => void }
  );

function SectionHeader({
  actionLabel,
  actionTo,
  className,
  onAction,
  subtitle,
  title,
  titleId,
}: SectionHeaderProps) {
  const action = actionLabel ? (
    actionTo ? (
      <Link
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-primary-light transition-colors hover:bg-surface hover:text-foreground"
        to={actionTo}
      >
        {actionLabel}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    ) : (
      <Button
        onClick={onAction}
        size="sm"
        variant="ghost"
        trailingIcon={<ArrowRight className="size-4" />}
      >
        {actionLabel}
      </Button>
    )
  ) : null;

  return (
    <header className={cn('flex items-end justify-between gap-4', className)}>
      <div className="min-w-0">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl" id={titleId}>
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-sm text-muted">{subtitle}</p> : null}
      </div>
      {action}
    </header>
  );
}

export default SectionHeader;
