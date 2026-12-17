import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { useState } from 'react';

import IconButton from '@/components/ui/IconButton';

function readRouterHistoryIndex() {
  const state: unknown = window.history.state;

  if (typeof state !== 'object' || state === null || !('idx' in state)) {
    return null;
  }

  const index = (state as { readonly idx?: unknown }).idx;
  return typeof index === 'number' && Number.isInteger(index) ? index : null;
}

function HistoryNavigation() {
  useLocation();
  const navigate = useNavigate();
  const currentIndex = readRouterHistoryIndex();
  const [canGoForward, setCanGoForward] = useState(false);

  const canGoBack = currentIndex !== null && currentIndex > 0;

  function handleBack() {
    setCanGoForward(true);
    navigate(-1);
  }

  function handleForward() {
    setCanGoForward(false);
    navigate(1);
  }

  return (
    <div className="flex shrink-0 items-center gap-1" aria-label="Navigation history">
      <IconButton
        className="bg-transparent"
        disabled={!canGoBack}
        icon={<ChevronLeft className="size-5" />}
        label="Go back"
        onClick={handleBack}
        size="sm"
      />
      <IconButton
        className="bg-transparent"
        disabled={!canGoForward}
        icon={<ChevronRight className="size-5" />}
        label="Go forward"
        onClick={handleForward}
        size="sm"
      />
    </div>
  );
}

export default HistoryNavigation;
