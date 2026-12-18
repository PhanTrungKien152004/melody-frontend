import { useEffect, useEffectEvent, useRef, type MouseEvent, type ReactNode } from 'react';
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
  const dialogRef = useRef<HTMLElement>(null);
  const closeFromEffect = useEffectEvent(onClose);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => dialogRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeFromEffect();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('hidden'));
      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, []);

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
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        {children}
      </section>
    </div>,
    document.body,
  );
}

export default PlayerOverlayShell;
