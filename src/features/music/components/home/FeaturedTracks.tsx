import SectionHeader from '@/components/shared/SectionHeader';
import type { SongSummary } from '@/features/music/types/music.types';
import SongActionsMenu from '@/features/player/components/SongActionsMenu';
import { usePlayerStore } from '@/features/player/store/playerStore';

import TrackRow from '../TrackRow';

export interface FeaturedTracksProps {
  readonly songs: readonly SongSummary[];
}

function FeaturedTracks({ songs }: FeaturedTracksProps) {
  const currentSong = usePlayerStore((state) => state.currentSong);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const playSong = usePlayerStore((state) => state.playSong);
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  function handlePlay(song: SongSummary) {
    if (song.id === currentSong.id) togglePlay();
    else playSong(song);
  }

  return (
    <section aria-labelledby="featured-tracks-heading">
      <SectionHeader
        subtitle="A handpicked selection to start listening"
        title="Featured tracks"
        titleId="featured-tracks-heading"
      />
      <div className="mt-4 grid gap-1 rounded-xl border border-border bg-surface/35 p-1 sm:p-2">
        {songs.map((song, index) => (
          <TrackRow
            index={index + 1}
            isCurrent={song.id === currentSong.id}
            isPlaying={song.id === currentSong.id && isPlaying}
            key={song.id}
            onPlay={handlePlay}
            song={song}
            trailingActions={<SongActionsMenu song={song} />}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedTracks;
