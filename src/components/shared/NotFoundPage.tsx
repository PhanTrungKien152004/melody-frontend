import { FileQuestion } from 'lucide-react';
import { Link } from 'react-router';

import EmptyState from './EmptyState';
import { routePaths } from '@/lib/routes';

function NotFoundPage() {
  return (
    <EmptyState
      action={
        <Link
          className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-hover"
          to={routePaths.home}
        >
          Back to Home
        </Link>
      }
      className="mx-auto min-h-[28rem] max-w-3xl border border-border"
      description="The page you requested does not exist or may have moved."
      headingLevel={1}
      icon={<FileQuestion className="size-12" />}
      title="Page not found"
    />
  );
}

export default NotFoundPage;
