import { Repeat2, Shuffle, Volume2 } from 'lucide-react';

import Switch from '@/components/ui/Switch';
import { usePlayerStore } from '@/features/player/store/playerStore';

interface SettingRowProps {
  readonly title: string;
  readonly description: string;
  readonly icon: typeof Repeat2;
  readonly checked: boolean;
  readonly onChange: () => void;
}

function SettingRow({ checked, description, icon: Icon, onChange, title }: SettingRowProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary-light">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{description}</p>
      </div>
      <Switch checked={checked} label={`${title} playback`} onCheckedChange={onChange} />
    </div>
  );
}

function PlaybackSettingsPanel() {
  const volume = usePlayerStore((state) => state.volume);
  const isRepeatEnabled = usePlayerStore((state) => state.isRepeatEnabled);
  const isShuffleEnabled = usePlayerStore((state) => state.isShuffleEnabled);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const toggleRepeat = usePlayerStore((state) => state.toggleRepeat);
  const toggleShuffle = usePlayerStore((state) => state.toggleShuffle);

  return (
    <section
      className="rounded-2xl border border-border bg-surface p-4 sm:p-5"
      aria-labelledby="playback-settings-heading"
    >
      <h2 className="text-lg font-bold" id="playback-settings-heading">
        Playback
      </h2>
      <div className="mt-2 divide-y divide-border">
        <SettingRow
          checked={isRepeatEnabled}
          description="Automatically repeat the current track"
          icon={Repeat2}
          onChange={toggleRepeat}
          title="Repeat"
        />
        <SettingRow
          checked={isShuffleEnabled}
          description="Play tracks in a random order"
          icon={Shuffle}
          onChange={toggleShuffle}
          title="Shuffle"
        />
      </div>
      <div className="mt-2 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-4">
          <label className="font-semibold" htmlFor="settings-volume">
            Volume
          </label>
          <output className="text-sm text-muted tabular-nums" htmlFor="settings-volume">
            {Math.round(volume * 100)}%
          </output>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Volume2 className="size-5 shrink-0 text-muted" />
          <input
            aria-label="Player volume"
            className="h-2 w-full cursor-pointer accent-primary"
            id="settings-volume"
            max="100"
            min="0"
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
            type="range"
            value={Math.round(volume * 100)}
          />
        </div>
      </div>
    </section>
  );
}

export default PlaybackSettingsPanel;
