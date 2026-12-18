import { useNavigate } from 'react-router';

import { mockSongs } from '@/features/music/data/mockMusic';
import { mockPlaylists } from '@/features/playlists/data/mockPlaylists';
import { mockUserProfile } from '@/features/profile/data/mockProfile';
import { routePaths } from '@/lib/routes';

import FeaturedPlaylists from '../components/home/FeaturedPlaylists';
import FeaturedTracks from '../components/home/FeaturedTracks';
import HeroBanner from '../components/home/HeroBanner';

function HomePage() {
  const navigate = useNavigate();
  const greetingName = mockUserProfile.displayName.split(' ')[0] || 'friend';
  const featuredPlaylists = mockPlaylists.slice(0, 6);
  const featuredTracks = mockSongs.slice(0, 6);

  return (
    <div className="mx-auto grid w-full max-w-[96rem] gap-9 pb-2 lg:gap-11">
      <HeroBanner displayName={greetingName} onExplore={() => navigate(routePaths.search)} />
      <FeaturedPlaylists playlists={featuredPlaylists} />
      <FeaturedTracks songs={featuredTracks} />
    </div>
  );
}

export default HomePage;
