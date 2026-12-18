import SectionHeader from '@/components/shared/SectionHeader';
import type { SongSummary } from '@/features/music/types/music.types';

import TrackRow from '../TrackRow';

export interface FeaturedTracksProps {
  readonly songs: readonly SongSummary[];
}

function FeaturedTracks({ songs }: FeaturedTracksProps) {
  return (
    <section aria-labelledby="featured-tracks-heading">
      <SectionHeader
        subtitle="A handpicked selection to start listening"
        title="Featured tracks"
        titleId="featured-tracks-heading"
      />
      <div className="mt-4 grid gap-1 rounded-xl border border-border bg-surface/35 p-1 sm:p-2">
        {songs.map((song, index) => (
          <TrackRow index={index + 1} key={song.id} song={song} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedTracks;
