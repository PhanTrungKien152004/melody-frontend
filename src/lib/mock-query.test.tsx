import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import { useMockQuery } from './mock-query';

interface QueryProbeProps {
  readonly queryId: string;
}

function QueryProbe({ queryId }: QueryProbeProps) {
  const query = useMockQuery({
    data: `data-${queryId}`,
    emptyData: 'empty',
    queryKey: ['probe', queryId],
  });

  return (
    <div>
      <output aria-label="query status">{query.status}</output>
      <output aria-label="query data">{query.data ?? 'none'}</output>
      <button onClick={() => void query.refetch()} type="button">
        Retry
      </button>
    </div>
  );
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { gcTime: Number.POSITIVE_INFINITY, retry: false },
    },
  });
}

function renderProbe(queryId = 'first') {
  const queryClient = createQueryClient();
  const view = render(
    <MemoryRouter initialEntries={['/?mockState=error']}>
      <QueryClientProvider client={queryClient}>
        <QueryProbe queryId={queryId} />
      </QueryClientProvider>
    </MemoryRouter>,
  );

  return { queryClient, ...view };
}

describe('useMockQuery', () => {
  it('fails once per query key and succeeds when that key is retried', async () => {
    const { queryClient, rerender } = renderProbe();

    await waitFor(() => expect(screen.getByLabelText('query status')).toHaveTextContent('error'));

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    await waitFor(() =>
      expect(screen.getByLabelText('query data')).toHaveTextContent('data-first'),
    );

    rerender(
      <MemoryRouter initialEntries={['/?mockState=error']}>
        <QueryClientProvider client={queryClient}>
          <QueryProbe queryId="second" />
        </QueryClientProvider>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByLabelText('query status')).toHaveTextContent('error'));
  });

  it('clears the pending delay when the observer unmounts', () => {
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');
    const { unmount } = renderProbe();

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
