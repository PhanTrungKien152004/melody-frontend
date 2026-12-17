import { Suspense } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';

import PageLoader from '@/components/shared/PageLoader';
import { routePaths } from '@/lib/routes';

const primaryNavigation = [
  { label: 'Home', to: routePaths.home },
  { label: 'Search', to: routePaths.search },
  { label: 'Library', to: routePaths.library },
  { label: 'Liked', to: routePaths.liked },
  { label: 'Profile', to: routePaths.profile },
] as const;

function getNavigationClass({ isActive }: NavLinkRenderProps) {
  return [
    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-primary text-foreground'
      : 'text-muted hover:bg-surface-elevated hover:text-foreground',
  ].join(' ');
}

function getBottomNavigationClass({ isActive }: NavLinkRenderProps) {
  return [
    'flex min-h-11 items-center justify-center rounded-md px-2 text-xs font-semibold transition-colors',
    isActive ? 'text-primary-light' : 'text-muted hover:text-foreground',
  ].join(' ');
}

function MainLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface p-6 lg:flex">
        <Link className="text-2xl font-bold tracking-tight text-foreground" to={routePaths.home}>
          Melody
        </Link>
        <p className="mt-1 text-sm text-muted">Music Streaming Platform</p>

        <nav className="mt-10 flex flex-col gap-2" aria-label="Primary navigation">
          {primaryNavigation.map((item) => (
            <NavLink
              className={getNavigationClass}
              end={item.to === routePaths.home}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <p className="mt-auto rounded-lg border border-border bg-surface-elevated p-4 text-xs leading-5 text-muted">
          Application shell ready for authentication and player providers.
        </p>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-col pb-32 lg:pb-20">
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">Melody</p>
            <p className="truncate text-xs text-muted">Routing foundation</p>
          </div>
          <NavLink
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-surface-elevated text-primary-light'
                  : 'text-muted hover:text-foreground'
              }`
            }
            to={routePaths.profile}
          >
            Profile
          </NavLink>
        </header>

        <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      <footer
        className="fixed inset-x-0 bottom-16 z-30 flex h-16 items-center justify-between border-t border-border bg-surface px-4 lg:bottom-0 lg:left-64 lg:px-8"
        aria-label="Music player placeholder"
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">Nothing playing</p>
          <p className="truncate text-xs text-muted">Player foundation will be added later</p>
        </div>
        <span className="ml-4 shrink-0 rounded-full border border-border px-3 py-1 text-xs text-muted">
          Player placeholder
        </span>
      </footer>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-3 gap-2 border-t border-border bg-surface px-3 py-2 lg:hidden"
        aria-label="Mobile navigation"
      >
        {primaryNavigation.slice(0, 3).map((item) => (
          <NavLink
            className={getBottomNavigationClass}
            end={item.to === routePaths.home}
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default MainLayout;
