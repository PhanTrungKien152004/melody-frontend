import { ListMusic } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';

import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import MusicContentSkeleton from '@/components/shared/MusicContentSkeleton';
import NotFoundPage from '@/components/shared/NotFoundPage';
import Button from '@/components/ui/Button';
import MediaArtwork from '@/components/ui/MediaArtwork';
import TrackRow from '@/features/music/components/TrackRow';
import { mockSongs } from '@/features/music/data/mockMusic';
import { useMockQuery } from '@/lib/mock-query';
import { queryKeys } from '@/lib/query-keys';
import { routePaths } from '@/lib/routes';

import { mockPlaylists } from '../data/mockPlaylists';

function PlaylistDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const playlist = mockPlaylists.find((item) => item.id === id);
  const playlistData = playlist
    ? {
        playlist,
        songs: playlist.songIds.flatMap((songId) => mockSongs.filter((song) => song.id === songId)),
      }
    : null;
  const playlistQuery = useMockQuery({
    data: playlistData,
    emptyData: playlist ? { playlist, songs: [] } : null,
    queryKey: queryKeys.playlists.detail(id ?? 'missing', { type: 'public' }),
  });

  if (playlistQuery.isPending) return <MusicContentSkeleton compact />;

  if (playlistQuery.isError) {
    return (
      <ErrorState
        className="min-h-[28rem] border border-border"
        description="This playlist could not be loaded."
        isRetrying={playlistQuery.isFetching}
        onRetry={() => void playlistQuery.refetch()}
        title="Playlist unavailable"
      />
    );
  }

  if (!playlistQuery.data) return <NotFoundPage />;

  return (
    <section className="mx-auto max-w-6xl" aria-labelledby="playlist-heading">
      <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-end">
        <MediaArtwork
          alt={`${playlistQuery.data.playlist.title} artwork`}
          className="size-36 rounded-xl sm:size-44"
          src={playlistQuery.data.playlist.artworkUrl}
        />
        <div>
          <p className="text-sm font-semibold text-primary-light">Playlist</p>
          <h1 id="playlist-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
            {playlistQuery.data.playlist.title}
          </h1>
          <p className="mt-3 text-muted">{playlistQuery.data.playlist.description}</p>
        </div>
      </div>
      {playlistQuery.data.songs.length > 0 ? (
        <div className="mt-6 rounded-xl border border-border bg-surface/40 p-2">
          {playlistQuery.data.songs.map((song, index) => (
            <TrackRow index={index + 1} key={song.id} song={song} />
          ))}
        </div>
      ) : (
        <EmptyState
          action={<Button onClick={() => navigate(routePaths.search)}>Find songs</Button>}
          className="mt-6 min-h-64 border border-border"
          description="Add songs to start building this playlist."
          icon={<ListMusic className="size-12" />}
          title="This playlist is empty"
        />
      )}
    </section>
  );
}

export default PlaylistDetailPage;
