import { useState } from 'react';
import { Music2 } from 'lucide-react';

import { cn } from '@/utils/cn';

export interface MediaArtworkProps {
  readonly src: string;
  readonly alt: string;
  readonly className?: string;
  readonly imageClassName?: string;
}

function MediaArtwork({ alt, className, imageClassName, src }: MediaArtworkProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const hasError = failedSrc === src;

  return (
    <span className={cn('flex overflow-hidden bg-surface-elevated text-primary-light', className)}>
      {hasError ? (
        <span
          className="flex size-full items-center justify-center"
          role="img"
          aria-label={`${alt}. Artwork unavailable`}
          title="Artwork unavailable"
        >
          <Music2 aria-hidden="true" className="size-1/3" />
        </span>
      ) : (
        <img
          alt={alt}
          className={cn('size-full object-cover', imageClassName)}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          src={src}
        />
      )}
    </span>
  );
}

export default MediaArtwork;
