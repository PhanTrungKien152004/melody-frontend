export const routePaths = {
  home: '/',
  search: '/search',
  albumDetail: '/albums/:id',
  artistDetail: '/artists/:id',
  library: '/library',
  playlistDetail: '/playlists/:id',
  liked: '/liked',
  profile: '/profile',
  login: '/login',
  register: '/register',
} as const;

export const routeBuilders = {
  playlistDetail: (id: string) => `/playlists/${encodeURIComponent(id)}`,
} as const;
