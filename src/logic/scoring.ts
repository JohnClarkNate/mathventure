// Stars and passing. Integer math only (TECHNICAL_SPEC.md §7.2).

export type Stars = 0 | 1 | 2 | 3

/** 100% → 3, 80–99% → 2, 60–79% → 1, below 60% → 0. */
export function starsFor(correct: number, total: number): Stars {
  if (total <= 0) return 0
  if (correct >= total) return 3
  if (correct * 100 >= 80 * total) return 2
  if (correct * 100 >= 60 * total) return 1
  return 0
}

/** A level is passed at 80% or more. */
export function isPassed(correct: number, total: number): boolean {
  return total > 0 && correct * 100 >= 80 * total
}
