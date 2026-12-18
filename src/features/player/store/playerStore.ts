import { create } from 'zustand';

import { mockSongs } from '@/features/music/data/mockMusic';
import type { SongSummary } from '@/features/music/types/music.types';

function clampFinite(value: number, minimum: number, maximum: number) {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, value)) : minimum;
}

interface PlayerState {
  readonly currentSong: SongSummary;
  readonly queue: readonly SongSummary[];
  readonly isPlaying: boolean;
  readonly progressSeconds: number;
  readonly playbackError: string | null;
  readonly volume: number;
  readonly isRepeatEnabled: boolean;
  readonly isShuffleEnabled: boolean;
  readonly addToQueue: (song: SongSummary) => void;
  readonly clearQueue: () => void;
  readonly moveQueueItem: (sourceIndex: number, targetIndex: number) => void;
  readonly playNext: (song: SongSummary) => void;
  readonly playNextTrack: () => void;
  readonly playSong: (song: SongSummary) => void;
  readonly removeFromQueue: (songId: string) => void;
  readonly clearPlaybackError: () => void;
  readonly reportPlaybackError: (message: string) => void;
  readonly retryPlayback: () => void;
  readonly setProgress: (progressSeconds: number) => void;
  readonly setVolume: (volume: number) => void;
  readonly togglePlay: () => void;
  readonly toggleRepeat: () => void;
  readonly toggleShuffle: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentSong: mockSongs[0],
  queue: mockSongs.slice(1, 6),
  isPlaying: false,
  progressSeconds: 0,
  playbackError: null,
  isRepeatEnabled: false,
  isShuffleEnabled: true,
  addToQueue: (song) =>
    set((state) => {
      if (song.id === state.currentSong.id || state.queue.some((item) => item.id === song.id)) {
        return state;
      }

      return { queue: [...state.queue, song] };
    }),
  clearQueue: () => set({ queue: [] }),
  clearPlaybackError: () => set({ playbackError: null }),
  moveQueueItem: (sourceIndex, targetIndex) =>
    set((state) => {
      if (
        sourceIndex === targetIndex ||
        sourceIndex < 0 ||
        targetIndex < 0 ||
        sourceIndex >= state.queue.length ||
        targetIndex >= state.queue.length
      ) {
        return state;
      }

      const queue = [...state.queue];
      const [movedSong] = queue.splice(sourceIndex, 1);
      queue.splice(targetIndex, 0, movedSong);
      return { queue };
    }),
  playNext: (song) =>
    set((state) => {
      if (song.id === state.currentSong.id) return state;

      return { queue: [song, ...state.queue.filter((item) => item.id !== song.id)] };
    }),
  playNextTrack: () =>
    set((state) => {
      const [nextSong, ...remainingQueue] = state.queue;
      if (!nextSong) return state;

      return {
        currentSong: nextSong,
        isPlaying: true,
        playbackError: null,
        progressSeconds: 0,
        queue: remainingQueue,
      };
    }),
  playSong: (song) =>
    set((state) => ({
      currentSong: song,
      isPlaying: true,
      playbackError: null,
      progressSeconds: 0,
      queue: state.queue.filter((item) => item.id !== song.id),
    })),
  removeFromQueue: (songId) =>
    set((state) => ({ queue: state.queue.filter((song) => song.id !== songId) })),
  reportPlaybackError: (message) => set({ isPlaying: false, playbackError: message }),
  retryPlayback: () => set({ isPlaying: true, playbackError: null }),
  setProgress: (progressSeconds) =>
    set((state) => ({
      progressSeconds: clampFinite(progressSeconds, 0, state.currentSong.durationSeconds),
    })),
  setVolume: (volume) => set({ volume: clampFinite(volume, 0, 1) }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  toggleRepeat: () => set((state) => ({ isRepeatEnabled: !state.isRepeatEnabled })),
  toggleShuffle: () => set((state) => ({ isShuffleEnabled: !state.isShuffleEnabled })),
  volume: 0.7,
}));
