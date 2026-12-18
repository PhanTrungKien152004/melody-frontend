import { ArrowDown, ArrowUp, GripVertical, ListEnd, Trash2 } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import MediaArtwork from '@/components/ui/MediaArtwork';
import type { SongSummary } from '@/features/music/types/music.types';
import { formatDuration } from '@/utils/formatDuration';

interface QueueTrackRowProps {
  readonly index: number;
  readonly queueLength: number;
  readonly song: SongSummary;
  readonly onMove: (sourceIndex: number, targetIndex: number) => void;
  readonly onPlayNext: (song: SongSummary) => void;
  readonly onRemove: (songId: string) => void;
}

function QueueTrackRow({
  index,
  onMove,
  onPlayNext,
  onRemove,
  queueLength,
  song,
}: QueueTrackRowProps) {
  return (
    <div
      className="group flex items-center gap-2 rounded-xl border border-transparent bg-surface-elevated/55 p-2 transition-colors hover:border-border hover:bg-surface-elevated"
      draggable
      onDragOver={(event) => event.preventDefault()}
      onDragStart={(event) => event.dataTransfer.setData('text/plain', String(index))}
      onDrop={(event) => {
        event.preventDefault();
        onMove(Number(event.dataTransfer.getData('text/plain')), index);
      }}
    >
      <GripVertical aria-hidden="true" className="size-4 shrink-0 cursor-grab text-muted" />
      <MediaArtwork
        alt={`${song.title} cover`}
        className="size-12 shrink-0 rounded-lg"
        src={song.artworkUrl}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{song.title}</p>
        <p className="mt-0.5 truncate text-xs text-muted">{song.artistName}</p>
      </div>
      <span className="hidden text-xs text-muted tabular-nums sm:block">
        {formatDuration(song.durationSeconds)}
      </span>
      <div className="flex items-center">
        <IconButton
          className="size-8 bg-transparent"
          disabled={index === 0}
          icon={<ArrowUp className="size-3.5" />}
          label={`Move ${song.title} up`}
          onClick={() => onMove(index, index - 1)}
          size="sm"
        />
        <IconButton
          className="size-8 bg-transparent"
          disabled={index === queueLength - 1}
          icon={<ArrowDown className="size-3.5" />}
          label={`Move ${song.title} down`}
          onClick={() => onMove(index, index + 1)}
          size="sm"
        />
        <IconButton
          className="size-8 bg-transparent"
          disabled={index === 0}
          icon={<ListEnd className="size-3.5" />}
          label={`Play ${song.title} next`}
          onClick={() => onPlayNext(song)}
          size="sm"
        />
        <IconButton
          className="size-8 bg-transparent hover:text-danger"
          icon={<Trash2 className="size-3.5" />}
          label={`Remove ${song.title} from queue`}
          onClick={() => onRemove(song.id)}
          size="sm"
        />
      </div>
    </div>
  );
}

export default QueueTrackRow;
