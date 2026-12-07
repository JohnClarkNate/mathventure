import { describe, expect, it } from 'vitest'
import type { LevelResult, ProfileProgress } from '../types/progress'
import { isLevelUnlocked, nextLevel, previousLevel, subjectStars } from './progression'

const result = (bestCorrect: number, passed: boolean, stars: LevelResult['stars']): LevelResult => ({
  completed: true,
  bestCorrect,
  total: 5,
  stars,
  passed,
})

const progress = (levels: ProfileProgress['levels']): ProfileProgress => ({
  xp: 0,
  levels,
  rewardedCompletions: [],
  achievements: {},
  lessons: {},
})

describe('level order', () => {
  it('knows previous and next levels', () => {
    expect(previousLevel('beginner')).toBeNull()
    expect(previousLevel('advanced')).toBe('intermediate')
    expect(nextLevel('beginner')).toBe('intermediate')
    expect(nextLevel('advanced')).toBeNull()
  })
})

describe('isLevelUnlocked', () => {
  it('always unlocks beginner', () => {
    expect(isLevelUnlocked(progress({}), 'shapes', 'beginner')).toBe(true)
  })

  it('locks a level until the previous one is passed', () => {
    const p = progress({ 'shapes/beginner': result(3, false, 1) })
    expect(isLevelUnlocked(p, 'shapes', 'intermediate')).toBe(false)
    expect(isLevelUnlocked(p, 'shapes', 'advanced')).toBe(false)
  })

  it('unlocks the next level after a pass', () => {
    const p = progress({ 'shapes/beginner': result(4, true, 2) })
    expect(isLevelUnlocked(p, 'shapes', 'intermediate')).toBe(true)
    expect(isLevelUnlocked(p, 'shapes', 'advanced')).toBe(false)
  })

  it('keeps subjects separate', () => {
    const p = progress({ 'shapes/beginner': result(5, true, 3) })
    expect(isLevelUnlocked(p, 'counting', 'intermediate')).toBe(false)
  })
})

describe('subjectStars', () => {
  it('adds stars across levels', () => {
    const p = progress({ 'numbers/beginner': result(5, true, 3), 'numbers/intermediate': result(4, true, 2) })
    expect(subjectStars(p, 'numbers')).toEqual({ stars: 5, max: 9 })
    expect(subjectStars(p, 'addition')).toEqual({ stars: 0, max: 9 })
  })
})
