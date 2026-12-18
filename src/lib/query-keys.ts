export type SortDirection = 'asc' | 'desc';

export interface PaginationFilters {
  readonly cursor?: string;
  readonly limit?: number;
}

export interface SongListFilters extends PaginationFilters {
  readonly search?: string;
  readonly albumId?: string;
  readonly artistId?: string;
  readonly genre?: string;
  readonly sortBy?: 'title' | 'createdAt' | 'duration';
  readonly sortOrder?: SortDirection;
}

export interface AlbumListFilters extends PaginationFilters {
  readonly search?: string;
  readonly artistId?: string;
  readonly sortBy?: 'title' | 'createdAt' | 'releaseDate';
  readonly sortOrder?: SortDirection;
}

export interface ArtistListFilters extends PaginationFilters {
  readonly search?: string;
  readonly sortBy?: 'name' | 'createdAt';
  readonly sortOrder?: SortDirection;
}

export interface ArtistContentFilters extends PaginationFilters {
  readonly sortOrder?: SortDirection;
}

export interface SearchFilters extends PaginationFilters {
  readonly query: string;
  readonly type?: 'all' | 'songs' | 'albums' | 'artists' | 'playlists';
}

export interface PlaylistListFilters extends PaginationFilters {
  readonly search?: string;
  readonly sortBy?: 'name' | 'createdAt' | 'updatedAt';
  readonly sortOrder?: SortDirection;
}

export interface FavoritesFilters extends PaginationFilters {
  readonly sortBy?: 'addedAt' | 'title';
  readonly sortOrder?: SortDirection;
}

export type PlaylistViewerScope =
  Readonly<{ type: 'public' }> | Readonly<{ type: 'user'; userId: string }>;

export const queryKeys = {
  home: {
    all: ['home'] as const,
    featured: () => [...queryKeys.home.all, 'featured'] as const,
  },
  songs: {
    all: ['songs'] as const,
    lists: () => [...queryKeys.songs.all, 'list'] as const,
    list: (filters: SongListFilters) => [...queryKeys.songs.lists(), filters] as const,
    details: () => [...queryKeys.songs.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.songs.details(), id] as const,
  },
  albums: {
    all: ['albums'] as const,
    lists: () => [...queryKeys.albums.all, 'list'] as const,
    list: (filters: AlbumListFilters) => [...queryKeys.albums.lists(), filters] as const,
    details: () => [...queryKeys.albums.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.albums.details(), id] as const,
  },
  artists: {
    all: ['artists'] as const,
    lists: () => [...queryKeys.artists.all, 'list'] as const,
    list: (filters: ArtistListFilters) => [...queryKeys.artists.lists(), filters] as const,
    details: () => [...queryKeys.artists.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.artists.details(), id] as const,
    songs: (id: string, filters: ArtistContentFilters) =>
      [...queryKeys.artists.detail(id), 'songs', filters] as const,
    albums: (id: string, filters: ArtistContentFilters) =>
      [...queryKeys.artists.detail(id), 'albums', filters] as const,
  },
  search: {
    all: ['search'] as const,
    results: (filters: SearchFilters) => [...queryKeys.search.all, filters] as const,
  },
  playlists: {
    all: ['playlists'] as const,
    mine: (userId: string) => [...queryKeys.playlists.all, 'mine', userId] as const,
    mineList: (userId: string, filters: PlaylistListFilters) =>
      [...queryKeys.playlists.mine(userId), filters] as const,
    details: () => [...queryKeys.playlists.all, 'detail'] as const,
    detail: (id: string, viewerScope: PlaylistViewerScope) =>
      [...queryKeys.playlists.details(), id, viewerScope] as const,
  },
  favorites: {
    all: ['favorites'] as const,
    byUser: (userId: string) => [...queryKeys.favorites.all, userId] as const,
    list: (userId: string, filters: FavoritesFilters) =>
      [...queryKeys.favorites.byUser(userId), filters] as const,
  },
  users: {
    all: ['users'] as const,
    me: () => [...queryKeys.users.all, 'me'] as const,
  },
} as const;
