import { Suspense } from 'react';
import { Outlet } from 'react-router';

import PageLoader from '@/components/shared/PageLoader';
import { mockSongs } from '@/features/music/data/mockMusic';
import { mockPlaylists } from '@/features/playlists/data/mockPlaylists';
import { useProfileStore } from '@/features/profile/store/profileStore';

import Header from './components/Header/Header';
import MobileBottomNavigation from './components/MobileBottomNavigation';
import PlayerPlaceholder from './components/PlayerPlaceholder';
import Sidebar from './components/Sidebar/Sidebar';

function MainLayout() {
  const user = useProfileStore((state) => state.profile);

  return (
    <div className="flex h-dvh min-h-[32rem] flex-col overflow-hidden bg-background text-foreground">
      <a
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-primary-hover px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        href="#main-content"
      >
        Skip to main content
      </a>

      <div className="grid min-h-0 min-w-0 flex-1 md:grid-cols-[var(--layout-sidebar-collapsed-width)_minmax(0,1fr)] lg:grid-cols-[var(--layout-sidebar-width)_minmax(0,1fr)]">
        <Sidebar playlists={mockPlaylists} user={user} />

        <div className="flex min-h-0 min-w-0 flex-col">
          <Header user={user} />
          <main
            className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-5 lg:p-6"
            id="main-content"
          >
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>

      <PlayerPlaceholder song={mockSongs[0]} />
      <MobileBottomNavigation />
    </div>
  );
}

export default MainLayout;
