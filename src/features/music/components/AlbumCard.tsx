import MediaArtwork from '@/components/ui/MediaArtwork';
import { cn } from '@/utils/cn';

import type { AlbumSummary } from '../types/music.types';

export interface AlbumCardProps {
  readonly album: AlbumSummary;
  readonly metadata?: string;
  readonly className?: string;
}

function AlbumCard({ album, className, metadata }: AlbumCardProps) {
  return (
    <article className={cn('group min-w-0 rounded-xl bg-surface p-2.5', className)}>
      <MediaArtwork
        alt={`${album.title} album artwork`}
        className="aspect-square w-full rounded-lg transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        src={album.artworkUrl}
      />
      <h3 className="mt-3 truncate font-semibold text-foreground">{album.title}</h3>
      <p className="mt-1 truncate text-sm text-muted">{album.artistName}</p>
      <p className="mt-1 truncate text-xs text-muted">
        {metadata ?? `${album.releaseYear} · ${album.trackCount} tracks`}
      </p>
    </article>
  );
}

export default AlbumCard;
