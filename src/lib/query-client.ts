import { QueryClient } from '@tanstack/react-query';

import { defaultQueryCachePolicy, getQueryRetryDelay, shouldRetryQuery } from './query-config';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      ...defaultQueryCachePolicy,
      retry: shouldRetryQuery,
      retryDelay: getQueryRetryDelay,
      refetchOnMount: true,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
    },
  },
});
