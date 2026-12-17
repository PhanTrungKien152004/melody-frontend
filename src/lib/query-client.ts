import { QueryClient } from '@tanstack/react-query';

import { defaultQueryCachePolicy } from './query-config';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      ...defaultQueryCachePolicy,
      retry: false,
      refetchOnMount: true,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
    },
  },
});
