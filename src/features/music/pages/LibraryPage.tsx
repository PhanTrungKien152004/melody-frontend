import { FolderHeart } from 'lucide-react';
import { useNavigate } from 'react-router';

import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import MusicContentSkeleton from '@/components/shared/MusicContentSkeleton';
import Button from '@/components/ui/Button';
import PlaylistCard from '@/features/playlists/components/PlaylistCard';
import { mockPlaylists } from '@/features/playlists/data/mockPlaylists';
import type { PlaylistSummary } from '@/features/playlists/types/playlist.types';
import { useMockQuery } from '@/lib/mock-query';
import { queryKeys } from '@/lib/query-keys';
import { routeBuilders, routePaths } from '@/lib/routes';

function LibraryPage() {
  const navigate = useNavigate();
  const libraryQuery = useMockQuery<readonly PlaylistSummary[]>({
    data: mockPlaylists,
    emptyData: [],
    queryKey: queryKeys.playlists.mineList('user-demo-maya', {}),
  });

  if (libraryQuery.isPending) return <MusicContentSkeleton compact />;

  if (libraryQuery.isError) {
    return (
      <ErrorState
        className="min-h-[28rem] border border-border"
        description="Your saved music could not be loaded."
        isRetrying={libraryQuery.isFetching}
        onRetry={() => void libraryQuery.refetch()}
        title="Library unavailable"
      />
    );
  }

  return (
    <section className="mx-auto max-w-6xl" aria-labelledby="library-heading">
      <h1 id="library-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
        Library
      </h1>
      {libraryQuery.data.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {libraryQuery.data.map((playlist) => (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              to={routeBuilders.playlistDetail(playlist.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          action={<Button onClick={() => navigate(routePaths.search)}>Explore music</Button>}
          className="mt-6 min-h-[28rem] border border-border"
          description="Explore and save music to see it here."
          icon={<FolderHeart className="size-12" />}
          title="Your library is empty"
        />
      )}
    </section>
  );
}

export default LibraryPage;
