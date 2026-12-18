import { beforeEach, describe, expect, it } from 'vitest';

import { mockSongs } from '@/features/music/data/mockMusic';

import { usePlayerStore } from './playerStore';

function resetPlayerStore() {
  usePlayerStore.setState(usePlayerStore.getInitialState(), true);
}

describe('playerStore', () => {
  beforeEach(resetPlayerStore);

  it('does not add the current song or duplicate songs to the queue', () => {
    const initialQueue = usePlayerStore.getState().queue;

    usePlayerStore.getState().addToQueue(usePlayerStore.getState().currentSong);
    usePlayerStore.getState().addToQueue(initialQueue[0]);

    expect(usePlayerStore.getState().queue).toEqual(initialQueue);
  });

  it('places an existing queued song at the front when playing it next', () => {
    const selectedSong = usePlayerStore.getState().queue[2];

    usePlayerStore.getState().playNext(selectedSong);

    const queue = usePlayerStore.getState().queue;
    expect(queue[0]).toBe(selectedSong);
    expect(queue.filter((song) => song.id === selectedSong.id)).toHaveLength(1);
  });

  it('moves queue items without mutating invalid positions', () => {
    const initialQueue = usePlayerStore.getState().queue;

    usePlayerStore.getState().moveQueueItem(0, 2);
    expect(usePlayerStore.getState().queue.map((song) => song.id)).toEqual([
      initialQueue[1].id,
      initialQueue[2].id,
      initialQueue[0].id,
      ...initialQueue.slice(3).map((song) => song.id),
    ]);

    const movedQueue = usePlayerStore.getState().queue;
    usePlayerStore.getState().moveQueueItem(-1, 1);
    expect(usePlayerStore.getState().queue).toBe(movedQueue);
  });

  it('advances to the first queued song and resets playback state', () => {
    const expectedNextSong = usePlayerStore.getState().queue[0];
    usePlayerStore.setState({ playbackError: 'failed', progressSeconds: 42 });

    usePlayerStore.getState().playNextTrack();

    const state = usePlayerStore.getState();
    expect(state.currentSong).toBe(expectedNextSong);
    expect(state.queue).not.toContain(expectedNextSong);
    expect(state.isPlaying).toBe(true);
    expect(state.playbackError).toBeNull();
    expect(state.progressSeconds).toBe(0);
  });

  it('keeps state unchanged when advancing an empty queue', () => {
    usePlayerStore.setState({ queue: [] });
    const stateBefore = usePlayerStore.getState();

    usePlayerStore.getState().playNextTrack();

    expect(usePlayerStore.getState()).toBe(stateBefore);
  });

  it('removes a selected song from the queue when it starts playing', () => {
    const selectedSong = usePlayerStore.getState().queue[1];

    usePlayerStore.getState().playSong(selectedSong);

    const state = usePlayerStore.getState();
    expect(state.currentSong).toBe(selectedSong);
    expect(state.queue.some((song) => song.id === selectedSong.id)).toBe(false);
    expect(state.isPlaying).toBe(true);
  });

  it('clamps progress and volume to valid ranges', () => {
    usePlayerStore.getState().setProgress(9_999);
    usePlayerStore.getState().setVolume(-1);

    expect(usePlayerStore.getState().progressSeconds).toBe(mockSongs[0].durationSeconds);
    expect(usePlayerStore.getState().volume).toBe(0);

    usePlayerStore.getState().setProgress(-12);
    usePlayerStore.getState().setVolume(4);

    expect(usePlayerStore.getState().progressSeconds).toBe(0);
    expect(usePlayerStore.getState().volume).toBe(1);

    usePlayerStore.getState().setProgress(Number.NaN);
    usePlayerStore.getState().setVolume(Number.NaN);

    expect(usePlayerStore.getState().progressSeconds).toBe(0);
    expect(usePlayerStore.getState().volume).toBe(0);
  });
});
