import { create } from 'zustand';

interface PlayerState {
  readonly volume: number;
  readonly isRepeatEnabled: boolean;
  readonly isShuffleEnabled: boolean;
  readonly setVolume: (volume: number) => void;
  readonly toggleRepeat: () => void;
  readonly toggleShuffle: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isRepeatEnabled: false,
  isShuffleEnabled: true,
  setVolume: (volume) => set({ volume: Math.min(1, Math.max(0, volume)) }),
  toggleRepeat: () => set((state) => ({ isRepeatEnabled: !state.isRepeatEnabled })),
  toggleShuffle: () => set((state) => ({ isShuffleEnabled: !state.isShuffleEnabled })),
  volume: 0.7,
}));
