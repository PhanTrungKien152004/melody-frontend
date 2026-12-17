import { Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router';

import AppLogo from '@/components/shared/AppLogo';
import Avatar from '@/components/ui/Avatar';
import IconButton from '@/components/ui/IconButton';
import type { UserProfile } from '@/features/profile/types/profile.types';
import { routePaths } from '@/lib/routes';

import GlobalSearch from './GlobalSearch';
import HistoryNavigation from './HistoryNavigation';
import UserMenu from './UserMenu';

export interface HeaderProps {
  readonly user: UserProfile;
}

function Header({ user }: HeaderProps) {
  const location = useLocation();
  const searchKey = `${location.pathname}${location.search}`;

  return (
    <>
      <header className="flex h-[var(--layout-header-height)] shrink-0 items-center justify-between border-b border-border bg-background/95 px-4 md:hidden">
        <Link aria-label="Melody home" to={routePaths.home}>
          <AppLogo className="[&>span]:text-xl" />
        </Link>
        <div className="flex items-center gap-1">
          <IconButton
            className="bg-transparent"
            disabled
            icon={<Bell className="size-5" />}
            label="Notifications are not available yet"
            size="sm"
          />
          <Link
            aria-label={`Open ${user.displayName}'s profile`}
            className="flex size-11 items-center justify-center rounded-full"
            to={routePaths.profile}
          >
            <Avatar alt={user.displayName} initials="MC" size="sm" src={user.avatarUrl} />
          </Link>
        </div>
      </header>

      <header className="hidden h-[var(--layout-header-height)] shrink-0 items-center gap-3 border-b border-border bg-background/95 px-4 md:flex lg:px-6">
        <HistoryNavigation />
        <div className="mx-auto max-w-3xl min-w-0 flex-1">
          <GlobalSearch key={searchKey} />
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <IconButton
            className="bg-transparent"
            disabled
            icon={<Bell className="size-5" />}
            label="Notifications are not available yet"
            size="sm"
          />
          <UserMenu user={user} />
        </div>
      </header>
    </>
  );
}

export default Header;
