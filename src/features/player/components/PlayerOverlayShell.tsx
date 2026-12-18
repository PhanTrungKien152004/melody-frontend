import { useEffect, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/utils/cn';

interface PlayerOverlayShellProps {
  readonly children: ReactNode;
  readonly label: string;
  readonly onClose: () => void;
  readonly variant?: 'centered' | 'drawer';
}

function PlayerOverlayShell({
  children,
  label,
  onClose,
  variant = 'centered',
}: PlayerOverlayShellProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex bg-black/75 backdrop-blur-md md:p-5"
      onMouseDown={handleBackdropClick}
    >
      <section
        aria-label={label}
        aria-modal="true"
        className={cn(
          'h-full w-full overflow-hidden border-border bg-background shadow-2xl md:border',
          variant === 'centered'
            ? 'md:mx-auto md:max-w-6xl md:rounded-2xl'
            : 'md:ml-auto md:max-w-lg md:rounded-2xl',
        )}
        role="dialog"
      >
        {children}
      </section>
    </div>,
    document.body,
  );
}

export default PlayerOverlayShell;
