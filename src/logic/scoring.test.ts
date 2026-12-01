import { describe, expect, it } from 'vitest'
import { isPassed, starsFor } from './scoring'

describe('starsFor', () => {
  it('maps a 5-question level', () => {
    expect([0, 1, 2, 3, 4, 5].map((c) => starsFor(c, 5))).toEqual([0, 0, 0, 1, 2, 3])
  })

  it('uses exact thresholds', () => {
    expect(starsFor(100, 100)).toBe(3)
    expect(starsFor(99, 100)).toBe(2)
    expect(starsFor(80, 100)).toBe(2)
    expect(starsFor(79, 100)).toBe(1)
    expect(starsFor(60, 100)).toBe(1)
    expect(starsFor(59, 100)).toBe(0)
    expect(starsFor(0, 100)).toBe(0)
  })

  it('has no rounding errors for awkward totals', () => {
    // 4/5 = 80% exactly; 3/5 = 60% exactly; 7/10 = 70%.
    expect(starsFor(4, 5)).toBe(2)
    expect(starsFor(3, 5)).toBe(1)
    expect(starsFor(7, 10)).toBe(1)
    expect(starsFor(2, 3)).toBe(1) // 66.7%
  })

  it('returns 0 for an empty level', () => {
    expect(starsFor(0, 0)).toBe(0)
  })
})

describe('isPassed', () => {
  it('needs 80%', () => {
    expect(isPassed(4, 5)).toBe(true)
    expect(isPassed(5, 5)).toBe(true)
    expect(isPassed(3, 5)).toBe(false)
    expect(isPassed(79, 100)).toBe(false)
    expect(isPassed(0, 0)).toBe(false)
  })
})
