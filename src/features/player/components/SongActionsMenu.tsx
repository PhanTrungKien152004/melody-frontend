import { useEffect, useRef, useState } from 'react';
import { ListEnd, ListPlus, MoreHorizontal } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import type { SongSummary } from '@/features/music/types/music.types';

import { usePlayerStore } from '../store/playerStore';

interface SongActionsMenuProps {
  readonly song: SongSummary;
}

function SongActionsMenu({ song }: SongActionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const addToQueue = usePlayerStore((state) => state.addToQueue);
  const playNext = usePlayerStore((state) => state.playNext);

  useEffect(() => {
    if (!isOpen) return;

    containerRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function handleKeyboard(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

      const items = Array.from(
        containerRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
      );
      if (items.length === 0) return;

      event.preventDefault();
      const currentIndex = items.indexOf(document.activeElement as HTMLElement);
      const nextIndex =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? items.length - 1
            : event.key === 'ArrowDown'
              ? (currentIndex + 1) % items.length
              : (currentIndex - 1 + items.length) % items.length;
      items[nextIndex]?.focus();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyboard);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyboard);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <IconButton
        className="size-9 bg-transparent"
        icon={<MoreHorizontal className="size-4" />}
        label={`Queue actions for ${song.title}`}
        onClick={() => setIsOpen((current) => !current)}
        ref={triggerRef}
        size="sm"
      />
      {isOpen ? (
        <div
          className="absolute right-0 bottom-[calc(100%+0.35rem)] z-30 w-44 rounded-xl border border-border bg-surface p-1.5 shadow-2xl"
          role="menu"
        >
          <button
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-elevated"
            onClick={() => {
              playNext(song);
              setIsOpen(false);
              triggerRef.current?.focus();
            }}
            role="menuitem"
            type="button"
          >
            <ListEnd className="size-4 text-primary-light" /> Play next
          </button>
          <button
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-elevated"
            onClick={() => {
              addToQueue(song);
              setIsOpen(false);
              triggerRef.current?.focus();
            }}
            role="menuitem"
            type="button"
          >
            <ListPlus className="size-4 text-primary-light" /> Add to queue
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default SongActionsMenu;
