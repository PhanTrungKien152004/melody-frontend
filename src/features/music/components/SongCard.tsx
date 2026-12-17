import { Pause, Play } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import { cn } from '@/utils/cn';

import type { SongSummary } from '../types/music.types';

export interface SongCardProps {
  readonly song: SongSummary;
  readonly isPlaying?: boolean;
  readonly onPlay?: (song: SongSummary) => void;
  readonly className?: string;
}

function SongCard({ className, isPlaying = false, onPlay, song }: SongCardProps) {
  return (
    <article className={cn('group min-w-0 rounded-xl bg-surface p-2.5', className)}>
      <div className="relative aspect-square overflow-hidden rounded-lg">
        <MediaArtwork
          alt={`${song.title} cover artwork`}
          className="size-full transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
          src={song.artworkUrl}
        />
        {onPlay ? (
          <IconButton
            className="absolute right-3 bottom-3 rounded-full bg-primary text-white opacity-100 shadow-lg hover:bg-primary-hover sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            icon={
              isPlaying ? (
                <Pause className="size-5 fill-current" />
              ) : (
                <Play className="ml-0.5 size-5 fill-current" />
              )
            }
            isActive={isPlaying}
            label={isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
            onClick={() => onPlay(song)}
          />
        ) : null}
      </div>
      <h3 className="mt-3 truncate font-semibold text-foreground">{song.title}</h3>
      <p className="mt-1 truncate text-sm text-muted">{song.artistName}</p>
    </article>
  );
}

export default SongCard;
