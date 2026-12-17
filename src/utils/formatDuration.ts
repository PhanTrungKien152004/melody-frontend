export function formatDuration(durationInSeconds: number) {
  if (!Number.isFinite(durationInSeconds) || durationInSeconds < 0) {
    return '0:00';
  }

  const totalSeconds = Math.floor(durationInSeconds);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
