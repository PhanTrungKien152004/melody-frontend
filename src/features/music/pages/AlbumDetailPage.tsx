import { Disc3 } from 'lucide-react';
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
import { mockAlbums, mockSongs } from '../data/mockMusic';

function AlbumDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const album = mockAlbums.find((item) => item.id === id);
  const albumData = album
    ? { album, songs: mockSongs.filter((song) => song.albumId === album.id) }
    : null;
  const albumQuery = useMockQuery({
    data: albumData,
    emptyData: album ? { album, songs: [] } : null,
    queryKey: queryKeys.albums.detail(id ?? 'missing'),
  });

  if (albumQuery.isPending) return <MusicContentSkeleton compact />;
  if (albumQuery.isError)
    return (
      <ErrorState
        className="min-h-[28rem] border border-border"
        description="This album could not be loaded."
        isRetrying={albumQuery.isFetching}
        onRetry={() => void albumQuery.refetch()}
        title="Album unavailable"
      />
    );
  if (!albumQuery.data) return <NotFoundPage />;

  return (
    <section className="mx-auto max-w-6xl" aria-labelledby="album-heading">
      <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-end">
        <MediaArtwork
          alt={`${albumQuery.data.album.title} cover`}
          className="size-36 rounded-xl sm:size-44"
          src={albumQuery.data.album.artworkUrl}
        />
        <div>
          <p className="text-sm font-semibold text-primary-light">
            Album · {albumQuery.data.album.releaseYear}
          </p>
          <h1 id="album-heading" className="mt-2 text-3xl font-bold sm:text-5xl">
            {albumQuery.data.album.title}
          </h1>
          <p className="mt-3 text-muted">{albumQuery.data.album.artistName}</p>
        </div>
      </div>
      {albumQuery.data.songs.length > 0 ? (
        <div className="mt-6 rounded-xl border border-border bg-surface/40 p-2">
          {albumQuery.data.songs.map((song, index) => (
            <TrackRow index={index + 1} key={song.id} song={song} />
          ))}
        </div>
      ) : (
        <EmptyState
          action={<Button onClick={() => navigate(routePaths.search)}>Explore music</Button>}
          className="mt-6 min-h-64 border border-border"
          description="Tracks will appear here when they are available."
          icon={<Disc3 className="size-12" />}
          title="No tracks in this album"
        />
      )}
    </section>
  );
}

export default AlbumDetailPage;
