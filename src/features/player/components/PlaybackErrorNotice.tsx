import { CircleAlert, X } from 'lucide-react';

import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';

import { usePlayerStore } from '../store/playerStore';

function PlaybackErrorNotice() {
  const playbackError = usePlayerStore((state) => state.playbackError);
  const clearPlaybackError = usePlayerStore((state) => state.clearPlaybackError);
  const retryPlayback = usePlayerStore((state) => state.retryPlayback);

  if (!playbackError) return null;

  return (
    <div
      className="fixed right-3 bottom-[calc(var(--layout-mini-player-height)+var(--layout-mobile-navigation-height)+1rem)] z-40 flex max-w-[calc(100vw-1.5rem)] items-start gap-3 rounded-xl border border-danger/40 bg-surface p-4 shadow-2xl md:right-5 md:bottom-[calc(var(--layout-player-height)+1rem)]"
      role="alert"
    >
      <CircleAlert className="mt-0.5 size-5 shrink-0 text-danger" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">Playback failed</p>
        <p className="mt-1 text-sm text-muted">{playbackError}</p>
        <Button className="mt-3" onClick={retryPlayback} size="sm" variant="outline">
          Try again
        </Button>
      </div>
      <IconButton
        className="size-8 bg-transparent"
        icon={<X className="size-4" />}
        label="Dismiss playback error"
        onClick={clearPlaybackError}
        size="sm"
      />
    </div>
  );
}

export default PlaybackErrorNotice;
