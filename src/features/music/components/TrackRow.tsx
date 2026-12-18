import { Heart, MoreHorizontal, Pause, Play, Volume2 } from 'lucide-react';
import type { ReactNode } from 'react';

import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import { cn } from '@/utils/cn';
import { formatDuration } from '@/utils/formatDuration';

import type { SongSummary } from '../types/music.types';

export interface TrackRowProps {
  readonly song: SongSummary;
  readonly index: number;
  readonly isFavorite?: boolean;
  readonly isCurrent?: boolean;
  readonly isPlaying?: boolean;
  readonly showAlbum?: boolean;
  readonly onPlay?: (song: SongSummary) => void;
  readonly onFavorite?: (song: SongSummary) => void;
  readonly onMore?: (song: SongSummary) => void;
  readonly trailingActions?: ReactNode;
  readonly className?: string;
}

function TrackRow({
  className,
  index,
  isCurrent = false,
  isFavorite = false,
  isPlaying = false,
  onFavorite,
  onMore,
  onPlay,
  showAlbum = true,
  song,
  trailingActions,
}: TrackRowProps) {
  return (
    <div
      className={cn(
        'group grid min-h-16 grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-surface sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-3 sm:px-3 lg:grid-cols-[2.5rem_minmax(12rem,1.4fr)_minmax(8rem,1fr)_auto]',
        isCurrent && 'bg-primary/10',
        className,
      )}
    >
      <div className="flex items-center justify-center text-sm text-muted">
        {onPlay ? (
          <button
            aria-label={isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
            className="flex size-9 items-center justify-center rounded-full hover:text-foreground"
            onClick={() => onPlay(song)}
            type="button"
          >
            <span className={cn('group-hover:hidden', isCurrent && 'text-primary-light')}>
              {isCurrent ? <Volume2 aria-hidden="true" className="size-4" /> : index}
            </span>
            {isPlaying ? (
              <Pause aria-hidden="true" className="hidden size-4 fill-current group-hover:block" />
            ) : (
              <Play aria-hidden="true" className="hidden size-4 fill-current group-hover:block" />
            )}
          </button>
        ) : isCurrent ? (
          <Volume2 aria-label="Current track" className="size-4 text-primary-light" />
        ) : (
          index
        )}
      </div>

      <div className="flex min-w-0 items-center gap-3">
        <MediaArtwork
          alt={`${song.title} cover`}
          className="size-11 shrink-0 rounded-md"
          src={song.artworkUrl}
        />
        <div className="min-w-0">
          <p
            className={cn(
              'truncate text-sm font-semibold text-foreground',
              isCurrent && 'text-primary-light',
            )}
          >
            {song.title}
          </p>
          <p className="mt-1 truncate text-xs text-muted">{song.artistName}</p>
        </div>
      </div>

      {showAlbum ? (
        <p className="hidden truncate text-sm text-muted lg:block">{song.albumTitle}</p>
      ) : (
        <span className="hidden lg:block" />
      )}

      <div className="flex items-center justify-end gap-0 sm:gap-1">
        {onFavorite ? (
          <IconButton
            className="size-9 bg-transparent"
            icon={<Heart className={cn('size-4', isFavorite && 'fill-current')} />}
            isActive={isFavorite}
            label={
              isFavorite ? `Remove ${song.title} from favorites` : `Add ${song.title} to favorites`
            }
            onClick={() => onFavorite(song)}
            size="sm"
          />
        ) : null}
        <span className="w-11 text-right text-xs text-muted tabular-nums sm:text-sm">
          {formatDuration(song.durationSeconds)}
        </span>
        {trailingActions}
        {onMore ? (
          <IconButton
            className="hidden size-9 bg-transparent sm:inline-flex"
            icon={<MoreHorizontal className="size-4" />}
            label={`More actions for ${song.title}`}
            onClick={() => onMore(song)}
            size="sm"
          />
        ) : null}
      </div>
    </div>
  );
}

export default TrackRow;
