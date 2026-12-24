/** Scales every number in a stat ("30s → 2–3s") by the animation progress, 0 to 1. */
export function countText(text: string, progress: number) {
  return text.replace(/\d+/g, (n) => String(Math.round(Number(n) * progress)))
}
