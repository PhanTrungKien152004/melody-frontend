import type { PlaylistSummary } from '../types/playlist.types';

export const mockPlaylists = [
  {
    id: 'playlist-chill-vibes',
    title: 'Chill Vibes',
    description: 'Relax and unwind',
    artworkUrl: '/images/demo/afterglow.svg',
    songIds: ['song-golden-hour', 'song-soft-focus', 'song-driftwood'],
  },
  {
    id: 'playlist-lofi-study',
    title: 'Lo-fi Study',
    description: 'Focus and relax',
    artworkUrl: '/images/demo/warm-static.svg',
    songIds: ['song-tape-hiss', 'song-silver-thread', 'song-slow-signal'],
  },
  {
    id: 'playlist-night-drive',
    title: 'Night Drive',
    description: 'Neon tracks for late roads',
    artworkUrl: '/images/demo/midnight-radio.svg',
    songIds: ['song-midnight', 'song-city-lights', 'song-deep-blue'],
  },
  {
    id: 'playlist-mood-booster',
    title: 'Mood Booster',
    description: 'Bright sounds for brighter days',
    artworkUrl: '/images/demo/sunroom.svg',
    songIds: ['song-citrus-light', 'song-open-windows', 'song-violet-skies'],
  },
  {
    id: 'playlist-moonlit',
    title: 'Moonlit',
    description: 'Soft songs under quiet skies',
    artworkUrl: '/images/demo/paper-moons.svg',
    songIds: ['song-orbiting', 'song-until-morning', 'song-stay-awhile'],
  },
  {
    id: 'playlist-tidal-flow',
    title: 'Tidal Flow',
    description: 'Ambient waves and deep focus',
    artworkUrl: '/images/demo/tidal-memory.svg',
    songIds: ['song-low-tide', 'song-driftwood', 'song-deep-blue'],
  },
] as const satisfies readonly PlaylistSummary[];
