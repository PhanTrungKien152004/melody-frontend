export const routePaths = {
  home: '/',
  search: '/search',
  albumDetail: '/albums/:id',
  artistDetail: '/artists/:id',
  library: '/library',
  playlistDetail: '/playlists/:id',
  liked: '/liked',
  profile: '/profile',
  settings: '/settings',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
} as const;

export const routeBuilders = {
  albumDetail: (id: string) => `/albums/${encodeURIComponent(id)}`,
  artistDetail: (id: string) => `/artists/${encodeURIComponent(id)}`,
  playlistDetail: (id: string) => `/playlists/${encodeURIComponent(id)}`,
} as const;
