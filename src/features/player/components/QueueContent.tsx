import { AudioLines, Trash2 } from 'lucide-react';

import Button from '@/components/ui/Button';
import MediaArtwork from '@/components/ui/MediaArtwork';

import { usePlayerStore } from '../store/playerStore';
import QueueTrackRow from './QueueTrackRow';

interface QueueContentProps {
  readonly className?: string;
}

function QueueContent({ className }: QueueContentProps) {
  const currentSong = usePlayerStore((state) => state.currentSong);
  const queue = usePlayerStore((state) => state.queue);
  const clearQueue = usePlayerStore((state) => state.clearQueue);
  const moveQueueItem = usePlayerStore((state) => state.moveQueueItem);
  const playNext = usePlayerStore((state) => state.playNext);
  const removeFromQueue = usePlayerStore((state) => state.removeFromQueue);

  return (
    <div className={className}>
      <h2 className="text-2xl font-bold">Queue</h2>
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-primary/50 bg-primary/10 p-3">
        <AudioLines aria-hidden="true" className="size-5 shrink-0 text-primary-light" />
        <MediaArtwork
          alt={`${currentSong.title} cover`}
          className="size-12 shrink-0 rounded-lg"
          src={currentSong.artworkUrl}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{currentSong.title}</p>
          <p className="mt-0.5 truncate text-xs text-muted">{currentSong.artistName}</p>
        </div>
        <span className="text-xs font-medium text-primary-light">Now playing</span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold">Up next</h3>
          <p className="mt-0.5 text-xs text-muted">{queue.length} tracks</p>
        </div>
        <Button
          disabled={queue.length === 0}
          leadingIcon={<Trash2 className="size-4" />}
          onClick={clearQueue}
          size="sm"
          variant="outline"
        >
          Clear queue
        </Button>
      </div>

      {queue.length > 0 ? (
        <div className="mt-3 grid gap-2">
          {queue.map((song, index) => (
            <QueueTrackRow
              key={song.id}
              index={index}
              onMove={moveQueueItem}
              onPlayNext={playNext}
              onRemove={removeFromQueue}
              queueLength={queue.length}
              song={song}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-border px-5 py-10 text-center">
          <AudioLines className="mx-auto size-8 text-primary-light" />
          <p className="mt-3 font-semibold">Your queue is empty</p>
          <p className="mt-1 text-sm text-muted">Use a track menu to add more music.</p>
        </div>
      )}
    </div>
  );
}

export default QueueContent;
