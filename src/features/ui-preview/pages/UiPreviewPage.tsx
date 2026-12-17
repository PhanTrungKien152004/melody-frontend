import { useState, type ReactNode } from 'react';
import {
  CirclePlay,
  Eye,
  Heart,
  Mail,
  MoreHorizontal,
  Music2,
  Pause,
  Play,
  Search,
} from 'lucide-react';

import AppLogo from '@/components/shared/AppLogo';
import EmptyState from '@/components/shared/EmptyState';
import ErrorState from '@/components/shared/ErrorState';
import SectionHeader from '@/components/shared/SectionHeader';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import FilterChip from '@/components/ui/FilterChip';
import IconButton from '@/components/ui/IconButton';
import Input from '@/components/ui/Input';
import Skeleton from '@/components/ui/Skeleton';
import AlbumCard from '@/features/music/components/AlbumCard';
import ArtistCard from '@/features/music/components/ArtistCard';
import SongCard from '@/features/music/components/SongCard';
import TrackRow from '@/features/music/components/TrackRow';
import { mockAlbums, mockArtists, mockSongs } from '@/features/music/data/mockMusic';
import type { SongSummary } from '@/features/music/types/music.types';
import PlaylistCard from '@/features/playlists/components/PlaylistCard';
import { mockPlaylists } from '@/features/playlists/data/mockPlaylists';
import { mockUserProfile } from '@/features/profile/data/mockProfile';

const filters = ['All', 'Songs', 'Albums', 'Artists', 'Playlists'] as const;

interface PreviewSectionProps {
  readonly number: string;
  readonly title: string;
  readonly children: ReactNode;
}

function PreviewSection({ children, number, title }: PreviewSectionProps) {
  return (
    <section className="border-t border-border py-8 sm:py-10" aria-labelledby={`section-${number}`}>
      <h2 className="mb-6 text-base font-bold text-foreground" id={`section-${number}`}>
        <span className="text-primary-light">{number}</span> — {title}
      </h2>
      {children}
    </section>
  );
}

function UiPreviewPage() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof filters)[number]>('All');
  const [favoriteSongIds, setFavoriteSongIds] = useState<ReadonlySet<string>>(
    () => new Set(['song-golden-hour']),
  );
  const [currentSongId, setCurrentSongId] = useState('song-midnight');

  function toggleFavorite(song: SongSummary) {
    setFavoriteSongIds((current) => {
      const next = new Set(current);

      if (next.has(song.id)) {
        next.delete(song.id);
      } else {
        next.add(song.id);
      }

      return next;
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="flex min-h-20 items-center justify-between border-b border-border">
          <AppLogo />
          <Badge variant="accent">UI Kit v1.0</Badge>
        </header>

        <PreviewSection number="01" title="Color Palette">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Primary', 'bg-primary', '#8B5CF6'],
              ['Primary Light', 'bg-primary-light', '#A78BFA'],
              ['Background', 'bg-background', '#0B0B12'],
              ['Surface', 'bg-surface', '#1C1A29'],
              ['Elevated', 'bg-surface-elevated', '#27233A'],
              ['Foreground', 'bg-foreground', '#F8FAFC'],
            ].map(([name, colorClass, value]) => (
              <div key={name}>
                <div className={`h-14 rounded-lg border border-border ${colorClass}`} />
                <p className="mt-2 text-sm font-medium text-foreground">{name}</p>
                <p className="mt-1 text-xs text-muted">{value}</p>
              </div>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection number="02" title="Buttons & Indicators">
          <div className="flex flex-wrap items-center gap-3">
            <Button leadingIcon={<CirclePlay className="size-4" />}>Play Mix</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Follow</Button>
            <Button variant="ghost">Ghost</Button>
            <Button isLoading>Loading</Button>
            <Button disabled>Disabled</Button>
            <IconButton icon={<Play className="size-4 fill-current" />} label="Play preview" />
            <IconButton icon={<Pause className="size-4 fill-current" />} label="Pause preview" />
            <IconButton icon={<Heart className="size-4 fill-current" />} isActive label="Liked" />
            <IconButton icon={<MoreHorizontal className="size-5" />} label="More options" />
            <Avatar
              alt={mockUserProfile.displayName}
              initials="MC"
              src={mockUserProfile.avatarUrl}
            />
            <Badge>12 tracks</Badge>
            <Badge variant="success">Available</Badge>
          </div>
        </PreviewSection>

        <PreviewSection number="03" title="Inputs">
          <div className="grid max-w-3xl gap-4">
            <Input
              hideLabel
              label="Search music"
              leadingIcon={<Search className="size-4" />}
              placeholder="Search songs, artists, albums..."
              type="search"
            />
            <Input
              label="Email address"
              leadingIcon={<Mail className="size-4" />}
              placeholder="you@example.com"
              type="email"
            />
            <Input
              error="Password must contain at least 8 characters."
              label="Password"
              placeholder="Enter password"
              trailingElement={<Eye aria-hidden="true" className="size-4" />}
              type="password"
            />
          </div>
        </PreviewSection>

        <PreviewSection number="04" title="Filter Chips">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <FilterChip
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                selected={selectedFilter === filter}
              >
                {filter}
              </FilterChip>
            ))}
            <FilterChip disabled>Unavailable</FilterChip>
          </div>
        </PreviewSection>

        <PreviewSection number="05" title="Music & Playlist Cards">
          <SectionHeader
            actionLabel="View all"
            className="mb-5"
            onAction={() => undefined}
            subtitle="Reusable content cards driven by typed models"
            title="Featured Playlists"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {mockPlaylists.map((playlist) => (
              <PlaylistCard
                key={playlist.id}
                onNavigate={() => undefined}
                onPlay={() => undefined}
                playlist={playlist}
              />
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            <SongCard onPlay={() => undefined} song={mockSongs[0]} />
            <SongCard isPlaying onPlay={() => undefined} song={mockSongs[2]} />
            <AlbumCard album={mockAlbums[3]} />
            <AlbumCard album={mockAlbums[4]} />
            <ArtistCard artist={mockArtists[0]} />
            <ArtistCard artist={mockArtists[1]} />
          </div>
        </PreviewSection>

        <PreviewSection number="06" title="Track List">
          <div className="hidden grid-cols-[2.5rem_minmax(12rem,1.4fr)_minmax(8rem,1fr)_auto] gap-3 px-3 pb-2 text-xs text-muted lg:grid">
            <span className="text-center">#</span>
            <span>Title</span>
            <span>Album</span>
            <span className="pr-12 text-right">Duration</span>
          </div>
          <div className="grid gap-1">
            {mockSongs.slice(0, 6).map((song, index) => (
              <TrackRow
                index={index + 1}
                isCurrent={currentSongId === song.id}
                isFavorite={favoriteSongIds.has(song.id)}
                isPlaying={currentSongId === song.id}
                key={song.id}
                onFavorite={toggleFavorite}
                onMore={() => undefined}
                onPlay={() => setCurrentSongId(song.id)}
                song={song}
              />
            ))}
          </div>
        </PreviewSection>

        <PreviewSection number="07" title="Loading Skeleton">
          <div
            className="flex max-w-2xl items-center gap-4"
            aria-label="Loading content"
            role="status"
          >
            <Skeleton className="size-14 shrink-0 rounded-lg" />
            <div className="grid flex-1 gap-3">
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="h-2.5 w-1/2" />
            </div>
            <span className="sr-only">Loading</span>
          </div>
        </PreviewSection>

        <PreviewSection number="08" title="Empty & Error States">
          <div className="grid gap-3 md:grid-cols-2">
            <EmptyState
              description="Discover your favorite music and add it to your library."
              icon={<Music2 aria-hidden="true" className="size-7" />}
              title="No songs yet"
            />
            <ErrorState onRetry={() => undefined} />
          </div>
        </PreviewSection>
      </main>
    </div>
  );
}

export default UiPreviewPage;
