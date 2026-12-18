import { LibraryBig } from 'lucide-react';
import { useNavigate } from 'react-router';

import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import MusicContentSkeleton from '@/components/shared/MusicContentSkeleton';
import Button from '@/components/ui/Button';
import { mockSongs } from '@/features/music/data/mockMusic';
import { mockPlaylists } from '@/features/playlists/data/mockPlaylists';
import { useProfileStore } from '@/features/profile/store/profileStore';
import { routePaths } from '@/lib/routes';
import { queryKeys } from '@/lib/query-keys';
import { useMockQuery } from '@/lib/mock-query';

import FeaturedPlaylists from '../components/home/FeaturedPlaylists';
import FeaturedTracks from '../components/home/FeaturedTracks';
import HeroBanner from '../components/home/HeroBanner';

function HomePage() {
  const navigate = useNavigate();
  const displayName = useProfileStore((state) => state.profile.displayName);
  const homeQuery = useMockQuery({
    data: {
      playlists: mockPlaylists.slice(0, 6),
      songs: mockSongs.slice(0, 6),
    },
    emptyData: { playlists: [], songs: [] },
    queryKey: queryKeys.home.featured(),
  });
  const greetingName = displayName.split(' ')[0] || 'friend';

  if (homeQuery.isPending) return <MusicContentSkeleton />;

  if (homeQuery.isError) {
    return (
      <ErrorState
        className="min-h-[28rem] border border-border"
        description="We couldn't load your music. Check your connection and try again."
        isRetrying={homeQuery.isFetching}
        onRetry={() => void homeQuery.refetch()}
      />
    );
  }

  if (homeQuery.data.playlists.length === 0 && homeQuery.data.songs.length === 0) {
    return (
      <EmptyState
        action={<Button onClick={() => navigate(routePaths.search)}>Explore music</Button>}
        className="min-h-[28rem] border border-border"
        description="New recommendations will appear here as your music library grows."
        icon={<LibraryBig className="size-12" />}
        title="Nothing to play yet"
      />
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-[96rem] gap-9 pb-2 lg:gap-11">
      <HeroBanner displayName={greetingName} onExplore={() => navigate(routePaths.search)} />
      <FeaturedPlaylists playlists={homeQuery.data.playlists} />
      <FeaturedTracks songs={homeQuery.data.songs} />
    </div>
  );
}

export default HomePage;
