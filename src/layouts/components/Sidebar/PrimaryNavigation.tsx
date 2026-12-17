import { NavLink, useLocation } from 'react-router';

import { cn } from '@/utils/cn';

import { isPrimaryNavigationActive, primaryNavigation } from '../navigation';

function PrimaryNavigation() {
  const { pathname } = useLocation();

  return (
    <nav className="grid gap-1.5 px-2 lg:px-3" aria-label="Primary navigation">
      {primaryNavigation.map((item) => {
        const Icon = item.icon;
        const isActive = isPrimaryNavigationActive(item.key, pathname);

        return (
          <NavLink
            className={cn(
              'flex min-h-11 items-center justify-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors lg:justify-start',
              isActive
                ? 'bg-primary/25 text-foreground'
                : 'text-muted hover:bg-surface-elevated hover:text-foreground',
            )}
            end={item.key === 'home'}
            key={item.key}
            title={item.label}
            to={item.to}
          >
            <span aria-current={isActive ? 'page' : undefined} className="contents">
              <Icon aria-hidden="true" className="size-5 shrink-0" />
              <span className="hidden truncate lg:block">{item.label}</span>
              <span className="sr-only lg:hidden">{item.label}</span>
            </span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default PrimaryNavigation;
