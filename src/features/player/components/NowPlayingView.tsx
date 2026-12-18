import { ChevronDown, Heart, ListMusic, X } from 'lucide-react';

import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import { formatDuration } from '@/utils/formatDuration';

import { usePlayerStore } from '../store/playerStore';
import PlaybackControls from './PlaybackControls';
import PlayerOverlayShell from './PlayerOverlayShell';
import QueueContent from './QueueContent';

interface NowPlayingViewProps {
  readonly onClose: () => void;
  readonly onOpenQueue: () => void;
}

function NowPlayingView({ onClose, onOpenQueue }: NowPlayingViewProps) {
  const currentSong = usePlayerStore((state) => state.currentSong);
  const progressSeconds = usePlayerStore((state) => state.progressSeconds);
  const setProgress = usePlayerStore((state) => state.setProgress);

  return (
    <PlayerOverlayShell label="Now playing" onClose={onClose}>
      <div className="flex h-full flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4 sm:px-6">
          <IconButton
            className="bg-transparent md:hidden"
            icon={<ChevronDown className="size-5" />}
            label="Close now playing"
            onClick={onClose}
            size="sm"
          />
          <p className="font-semibold">Now Playing</p>
          <IconButton
            className="bg-transparent"
            icon={<X className="size-5" />}
            label="Close now playing"
            onClick={onClose}
            size="sm"
          />
        </header>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(22rem,0.95fr)]">
          <div className="flex min-h-0 flex-col overflow-y-auto p-5 sm:p-8 lg:justify-center">
            <div className="mx-auto w-full max-w-xl">
              <MediaArtwork
                alt={`${currentSong.title} cover`}
                className="mx-auto aspect-square w-full rounded-2xl shadow-2xl lg:max-w-md"
                src={currentSong.artworkUrl}
              />
              <div className="mt-6 flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <h1 className="truncate text-2xl font-bold sm:text-3xl">{currentSong.title}</h1>
                  <p className="mt-1 truncate text-muted">
                    {currentSong.artistName} · {currentSong.albumTitle}
                  </p>
                </div>
                <IconButton
                  className="bg-transparent text-primary-light"
                  disabled
                  icon={<Heart className="size-6" />}
                  label="Favorites are not available"
                />
              </div>

              <div className="mt-6">
                <input
                  aria-label="Track progress"
                  className="h-2 w-full cursor-pointer accent-primary"
                  max={currentSong.durationSeconds}
                  min="0"
                  onChange={(event) => setProgress(Number(event.target.value))}
                  type="range"
                  value={Math.round(progressSeconds)}
                />
                <div className="mt-1 flex justify-between text-xs text-muted tabular-nums">
                  <span>{formatDuration(progressSeconds)}</span>
                  <span>{formatDuration(currentSong.durationSeconds)}</span>
                </div>
              </div>

              <div className="mt-5">
                <PlaybackControls />
              </div>
              <Button
                className="mx-auto mt-5 lg:hidden"
                leadingIcon={<ListMusic className="size-4" />}
                onClick={onOpenQueue}
                size="sm"
                variant="outline"
              >
                Queue
              </Button>
            </div>
          </div>

          <aside
            className="hidden min-h-0 overflow-y-auto border-l border-border bg-surface/40 p-6 lg:block"
            aria-label="Up next queue"
          >
            <QueueContent />
          </aside>
        </div>
      </div>
    </PlayerOverlayShell>
  );
}

export default NowPlayingView;
