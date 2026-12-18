import { Play } from 'lucide-react';
import { Link } from 'react-router';

import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import { cn } from '@/utils/cn';

import type { PlaylistSummary } from '../types/playlist.types';

export interface PlaylistCardProps {
  readonly playlist: PlaylistSummary;
  readonly to?: string;
  readonly onPlay?: (playlist: PlaylistSummary) => void;
  readonly onNavigate?: (playlist: PlaylistSummary) => void;
  readonly className?: string;
}

function PlaylistCard({ className, onNavigate, onPlay, playlist, to }: PlaylistCardProps) {
  if (to && !onPlay) {
    return (
      <article className={cn('group min-w-0 rounded-xl bg-surface p-2.5', className)}>
        <Link className="block rounded-lg" to={to}>
          <MediaArtwork
            alt={`${playlist.title} playlist artwork`}
            className="aspect-square w-full rounded-lg transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            src={playlist.artworkUrl}
          />
          <h3 className="mt-3 truncate font-semibold text-foreground transition-colors group-hover:text-primary-light">
            {playlist.title}
          </h3>
          <p className="mt-1 truncate text-sm text-muted">{playlist.description}</p>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn('group min-w-0 rounded-xl bg-surface p-2.5', className)}>
      <div className="relative aspect-square overflow-hidden rounded-lg">
        <MediaArtwork
          alt={`${playlist.title} playlist artwork`}
          className="size-full transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
          src={playlist.artworkUrl}
        />
        {onPlay ? (
          <IconButton
            className="absolute right-3 bottom-3 rounded-full bg-primary text-white opacity-100 shadow-lg hover:bg-primary-hover sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            icon={<Play className="ml-0.5 size-5 fill-current" />}
            label={`Play ${playlist.title}`}
            onClick={() => onPlay(playlist)}
          />
        ) : null}
      </div>
      {onNavigate ? (
        <button
          className="mt-3 block max-w-full truncate text-left font-semibold text-foreground hover:text-primary-light"
          onClick={() => onNavigate(playlist)}
          type="button"
        >
          {playlist.title}
        </button>
      ) : (
        <h3 className="mt-3 truncate font-semibold text-foreground">{playlist.title}</h3>
      )}
      <p className="mt-1 truncate text-sm text-muted">{playlist.description}</p>
    </article>
  );
}

export default PlaylistCard;
