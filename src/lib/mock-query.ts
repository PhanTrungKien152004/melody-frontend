import { useRef } from 'react';
import { useQuery, type QueryKey } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

export type MockQueryState = 'success' | 'loading' | 'error' | 'empty';

interface MockQueryOptions<T> {
  readonly queryKey: QueryKey;
  readonly data: T;
  readonly emptyData: T;
  readonly enabled?: boolean;
}

function readMockQueryState(value: string | null): MockQueryState {
  if (value === 'loading' || value === 'error' || value === 'empty') return value;
  return 'success';
}

function wait(milliseconds: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason ?? new DOMException('The mock query was aborted.', 'AbortError'));
      return;
    }

    const timeoutId = window.setTimeout(() => {
      signal.removeEventListener('abort', handleAbort);
      resolve();
    }, milliseconds);

    function handleAbort() {
      window.clearTimeout(timeoutId);
      reject(signal.reason ?? new DOMException('The mock query was aborted.', 'AbortError'));
    }

    signal.addEventListener('abort', handleAbort, { once: true });
  });
}

export function useMockQuery<T>({
  data,
  emptyData,
  enabled = true,
  queryKey,
}: MockQueryOptions<T>) {
  const [searchParams] = useSearchParams();
  const mockState = readMockQueryState(searchParams.get('mockState'));
  const errorAttempt = useRef<
    { readonly queryHash: string; readonly hasFailed: boolean } | undefined
  >(undefined);

  return useQuery({
    enabled: enabled && mockState !== 'loading',
    queryKey: [...queryKey, { mockState }],
    queryFn: async ({ queryKey: activeQueryKey, signal }) => {
      await wait(350, signal);

      const queryHash = JSON.stringify(activeQueryKey);
      const hasFailedForActiveQuery =
        errorAttempt.current?.queryHash === queryHash && errorAttempt.current.hasFailed;

      if (mockState === 'error' && !hasFailedForActiveQuery) {
        errorAttempt.current = { hasFailed: true, queryHash };
        throw new Error('Mock music data could not be loaded.');
      }

      return mockState === 'empty' ? emptyData : data;
    },
  });
}
