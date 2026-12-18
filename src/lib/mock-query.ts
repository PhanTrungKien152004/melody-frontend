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

function wait(milliseconds: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));
}

export function useMockQuery<T>({
  data,
  emptyData,
  enabled = true,
  queryKey,
}: MockQueryOptions<T>) {
  const [searchParams] = useSearchParams();
  const mockState = readMockQueryState(searchParams.get('mockState'));
  const errorAttempts = useRef(0);

  return useQuery({
    enabled: enabled && mockState !== 'loading',
    queryKey: [...queryKey, { mockState }],
    queryFn: async () => {
      await wait(350);

      if (mockState === 'error' && errorAttempts.current === 0) {
        errorAttempts.current += 1;
        throw new Error('Mock music data could not be loaded.');
      }

      return mockState === 'empty' ? emptyData : data;
    },
  });
}
