export type QueryCachePolicy = Readonly<{
  staleTime: number;
  gcTime: number;
}>;

const SECOND_IN_MS = 1_000;
const MINUTE_IN_MS = 60 * SECOND_IN_MS;

export const defaultQueryCachePolicy = {
  staleTime: 1 * MINUTE_IN_MS,
  gcTime: 5 * MINUTE_IN_MS,
} as const satisfies QueryCachePolicy;

export const queryCachePolicies = {
  songs: {
    staleTime: 5 * MINUTE_IN_MS,
    gcTime: 15 * MINUTE_IN_MS,
  },
  albums: {
    staleTime: 10 * MINUTE_IN_MS,
    gcTime: 30 * MINUTE_IN_MS,
  },
  artists: {
    staleTime: 15 * MINUTE_IN_MS,
    gcTime: 30 * MINUTE_IN_MS,
  },
  search: {
    staleTime: 1 * MINUTE_IN_MS,
    gcTime: 5 * MINUTE_IN_MS,
  },
  playlists: {
    staleTime: 30 * SECOND_IN_MS,
    gcTime: 5 * MINUTE_IN_MS,
  },
  favorites: {
    staleTime: 30 * SECOND_IN_MS,
    gcTime: 5 * MINUTE_IN_MS,
  },
  userProfile: {
    staleTime: 5 * MINUTE_IN_MS,
    gcTime: 10 * MINUTE_IN_MS,
  },
} as const satisfies Record<string, QueryCachePolicy>;
