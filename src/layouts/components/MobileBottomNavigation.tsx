import { UserRound } from 'lucide-react';
import { NavLink, useLocation } from 'react-router';

import { routePaths } from '@/lib/routes';
import { cn } from '@/utils/cn';

import { isPrimaryNavigationActive, primaryNavigation } from './navigation';

const mobileNavigation = [
  ...primaryNavigation,
  { key: 'profile', label: 'Profile', to: routePaths.profile, icon: UserRound },
] as const;

function MobileBottomNavigation() {
  const { pathname } = useLocation();

  return (
    <nav
      className="grid shrink-0 grid-cols-4 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label="Mobile navigation"
    >
      {mobileNavigation.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.key === 'profile'
            ? pathname === routePaths.profile || pathname === routePaths.settings
            : isPrimaryNavigationActive(item.key, pathname);

        return (
          <NavLink
            className={cn(
              'flex h-[var(--layout-mobile-navigation-height)] min-w-0 flex-col items-center justify-center gap-1 px-2 text-xs font-medium transition-colors',
              isActive ? 'text-primary-light' : 'text-muted hover:text-foreground',
            )}
            end={item.key === 'home'}
            key={item.key}
            to={item.to}
          >
            <Icon aria-hidden="true" className="size-5" />
            <span aria-current={isActive ? 'page' : undefined} className="truncate">
              {item.label}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default MobileBottomNavigation;
