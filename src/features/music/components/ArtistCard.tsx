import MediaArtwork from '@/components/ui/MediaArtwork';
import { cn } from '@/utils/cn';

import type { ArtistSummary } from '../types/music.types';

export interface ArtistCardProps {
  readonly artist: ArtistSummary;
  readonly metadata?: string;
  readonly className?: string;
}

function formatListeners(value: number) {
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(
    value,
  );
}

function ArtistCard({ artist, className, metadata }: ArtistCardProps) {
  const displayMetadata =
    metadata ??
    (artist.monthlyListeners
      ? `${formatListeners(artist.monthlyListeners)} monthly listeners`
      : 'Artist');

  return (
    <article className={cn('group min-w-0 rounded-xl bg-surface p-3 text-center', className)}>
      <MediaArtwork
        alt={`${artist.name} artist portrait`}
        className="mx-auto aspect-square w-full rounded-full transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        src={artist.imageUrl}
      />
      <h3 className="mt-3 truncate font-semibold text-foreground">{artist.name}</h3>
      <p className="mt-1 truncate text-xs text-muted">{displayMetadata}</p>
    </article>
  );
}

export default ArtistCard;
