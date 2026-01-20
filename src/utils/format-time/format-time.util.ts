export function formatTime(timeInSeconds: number) {
  const hours = Math.floor(timeInSeconds / 3600);
  if (hours > 0) {
    const minutes = Math.floor((timeInSeconds - hours * 3600) / 60);
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }

  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = timeInSeconds % 60;
  return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
}
