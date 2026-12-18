import { describe, expect, it } from 'vitest';

import { mockAlbums, mockArtists, mockSongs } from '@/features/music/data/mockMusic';

import {
  cleanSearchKeyword,
  getTopSearchResult,
  getVisibleResultCount,
  readSearchCategory,
  searchMusic,
} from './search';

describe('search business logic', () => {
  it('trims and collapses keyword whitespace', () => {
    expect(cleanSearchKeyword('  night\t  drive  ')).toBe('night drive');
  });

  it('matches songs by title, album, and artist without case sensitivity', () => {
    const titleResults = searchMusic('VIOLET', mockSongs, mockAlbums, mockArtists);
    const albumResults = searchMusic('afterglow avenue', mockSongs, mockAlbums, mockArtists);
    const artistResults = searchMusic('luna vale', mockSongs, mockAlbums, mockArtists);

    expect(titleResults.songs.map((song) => song.id)).toContain('song-violet-skies');
    expect(albumResults.songs.every((song) => song.albumId === 'album-afterglow')).toBe(true);
    expect(artistResults.songs.every((song) => song.artistId === 'artist-luna-vale')).toBe(true);
  });

  it('returns no results for a blank keyword', () => {
    expect(searchMusic('  ', mockSongs, mockAlbums, mockArtists)).toEqual({
      albums: [],
      artists: [],
      songs: [],
    });
  });

  it('falls back to the all category for unsupported URL values', () => {
    expect(readSearchCategory('playlists')).toBe('all');
    expect(readSearchCategory(null)).toBe('all');
    expect(readSearchCategory('songs')).toBe('songs');
  });

  it('prefers a title match when selecting the top result', () => {
    const results = searchMusic('midnight', mockSongs, mockAlbums, mockArtists);

    expect(getTopSearchResult(results, 'midnight')).toMatchObject({
      item: { id: 'song-midnight' },
      kind: 'song',
    });
  });

  it('counts only results visible for the active category', () => {
    const results = searchMusic('luna', mockSongs, mockAlbums, mockArtists);

    expect(getVisibleResultCount(results, 'songs')).toBe(results.songs.length);
    expect(getVisibleResultCount(results, 'all')).toBe(
      results.songs.length + results.albums.length + results.artists.length,
    );
  });
});
