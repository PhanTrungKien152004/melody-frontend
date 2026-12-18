import { useState } from 'react';
import { CheckCircle2, ChevronRight, Pencil, Settings } from 'lucide-react';
import { Link } from 'react-router';

import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import MediaArtwork from '@/components/ui/MediaArtwork';
import PlaylistCard from '@/features/playlists/components/PlaylistCard';
import { mockPlaylists } from '@/features/playlists/data/mockPlaylists';
import { routeBuilders, routePaths } from '@/lib/routes';

import EditProfileModal from '../components/EditProfileModal';
import { useProfileStore } from '../store/profileStore';

const profilePlaylists = mockPlaylists.slice(0, 3);

function ProfilePage() {
  const profile = useProfileStore((state) => state.profile);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  return (
    <section className="mx-auto max-w-6xl pb-4" aria-labelledby="profile-heading">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-36 opacity-60"
          aria-hidden="true"
        >
          <svg className="size-full" preserveAspectRatio="none" viewBox="0 0 1000 160">
            <path
              d="M0 88 C120 12 190 150 320 72 S520 12 640 82 S830 145 1000 48"
              fill="none"
              stroke="rgb(139 92 246)"
              strokeWidth="2"
            />
            <path
              d="M0 105 C130 28 210 160 340 86 S540 25 670 94 S850 155 1000 68"
              fill="none"
              stroke="rgb(124 58 237)"
              strokeWidth="1.5"
            />
            <path
              d="M0 68 C120 0 205 126 330 56 S530 0 650 65 S835 124 1000 32"
              fill="none"
              stroke="rgb(168 85 247)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="relative flex flex-col items-center gap-5 pt-4 text-center sm:flex-row sm:text-left lg:pt-8">
          <Avatar
            className="size-28 border-4 border-primary/40 shadow-xl sm:size-32"
            alt={profile.displayName}
            initials={profile.displayName}
            src={profile.avatarUrl}
          />
          <div className="min-w-0 flex-1">
            <h1
              className="truncate text-3xl font-bold tracking-tight sm:text-4xl"
              id="profile-heading"
            >
              {profile.displayName}
            </h1>
            <p className="mt-1 truncate text-muted">{profile.email}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button
              leadingIcon={<Pencil className="size-4" />}
              onClick={() => setIsEditing(true)}
              size="sm"
            >
              Edit profile
            </Button>
            <Link
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground hover:border-primary-light hover:bg-surface-elevated"
              to={routePaths.settings}
            >
              <Settings className="size-4" /> Settings
            </Link>
          </div>
        </div>
      </div>

      {showSaved ? (
        <p
          className="mt-4 flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
          role="status"
        >
          <CheckCircle2 className="size-4" /> Profile updated successfully.
        </p>
      ) : null}

      <div className="mt-7 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">My playlists</h2>
        <Link
          className="text-sm font-semibold text-primary-light hover:text-foreground"
          to={routePaths.library}
        >
          View library
        </Link>
      </div>

      <div className="mt-4 grid gap-2 sm:hidden">
        {profilePlaylists.map((playlist) => (
          <Link
            className="flex items-center gap-3 rounded-xl bg-surface p-2.5 transition-colors hover:bg-surface-elevated"
            key={playlist.id}
            to={routeBuilders.playlistDetail(playlist.id)}
          >
            <MediaArtwork
              alt={`${playlist.title} artwork`}
              className="size-14 shrink-0 rounded-lg"
              src={playlist.artworkUrl}
            />
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold">{playlist.title}</h3>
              <p className="mt-0.5 truncate text-xs text-muted">{playlist.description}</p>
            </div>
            <ChevronRight className="size-4 shrink-0 text-muted" />
          </Link>
        ))}
      </div>

      <div className="mt-4 hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-3">
        {profilePlaylists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            to={routeBuilders.playlistDetail(playlist.id)}
          />
        ))}
      </div>

      {isEditing ? (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditing(false)}
          onSave={(updates) => {
            updateProfile(updates);
            setIsEditing(false);
            setShowSaved(true);
          }}
        />
      ) : null}
    </section>
  );
}

export default ProfilePage;
