import { Link } from 'react-router';

import { routePaths } from '@/lib/routes';

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-6 sm:p-8">
      <p className="text-sm font-semibold tracking-widest text-primary-light uppercase">404</p>
      <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Page not found</h1>
      <p className="mt-4 leading-7 text-muted">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        className="mt-6 inline-flex rounded-md bg-primary px-4 py-2.5 font-semibold text-foreground transition-colors hover:bg-primary-hover"
        to={routePaths.home}
      >
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
