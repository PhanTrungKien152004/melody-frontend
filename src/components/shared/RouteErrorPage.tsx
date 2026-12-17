import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

import { routePaths } from '@/lib/routes';

function RouteErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : null;

  return (
    <section
      className="mx-auto max-w-2xl rounded-xl border border-danger/50 bg-surface p-6 sm:p-8"
      role="alert"
    >
      <p className="text-sm font-semibold tracking-widest text-danger uppercase">
        {status ? `Error ${status}` : 'Something went wrong'}
      </p>
      <h1 className="mt-3 text-3xl font-bold text-foreground">Unable to display this page</h1>
      <p className="mt-4 leading-7 text-muted">
        Melody could not complete this navigation. Please return home and try again.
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

export default RouteErrorPage;
