import { useEffect, useRef, useState } from 'react';
import { ListMusic, Pause, Play, SkipForward, Volume2 } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import NowPlayingView from '@/features/player/components/NowPlayingView';
import PlaybackControls from '@/features/player/components/PlaybackControls';
import PlaybackErrorNotice from '@/features/player/components/PlaybackErrorNotice';
import QueuePanel from '@/features/player/components/QueuePanel';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { formatDuration } from '@/utils/formatDuration';
import { useLocation } from 'react-router';

type PlayerView = 'now-playing' | 'queue' | null;

function PlayerPlaceholder() {
  const [activeView, setActiveView] = useState<PlayerView>(null);
  const { search } = useLocation();
  const simulatedErrorSearch = useRef<string | undefined>(undefined);
  const currentSong = usePlayerStore((state) => state.currentSong);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const progressSeconds = usePlayerStore((state) => state.progressSeconds);
  const volume = usePlayerStore((state) => state.volume);
  const queueLength = usePlayerStore((state) => state.queue.length);
  const playNextTrack = usePlayerStore((state) => state.playNextTrack);
  const reportPlaybackError = usePlayerStore((state) => state.reportPlaybackError);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  useEffect(() => {
    const shouldSimulateError = new URLSearchParams(search).get('playerError') === '1';
    if (shouldSimulateError && simulatedErrorSearch.current !== search) {
      simulatedErrorSearch.current = search;
      reportPlaybackError('This track could not be played. Please try again.');
    }
  }, [reportPlaybackError, search]);

  return (
    <>
      <footer
        className="shrink-0 border-t border-border bg-surface-elevated"
        aria-label="Music player"
      >
        <div className="flex h-[var(--layout-mini-player-height)] items-center gap-2 px-3 md:hidden">
          <button
            className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left"
            onClick={() => setActiveView('now-playing')}
            type="button"
          >
            <MediaArtwork
              alt={`${currentSong.title} cover`}
              className="size-10 shrink-0 rounded-md"
              src={currentSong.artworkUrl}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-foreground">
                {currentSong.title}
              </span>
              <span className="mt-0.5 block truncate text-xs text-muted">
                {currentSong.artistName}
              </span>
            </span>
          </button>
          <IconButton
            className="bg-transparent"
            icon={
              isPlaying ? (
                <Pause className="size-5 fill-current" />
              ) : (
                <Play className="size-5 fill-current" />
              )
            }
            label={isPlaying ? 'Pause' : 'Play'}
            onClick={togglePlay}
            size="sm"
          />
          <IconButton
            className="bg-transparent"
            disabled={queueLength === 0}
            icon={<SkipForward className="size-4 fill-current" />}
            label="Play next track"
            onClick={playNextTrack}
            size="sm"
          />
          <IconButton
            className="bg-transparent"
            icon={<ListMusic className="size-5" />}
            label={`Open queue with ${queueLength} tracks`}
            onClick={() => setActiveView('queue')}
            size="sm"
          />
        </div>

        <div className="hidden h-[var(--layout-player-height)] grid-cols-[minmax(0,1fr)_minmax(18rem,1.2fr)_minmax(0,1fr)] items-center gap-4 px-5 md:grid lg:px-6">
          <button
            className="flex min-w-0 items-center gap-3 rounded-lg text-left hover:bg-surface/40"
            onClick={() => setActiveView('now-playing')}
            type="button"
          >
            <MediaArtwork
              alt={`${currentSong.title} cover`}
              className="size-12 shrink-0 rounded-lg"
              src={currentSong.artworkUrl}
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-foreground">
                {currentSong.title}
              </span>
              <span className="mt-1 block truncate text-xs text-muted">
                {currentSong.artistName}
              </span>
            </span>
          </button>

          <div className="grid min-w-0 gap-1.5">
            <PlaybackControls compact />
            <div className="mx-auto flex w-full max-w-lg items-center gap-2 text-[0.65rem] text-muted tabular-nums">
              <span>{formatDuration(progressSeconds)}</span>
              <span className="h-1 flex-1 rounded-full bg-border" aria-hidden="true" />
              <span>{formatDuration(currentSong.durationSeconds)}</span>
            </div>
          </div>

          <div className="flex min-w-0 items-center justify-end gap-2">
            <Volume2 aria-hidden="true" className="size-4 text-muted" />
            <input
              aria-label="Player volume"
              className="h-2 w-16 cursor-pointer accent-primary lg:w-24"
              max="100"
              min="0"
              onChange={(event) => setVolume(Number(event.target.value) / 100)}
              type="range"
              value={Math.round(volume * 100)}
            />
            <IconButton
              className="bg-transparent"
              icon={<ListMusic className="size-5" />}
              label={`Open queue with ${queueLength} tracks`}
              onClick={() => setActiveView('queue')}
              size="sm"
            />
          </div>
        </div>
      </footer>

      {activeView === 'now-playing' ? (
        <NowPlayingView
          onClose={() => setActiveView(null)}
          onOpenQueue={() => setActiveView('queue')}
        />
      ) : null}
      {activeView === 'queue' ? <QueuePanel onClose={() => setActiveView(null)} /> : null}
      <PlaybackErrorNotice />
    </>
  );
}

export default PlayerPlaceholder;
