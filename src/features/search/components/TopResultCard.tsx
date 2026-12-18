import { Disc3, Music2, UserRound } from 'lucide-react';
import { Link } from 'react-router';

import MediaArtwork from '@/components/ui/MediaArtwork';
import { routeBuilders } from '@/lib/routes';

import type { TopSearchResult } from '../search';

interface TopResultCardProps {
  readonly result: TopSearchResult;
}

function TopResultCard({ result }: TopResultCardProps) {
  const details =
    result.kind === 'song'
      ? {
          imageUrl: result.item.artworkUrl,
          kindLabel: 'Song',
          metadata: `${result.item.artistName} · ${result.item.albumTitle}`,
          name: result.item.title,
          to: null,
        }
      : result.kind === 'album'
        ? {
            imageUrl: result.item.artworkUrl,
            kindLabel: 'Album',
            metadata: `${result.item.artistName} · ${result.item.releaseYear}`,
            name: result.item.title,
            to: routeBuilders.albumDetail(result.item.id),
          }
        : {
            imageUrl: result.item.imageUrl,
            kindLabel: 'Artist',
            metadata: 'Artist',
            name: result.item.name,
            to: routeBuilders.artistDetail(result.item.id),
          };

  const KindIcon = result.kind === 'song' ? Music2 : result.kind === 'album' ? Disc3 : UserRound;
  const content = (
    <div className="flex min-w-0 items-center gap-4 sm:items-end xl:block">
      <MediaArtwork
        alt={`${details.name} artwork`}
        className="size-28 shrink-0 rounded-lg shadow-xl sm:size-36 xl:size-44"
        src={details.imageUrl}
      />
      <div className="min-w-0 xl:mt-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/45 px-3 py-1 text-xs font-semibold text-primary-light">
          <KindIcon aria-hidden="true" className="size-3.5" />
          {details.kindLabel}
        </span>
        <h3 className="mt-3 truncate text-2xl font-bold text-foreground sm:text-3xl">
          {details.name}
        </h3>
        <p className="mt-2 truncate text-sm text-muted">{details.metadata}</p>
      </div>
    </div>
  );

  return (
    <article className="h-full rounded-xl border border-border bg-gradient-to-br from-primary/25 via-surface to-surface p-4 sm:p-5">
      {details.to ? (
        <Link className="group block rounded-lg" to={details.to}>
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
}

export default TopResultCard;
