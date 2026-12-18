import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router';

import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import MusicContentSkeleton from '@/components/shared/MusicContentSkeleton';
import Button from '@/components/ui/Button';
import TrackRow from '@/features/music/components/TrackRow';
import { mockSongs } from '@/features/music/data/mockMusic';
import { useMockQuery } from '@/lib/mock-query';
import { queryKeys } from '@/lib/query-keys';
import { routePaths } from '@/lib/routes';

function LikedSongsPage() {
  const navigate = useNavigate();
  const favoritesQuery = useMockQuery({
    data: mockSongs.slice(0, 5),
    emptyData: [],
    queryKey: queryKeys.favorites.list('user-demo-maya', {}),
  });

  if (favoritesQuery.isPending) return <MusicContentSkeleton compact />;

  if (favoritesQuery.isError) {
    return (
      <ErrorState
        className="min-h-[28rem] border border-border"
        description="Your liked songs could not be loaded."
        isRetrying={favoritesQuery.isFetching}
        onRetry={() => void favoritesQuery.refetch()}
        title="Liked songs unavailable"
      />
    );
  }

  return (
    <section className="mx-auto max-w-6xl" aria-labelledby="liked-heading">
      <h1 id="liked-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
        Liked songs
      </h1>
      {favoritesQuery.data.length > 0 ? (
        <div className="mt-6 rounded-xl border border-border bg-surface/40 p-2">
          {favoritesQuery.data.map((song, index) => (
            <TrackRow index={index + 1} isFavorite key={song.id} song={song} />
          ))}
        </div>
      ) : (
        <EmptyState
          action={<Button onClick={() => navigate(routePaths.search)}>Find songs</Button>}
          className="mt-6 min-h-[28rem] border border-border"
          description="Tap the heart on any song to add it here."
          icon={<Heart className="size-12" />}
          title="No liked songs yet"
        />
      )}
    </section>
  );
}

export default LikedSongsPage;
