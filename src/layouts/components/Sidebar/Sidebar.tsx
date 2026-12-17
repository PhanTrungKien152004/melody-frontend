import { Link } from 'react-router';

import AppLogo from '@/components/shared/AppLogo';
import type { PlaylistSummary } from '@/features/playlists/types/playlist.types';
import type { UserProfile } from '@/features/profile/types/profile.types';
import { routePaths } from '@/lib/routes';

import PrimaryNavigation from './PrimaryNavigation';
import SidebarLibrary from './SidebarLibrary';
import SidebarProfile from './SidebarProfile';

export interface SidebarProps {
  readonly playlists: readonly PlaylistSummary[];
  readonly user: UserProfile;
}

function Sidebar({ playlists, user }: SidebarProps) {
  return (
    <aside className="hidden min-h-0 flex-col border-r border-border bg-surface/65 md:flex">
      <Link
        aria-label="Melody home"
        className="flex h-[var(--layout-header-height)] shrink-0 items-center justify-center px-3 lg:justify-start lg:px-5"
        to={routePaths.home}
      >
        <AppLogo className="lg:hidden" compact />
        <AppLogo className="hidden lg:inline-flex" />
      </Link>

      <PrimaryNavigation />
      <SidebarLibrary playlists={playlists} />
      <SidebarProfile user={user} />
    </aside>
  );
}

export default Sidebar;
