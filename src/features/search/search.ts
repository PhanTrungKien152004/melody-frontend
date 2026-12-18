import type { AlbumSummary, ArtistSummary, SongSummary } from '@/features/music/types/music.types';

export const searchCategories = [
  { label: 'All', value: 'all' },
  { label: 'Songs', value: 'songs' },
  { label: 'Albums', value: 'albums' },
  { label: 'Artists', value: 'artists' },
] as const;

export type SearchCategory = (typeof searchCategories)[number]['value'];
export type BrowseSearchCategory = Exclude<SearchCategory, 'all'>;

export interface SearchResults {
  readonly songs: readonly SongSummary[];
  readonly albums: readonly AlbumSummary[];
  readonly artists: readonly ArtistSummary[];
}

export type TopSearchResult =
  | { readonly kind: 'song'; readonly item: SongSummary }
  | { readonly kind: 'album'; readonly item: AlbumSummary }
  | { readonly kind: 'artist'; readonly item: ArtistSummary };

export function cleanSearchKeyword(value: string) {
  return value.trim().replace(/\s+/g, ' ');
}

export function normalizeSearchKeyword(value: string) {
  return cleanSearchKeyword(value).toLocaleLowerCase();
}

export function readSearchCategory(value: string | null): SearchCategory {
  return searchCategories.some((category) => category.value === value)
    ? (value as SearchCategory)
    : 'all';
}

export function searchMusic(
  keyword: string,
  songs: readonly SongSummary[],
  albums: readonly AlbumSummary[],
  artists: readonly ArtistSummary[],
): SearchResults {
  const normalizedKeyword = normalizeSearchKeyword(keyword);

  if (!normalizedKeyword) {
    return { albums: [], artists: [], songs: [] };
  }

  const matches = (...values: string[]) =>
    values.some((value) => normalizeSearchKeyword(value).includes(normalizedKeyword));

  return {
    songs: songs.filter((song) => matches(song.title, song.albumTitle, song.artistName)),
    albums: albums.filter((album) => matches(album.title, album.artistName)),
    artists: artists.filter((artist) => matches(artist.name)),
  };
}

export function getTopSearchResult(
  results: SearchResults,
  keyword: string,
): TopSearchResult | null {
  const normalizedKeyword = normalizeSearchKeyword(keyword);
  const song = results.songs.find((item) =>
    normalizeSearchKeyword(item.title).includes(normalizedKeyword),
  );
  const album = results.albums.find((item) =>
    normalizeSearchKeyword(item.title).includes(normalizedKeyword),
  );
  const artist = results.artists.find((item) =>
    normalizeSearchKeyword(item.name).includes(normalizedKeyword),
  );

  if (song) return { item: song, kind: 'song' };
  if (album) return { item: album, kind: 'album' };
  if (artist) return { item: artist, kind: 'artist' };
  if (results.songs[0]) return { item: results.songs[0], kind: 'song' };
  if (results.albums[0]) return { item: results.albums[0], kind: 'album' };
  if (results.artists[0]) return { item: results.artists[0], kind: 'artist' };

  return null;
}

export function getVisibleResultCount(results: SearchResults, category: SearchCategory) {
  if (category === 'songs') return results.songs.length;
  if (category === 'albums') return results.albums.length;
  if (category === 'artists') return results.artists.length;

  return results.songs.length + results.albums.length + results.artists.length;
}
