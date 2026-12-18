import { ChevronLeft, X } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';

import PlayerOverlayShell from './PlayerOverlayShell';
import QueueContent from './QueueContent';

interface QueuePanelProps {
  readonly onClose: () => void;
}

function QueuePanel({ onClose }: QueuePanelProps) {
  return (
    <PlayerOverlayShell label="Queue panel" onClose={onClose} variant="drawer">
      <div className="flex h-full flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
          <IconButton
            className="bg-transparent md:hidden"
            icon={<ChevronLeft className="size-5" />}
            label="Close queue"
            onClick={onClose}
            size="sm"
          />
          <p className="font-semibold md:hidden">Queue</p>
          <span className="size-9 md:hidden" aria-hidden="true" />
          <p className="hidden font-semibold md:block">Playing next</p>
          <IconButton
            className="hidden bg-transparent md:inline-flex"
            icon={<X className="size-5" />}
            label="Close queue"
            onClick={onClose}
            size="sm"
          />
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          <QueueContent />
        </div>
      </div>
    </PlayerOverlayShell>
  );
}

export default QueuePanel;
