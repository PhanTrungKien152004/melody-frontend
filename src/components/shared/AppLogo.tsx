import { AudioWaveform } from 'lucide-react';

import { cn } from '@/utils/cn';

export interface AppLogoProps {
  readonly compact?: boolean;
  readonly className?: string;
}

function AppLogo({ className, compact = false }: AppLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-foreground', className)}>
      <AudioWaveform aria-hidden="true" className="size-6 text-primary-light" strokeWidth={2.25} />
      {compact ? (
        <span className="sr-only">Melody</span>
      ) : (
        <span className="text-2xl font-bold">Melody</span>
      )}
    </span>
  );
}

export default AppLogo;
