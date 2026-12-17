export interface PlaylistSummary {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly artworkUrl: string;
  readonly songIds: readonly string[];
}
