import { Mic2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';

import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import MusicContentSkeleton from '@/components/shared/MusicContentSkeleton';
import NotFoundPage from '@/components/shared/NotFoundPage';
import Button from '@/components/ui/Button';
import MediaArtwork from '@/components/ui/MediaArtwork';
import { useMockQuery } from '@/lib/mock-query';
import { queryKeys } from '@/lib/query-keys';
import { routePaths } from '@/lib/routes';

import TrackRow from '../components/TrackRow';
import { mockArtists, mockSongs } from '../data/mockMusic';

function ArtistDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const artist = mockArtists.find((item) => item.id === id);
  const artistData = artist
    ? { artist, songs: mockSongs.filter((song) => song.artistId === artist.id) }
    : null;
  const artistQuery = useMockQuery({
    data: artistData,
    emptyData: artist ? { artist, songs: [] } : null,
    queryKey: queryKeys.artists.detail(id ?? 'missing'),
  });

  if (artistQuery.isPending) return <MusicContentSkeleton compact />;
  if (artistQuery.isError) {
    return (
      <ErrorState
        className="min-h-[28rem] border border-border"
        description="This artist could not be loaded."
        isRetrying={artistQuery.isFetching}
        onRetry={() => void artistQuery.refetch()}
        title="Artist unavailable"
      />
    );
  }
  if (!artistQuery.data) return <NotFoundPage />;

  return (
    <section className="mx-auto max-w-6xl" aria-labelledby="artist-heading">
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-surface p-5 text-center sm:flex-row sm:text-left">
        <MediaArtwork
          alt={`${artistQuery.data.artist.name} portrait`}
          className="size-36 rounded-full sm:size-44"
          src={artistQuery.data.artist.imageUrl}
        />
        <div>
          <p className="text-sm font-semibold text-primary-light">Artist</p>
          <h1 id="artist-heading" className="mt-2 text-3xl font-bold sm:text-5xl">
            {artistQuery.data.artist.name}
          </h1>
          <p className="mt-3 text-muted">
            {artistQuery.data.artist.monthlyListeners?.toLocaleString()} monthly listeners
          </p>
        </div>
      </div>
      {artistQuery.data.songs.length > 0 ? (
        <div className="mt-6 rounded-xl border border-border bg-surface/40 p-2">
          {artistQuery.data.songs.map((song, index) => (
            <TrackRow index={index + 1} key={song.id} song={song} />
          ))}
        </div>
      ) : (
        <EmptyState
          action={<Button onClick={() => navigate(routePaths.search)}>Explore artists</Button>}
          className="mt-6 min-h-64 border border-border"
          description="Songs from this artist will appear here when available."
          icon={<Mic2 className="size-12" />}
          title="No songs available"
        />
      )}
    </section>
  );
}

export default ArtistDetailPage;
