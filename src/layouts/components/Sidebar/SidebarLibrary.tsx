import { Heart, ListPlus } from 'lucide-react';
import { NavLink, useLocation } from 'react-router';

import MediaArtwork from '@/components/ui/MediaArtwork';
import type { PlaylistSummary } from '@/features/playlists/types/playlist.types';
import { routeBuilders, routePaths } from '@/lib/routes';
import { cn } from '@/utils/cn';

export interface SidebarLibraryProps {
  readonly playlists: readonly PlaylistSummary[];
}

function SidebarLibrary({ playlists }: SidebarLibraryProps) {
  const { pathname } = useLocation();

  return (
    <section className="mt-5 flex min-h-0 flex-1 flex-col border-t border-border pt-5">
      <h2 className="hidden px-5 text-xs font-semibold tracking-wide text-muted lg:block">
        Your Library
      </h2>

      <div className="grid gap-1 px-2 lg:mt-2 lg:px-3">
        <button
          aria-describedby="create-playlist-description"
          className="flex min-h-11 cursor-not-allowed items-center justify-center gap-3 rounded-lg px-3 text-sm font-medium text-muted opacity-60 lg:justify-start"
          disabled
          title="Create Playlist is not available yet"
          type="button"
        >
          <ListPlus aria-hidden="true" className="size-5 shrink-0" />
          <span className="hidden lg:block">Create Playlist</span>
          <span className="sr-only lg:hidden">Create Playlist</span>
        </button>
        <span className="sr-only" id="create-playlist-description">
          Playlist creation will be available in a future task.
        </span>

        <NavLink
          className={({ isActive }) =>
            cn(
              'flex min-h-11 items-center justify-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors lg:justify-start',
              isActive
                ? 'bg-primary/25 text-foreground'
                : 'text-muted hover:bg-surface-elevated hover:text-foreground',
            )
          }
          title="Liked Songs"
          to={routePaths.liked}
        >
          <Heart aria-hidden="true" className="size-5 shrink-0" />
          <span className="hidden lg:block">Liked Songs</span>
          <span className="sr-only lg:hidden">Liked Songs</span>
        </NavLink>
      </div>

      <div className="mx-3 mt-4 hidden border-t border-border lg:block" />

      <nav
        className="mt-3 min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-2 pb-3 lg:px-3"
        aria-label="Your playlists"
      >
        {playlists.map((playlist) => {
          const to = routeBuilders.playlistDetail(playlist.id);
          const isActive = pathname === to;

          return (
            <NavLink
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex min-h-11 items-center justify-center gap-3 rounded-lg p-1.5 transition-colors lg:justify-start lg:px-2',
                isActive
                  ? 'bg-primary/25 text-foreground'
                  : 'text-muted hover:bg-surface-elevated hover:text-foreground',
              )}
              key={playlist.id}
              title={playlist.title}
              to={to}
            >
              <MediaArtwork
                alt=""
                className="size-8 shrink-0 rounded-md"
                src={playlist.artworkUrl}
              />
              <span className="hidden min-w-0 lg:block">
                <span className="block truncate text-sm font-medium">{playlist.title}</span>
                <span className="mt-0.5 block truncate text-xs text-muted">Playlist</span>
              </span>
              <span className="sr-only lg:hidden">{playlist.title}</span>
            </NavLink>
          );
        })}
      </nav>
    </section>
  );
}

export default SidebarLibrary;
