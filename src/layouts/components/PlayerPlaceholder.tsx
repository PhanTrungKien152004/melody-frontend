import { Play, Repeat2, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import type { SongSummary } from '@/features/music/types/music.types';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { cn } from '@/utils/cn';

export interface PlayerPlaceholderProps {
  readonly song: SongSummary;
}

function PlayerPlaceholder({ song }: PlayerPlaceholderProps) {
  const volume = usePlayerStore((state) => state.volume);
  const isRepeatEnabled = usePlayerStore((state) => state.isRepeatEnabled);
  const isShuffleEnabled = usePlayerStore((state) => state.isShuffleEnabled);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const toggleRepeat = usePlayerStore((state) => state.toggleRepeat);
  const toggleShuffle = usePlayerStore((state) => state.toggleShuffle);

  return (
    <footer
      className="shrink-0 border-t border-border bg-surface-elevated"
      aria-label="Music player placeholder"
    >
      <div className="flex h-[var(--layout-mini-player-height)] items-center gap-3 px-3 md:hidden">
        <MediaArtwork
          alt={`${song.title} cover`}
          className="size-10 shrink-0 rounded-md"
          src={song.artworkUrl}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{song.title}</p>
          <p className="mt-0.5 truncate text-xs text-muted">{song.artistName}</p>
        </div>
        <div className="flex shrink-0 items-center">
          <IconButton
            className="bg-transparent"
            disabled
            icon={<Play className="size-5 fill-current" />}
            label="Play is not available yet"
            size="sm"
          />
          <IconButton
            className="bg-transparent"
            disabled
            icon={<SkipForward className="size-4" />}
            label="Next track is not available yet"
            size="sm"
          />
        </div>
      </div>

      <div className="hidden h-[var(--layout-player-height)] grid-cols-[minmax(0,1fr)_minmax(16rem,1fr)_minmax(0,1fr)] items-center gap-6 px-5 md:grid lg:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <MediaArtwork
            alt={`${song.title} cover`}
            className="size-12 shrink-0 rounded-lg"
            src={song.artworkUrl}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{song.title}</p>
            <p className="mt-1 truncate text-xs text-muted">{song.artistName}</p>
          </div>
        </div>

        <div className="grid min-w-0 gap-2">
          <div className="flex items-center justify-center gap-1">
            <IconButton
              className={cn('bg-transparent', isShuffleEnabled && 'text-primary-light')}
              icon={<Shuffle className="size-4" />}
              label={`${isShuffleEnabled ? 'Disable' : 'Enable'} shuffle`}
              onClick={toggleShuffle}
              size="sm"
            />
            <IconButton
              className="bg-transparent"
              disabled
              icon={<SkipBack className="size-4" />}
              label="Previous track is not available yet"
              size="sm"
            />
            <IconButton
              className="rounded-full border border-primary-light bg-primary/15 text-primary-light"
              disabled
              icon={<Play className="ml-0.5 size-4 fill-current" />}
              label="Playback is not available yet"
              size="sm"
            />
            <IconButton
              className="bg-transparent"
              disabled
              icon={<SkipForward className="size-4" />}
              label="Next track is not available yet"
              size="sm"
            />
            <IconButton
              className={cn('bg-transparent', isRepeatEnabled && 'text-primary-light')}
              icon={<Repeat2 className="size-4" />}
              label={`${isRepeatEnabled ? 'Disable' : 'Enable'} repeat`}
              onClick={toggleRepeat}
              size="sm"
            />
          </div>
          <div className="mx-auto flex w-full max-w-lg items-center gap-2" aria-hidden="true">
            <span className="h-1 w-full rounded-full bg-border" />
          </div>
        </div>

        <div className="flex min-w-0 items-center justify-end gap-2">
          <Volume2 aria-hidden="true" className="size-4 text-muted" />
          <input
            aria-label="Player volume"
            className="h-2 w-20 cursor-pointer accent-primary lg:w-28"
            max="100"
            min="0"
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
            type="range"
            value={Math.round(volume * 100)}
          />
        </div>
      </div>
    </footer>
  );
}

export default PlayerPlaceholder;
