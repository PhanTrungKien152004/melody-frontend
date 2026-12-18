import MediaArtwork from '@/components/ui/MediaArtwork';
import { cn } from '@/utils/cn';
import { Link } from 'react-router';

import type { AlbumSummary } from '../types/music.types';

export interface AlbumCardProps {
  readonly album: AlbumSummary;
  readonly to?: string;
  readonly metadata?: string;
  readonly className?: string;
}

function AlbumCard({ album, className, metadata, to }: AlbumCardProps) {
  const content = (
    <>
      <MediaArtwork
        alt={`${album.title} album artwork`}
        className="aspect-square w-full rounded-lg transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        src={album.artworkUrl}
      />
      <h3 className="mt-3 truncate font-semibold text-foreground transition-colors group-hover:text-primary-light">
        {album.title}
      </h3>
      <p className="mt-1 truncate text-sm text-muted">{album.artistName}</p>
      <p className="mt-1 truncate text-xs text-muted">
        {metadata ?? `${album.releaseYear} · ${album.trackCount} tracks`}
      </p>
    </>
  );

  return (
    <article className={cn('group min-w-0 rounded-xl bg-surface p-2.5', className)}>
      {to ? (
        <Link className="block rounded-lg" to={to}>
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
}

export default AlbumCard;
