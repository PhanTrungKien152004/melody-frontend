import SectionHeader from '@/components/shared/SectionHeader';
import AlbumCard from '@/features/music/components/AlbumCard';
import ArtistCard from '@/features/music/components/ArtistCard';
import TrackRow from '@/features/music/components/TrackRow';
import SongActionsMenu from '@/features/player/components/SongActionsMenu';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { routeBuilders } from '@/lib/routes';
import { cn } from '@/utils/cn';

import type { SearchCategory, SearchResults, TopSearchResult } from '../search';
import TopResultCard from './TopResultCard';

interface SearchResultsViewProps {
  readonly category: SearchCategory;
  readonly results: SearchResults;
  readonly topResult: TopSearchResult | null;
}

function SongsSection({ songs }: Pick<SearchResults, 'songs'>) {
  const currentSong = usePlayerStore((state) => state.currentSong);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const playSong = usePlayerStore((state) => state.playSong);
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  function handlePlay(song: (typeof songs)[number]) {
    if (song.id === currentSong.id) togglePlay();
    else playSong(song);
  }

  return (
    <section className="min-w-0" aria-labelledby="songs-results-heading">
      <SectionHeader title="Songs" titleId="songs-results-heading" />
      <div className="mt-4 rounded-xl border border-border bg-surface/45 p-1 sm:p-2">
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

function AlbumsSection({ albums }: Pick<SearchResults, 'albums'>) {
  return (
    <section aria-labelledby="albums-results-heading">
      <SectionHeader title="Albums" titleId="albums-results-heading" />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {albums.map((album) => (
          <AlbumCard album={album} key={album.id} to={routeBuilders.albumDetail(album.id)} />
        ))}
      </div>
    </section>
  );
}

function ArtistsSection({ artists }: Pick<SearchResults, 'artists'>) {
  return (
    <section aria-labelledby="artists-results-heading">
      <SectionHeader title="Artists" titleId="artists-results-heading" />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {artists.map((artist) => (
          <ArtistCard artist={artist} key={artist.id} to={routeBuilders.artistDetail(artist.id)} />
        ))}
      </div>
    </section>
  );
}

function SearchResultsView({ category, results, topResult }: SearchResultsViewProps) {
  const showSongs = (category === 'all' || category === 'songs') && results.songs.length > 0;
  const showAlbums = (category === 'all' || category === 'albums') && results.albums.length > 0;
  const showArtists = (category === 'all' || category === 'artists') && results.artists.length > 0;
  const showTopResult = category === 'all' && topResult;

  return (
    <div className="mt-7 space-y-8">
      {showTopResult || showSongs ? (
        <div
          className={cn(
            'grid gap-5',
            showTopResult && showSongs && 'xl:grid-cols-[minmax(16rem,0.85fr)_minmax(0,1.45fr)]',
          )}
        >
          {showTopResult ? (
            <section aria-labelledby="top-result-heading">
              <SectionHeader title="Top result" titleId="top-result-heading" />
              <div className="mt-4 h-[calc(100%-2.75rem)]">
                <TopResultCard result={topResult} />
              </div>
            </section>
          ) : null}
          {showSongs ? <SongsSection songs={results.songs} /> : null}
        </div>
      ) : null}

      {showAlbums ? <AlbumsSection albums={results.albums} /> : null}
      {showArtists ? <ArtistsSection artists={results.artists} /> : null}
    </div>
  );
}

export default SearchResultsView;
