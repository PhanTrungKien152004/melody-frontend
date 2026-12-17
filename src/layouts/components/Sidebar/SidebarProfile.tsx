import { NavLink } from 'react-router';

import Avatar from '@/components/ui/Avatar';
import type { UserProfile } from '@/features/profile/types/profile.types';
import { routePaths } from '@/lib/routes';
import { cn } from '@/utils/cn';

export interface SidebarProfileProps {
  readonly user: UserProfile;
}

function SidebarProfile({ user }: SidebarProfileProps) {
  return (
    <div className="border-t border-border p-2 lg:p-3">
      <NavLink
        aria-label={`Open ${user.displayName}'s profile`}
        className={({ isActive }) =>
          cn(
            'flex min-h-12 items-center justify-center gap-3 rounded-lg p-1.5 transition-colors lg:justify-start lg:px-2',
            isActive
              ? 'bg-primary/25 text-foreground'
              : 'text-muted hover:bg-surface-elevated hover:text-foreground',
          )
        }
        title={user.displayName}
        to={routePaths.profile}
      >
        <Avatar alt={user.displayName} initials="MC" size="sm" src={user.avatarUrl} />
        <span className="hidden min-w-0 lg:block">
          <span className="block truncate text-sm font-semibold text-foreground">
            {user.displayName}
          </span>
          <span className="mt-0.5 block truncate text-xs text-muted">Demo profile</span>
        </span>
      </NavLink>
    </div>
  );
}

export default SidebarProfile;
