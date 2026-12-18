import SectionHeader from '@/components/shared/SectionHeader';
import PlaylistCard from '@/features/playlists/components/PlaylistCard';
import type { PlaylistSummary } from '@/features/playlists/types/playlist.types';
import { routeBuilders } from '@/lib/routes';

export interface FeaturedPlaylistsProps {
  readonly playlists: readonly PlaylistSummary[];
}

function FeaturedPlaylists({ playlists }: FeaturedPlaylistsProps) {
  return (
    <section aria-labelledby="featured-playlists-heading">
      <SectionHeader
        subtitle="Curated sounds for every part of your day"
        title="Featured playlists"
        titleId="featured-playlists-heading"
      />
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5 2xl:grid-cols-6">
        {playlists.map((playlist) => (
          <PlaylistCard
            className="bg-transparent p-0"
            key={playlist.id}
            playlist={playlist}
            to={routeBuilders.playlistDetail(playlist.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedPlaylists;
