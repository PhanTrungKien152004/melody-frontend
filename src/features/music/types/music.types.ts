export interface ArtistSummary {
  readonly id: string;
  readonly name: string;
  readonly imageUrl: string;
  readonly monthlyListeners?: number;
}

export interface AlbumSummary {
  readonly id: string;
  readonly title: string;
  readonly artistId: string;
  readonly artistName: string;
  readonly artworkUrl: string;
  readonly releaseYear: number;
  readonly trackCount: number;
}

export interface SongSummary {
  readonly id: string;
  readonly title: string;
  readonly artistId: string;
  readonly artistName: string;
  readonly albumId: string;
  readonly albumTitle: string;
  readonly artworkUrl: string;
  readonly durationSeconds: number;
}
