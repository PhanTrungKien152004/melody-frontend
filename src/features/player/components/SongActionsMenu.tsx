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
  const addToQueue = usePlayerStore((state) => state.addToQueue);
  const playNext = usePlayerStore((state) => state.playNext);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <IconButton
        className="size-9 bg-transparent"
        icon={<MoreHorizontal className="size-4" />}
        label={`Queue actions for ${song.title}`}
        onClick={() => setIsOpen((current) => !current)}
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
