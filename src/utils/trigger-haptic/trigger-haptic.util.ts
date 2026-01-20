export function triggerHaptic(pattern: number | number[]) {
  if (typeof window !== "undefined" && window.navigator.vibrate) {
    window.navigator.vibrate(pattern);
  }
}
