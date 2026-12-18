import { Pause, Play, Repeat2, Shuffle, SkipBack, SkipForward } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import { cn } from '@/utils/cn';

import { usePlayerStore } from '../store/playerStore';

interface PlaybackControlsProps {
  readonly compact?: boolean;
}

function PlaybackControls({ compact = false }: PlaybackControlsProps) {
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const isRepeatEnabled = usePlayerStore((state) => state.isRepeatEnabled);
  const isShuffleEnabled = usePlayerStore((state) => state.isShuffleEnabled);
  const queueLength = usePlayerStore((state) => state.queue.length);
  const playNextTrack = usePlayerStore((state) => state.playNextTrack);
  const togglePlay = usePlayerStore((state) => state.togglePlay);
  const toggleRepeat = usePlayerStore((state) => state.toggleRepeat);
  const toggleShuffle = usePlayerStore((state) => state.toggleShuffle);

  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2" aria-label="Playback controls">
      <IconButton
        className={cn('bg-transparent', isShuffleEnabled && 'text-primary-light')}
        icon={<Shuffle className="size-4" />}
        isActive={isShuffleEnabled}
        label={`${isShuffleEnabled ? 'Disable' : 'Enable'} shuffle`}
        onClick={toggleShuffle}
        size={compact ? 'sm' : 'md'}
      />
      <IconButton
        className="bg-transparent"
        disabled
        icon={<SkipBack className="size-5 fill-current" />}
        label="Previous track is not available"
        size={compact ? 'sm' : 'md'}
      />
      <IconButton
        className={cn(
          'rounded-full bg-primary text-white hover:bg-primary-hover',
          compact ? 'size-10' : 'size-14',
        )}
        icon={
          isPlaying ? (
            <Pause className="size-5 fill-current" />
          ) : (
            <Play className="ml-0.5 size-5 fill-current" />
          )
        }
        label={isPlaying ? 'Pause' : 'Play'}
        onClick={togglePlay}
      />
      <IconButton
        className="bg-transparent"
        disabled={queueLength === 0}
        icon={<SkipForward className="size-5 fill-current" />}
        label="Play next track"
        onClick={playNextTrack}
        size={compact ? 'sm' : 'md'}
      />
      <IconButton
        className={cn('bg-transparent', isRepeatEnabled && 'text-primary-light')}
        icon={<Repeat2 className="size-4" />}
        isActive={isRepeatEnabled}
        label={`${isRepeatEnabled ? 'Disable' : 'Enable'} repeat`}
        onClick={toggleRepeat}
        size={compact ? 'sm' : 'md'}
      />
    </div>
  );
}

export default PlaybackControls;
