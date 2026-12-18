import { Suspense } from 'react';
import { Link, Outlet, useLocation } from 'react-router';

import AppLogo from '@/components/shared/AppLogo';
import PageLoader from '@/components/shared/PageLoader';
import { routePaths } from '@/lib/routes';

const authPageCopy = {
  [routePaths.login]: {
    title: 'Stream your world',
    description: 'Music for every mood, anytime, anywhere.',
  },
  [routePaths.register]: {
    title: 'A music experience for you',
    description: 'Create your Melody account and start exploring.',
  },
  [routePaths.forgotPassword]: {
    title: 'Lost your password?',
    description: "No worries. We'll help you get back to your music.",
  },
  [routePaths.resetPassword]: {
    title: 'Reset your password',
    description: 'Choose a new password to keep your account secure.',
  },
} as const;

function AuthLayout() {
  const { pathname } = useLocation();
  const pageCopy =
    authPageCopy[pathname as keyof typeof authPageCopy] ?? authPageCopy[routePaths.login];

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.2),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.14),transparent_32%),var(--color-background)] p-3 text-foreground sm:p-6 lg:p-8">
      <main className="grid w-full max-w-6xl overflow-hidden rounded-2xl border border-primary/45 bg-surface shadow-[0_24px_80px_rgba(76,29,149,0.28)] lg:min-h-[44rem] lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="relative min-h-44 overflow-hidden border-b border-border sm:min-h-64 lg:min-h-full lg:border-r lg:border-b-0">
          <img
            alt=""
            className="absolute inset-0 size-full object-cover"
            fetchPriority="high"
            src="/images/demo/auth-hero.svg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-background/15 lg:bg-gradient-to-r lg:from-background/55 lg:via-transparent lg:to-background/15" />
          <div className="absolute inset-x-0 bottom-0 hidden p-10 lg:block xl:p-12">
            <p className="max-w-sm text-4xl leading-tight font-bold tracking-tight text-white xl:text-5xl">
              {pageCopy.title}
            </p>
            <p className="mt-4 max-w-xs text-base leading-7 text-white/75">
              {pageCopy.description}
            </p>
            <span className="mt-6 block h-1 w-16 rounded-full bg-primary-light" />
          </div>
        </aside>

        <section className="flex items-center bg-background/75 p-6 sm:p-10 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            <Link className="inline-flex rounded-lg" to={routePaths.home}>
              <AppLogo />
            </Link>
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AuthLayout;
