import { Suspense } from 'react';
import { Link, Outlet } from 'react-router';

import PageLoader from '@/components/shared/PageLoader';
import { routePaths } from '@/lib/routes';

function AuthLayout() {
  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <Link className="text-2xl font-bold tracking-tight text-foreground" to={routePaths.home}>
          Melody
        </Link>
        <Link
          className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          to={routePaths.home}
        >
          Back to app
        </Link>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-lg items-center">
        <section className="w-full rounded-xl border border-border bg-surface p-6 shadow-lg sm:p-8">
          <p className="text-sm font-semibold tracking-widest text-primary-light uppercase">
            Melody account
          </p>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </section>
      </main>
    </div>
  );
}

export default AuthLayout;
