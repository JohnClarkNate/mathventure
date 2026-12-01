/** Deterministic shuffle: the same items and seed always give the same order. */
export function shuffle<T>(items: readonly T[], seed: number): T[] {
  const out = [...items]
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1
  const next = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** A number from a string, for seeding a shuffle per question. */
export function hashString(text: string): number {
  let h = 0
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0
  return Math.abs(h)
}
