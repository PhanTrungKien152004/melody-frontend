import { useState } from 'react';
import { UserRound } from 'lucide-react';

import { cn } from '@/utils/cn';

export interface AvatarProps {
  readonly src?: string;
  readonly alt: string;
  readonly initials?: string;
  readonly size?: 'sm' | 'md' | 'lg' | 'xl';
  readonly className?: string;
}

const sizeClasses = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-base',
  xl: 'size-20 text-xl',
} as const;

function Avatar({ alt, className, initials, size = 'md', src }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const hasImageError = failedSrc === src;

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-elevated font-semibold text-primary-light',
        sizeClasses[size],
        className,
      )}
    >
      {src && !hasImageError ? (
        <img
          alt={alt}
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
          src={src}
        />
      ) : initials ? (
        <span aria-label={alt}>{initials.slice(0, 2).toUpperCase()}</span>
      ) : (
        <UserRound aria-label={alt} className="size-1/2" />
      )}
    </span>
  );
}

export default Avatar;
