import { describe, expect, it } from 'vitest'
import { emptyProgress } from '../state/storage'
import { LEVEL_ORDER, SUBJECT_IDS } from '../types/content'
import type { ProfileProgress } from '../types/progress'
import { applyAttempt } from './rewards'

const NOW = new Date('2026-12-02T08:00:00.000Z')
const LATER = new Date('2026-12-03T08:00:00.000Z')

const play = (p: ProfileProgress, correct: number, subject = 'counting' as const, level = 'beginner' as const, now = NOW) =>
  applyAttempt(p, subject, level, { correct, total: 5 }, now)

describe('applyAttempt: XP', () => {
  it('pays 10 per first-try correct answer plus 20 on first completion', () => {
    const out = play(emptyProgress(), 4)
    expect(out.xpGained).toBe(4 * 10 + 20)
    expect(out.progress.xp).toBe(60)
    expect(out.progress.rewardedCompletions).toEqual(['counting/beginner'])
  })

  it('pays the completion bonus even without passing', () => {
    const out = play(emptyProgress(), 1)
    expect(out.xpGained).toBe(30)
    expect(out.result).toMatchObject({ completed: true, passed: false, stars: 0 })
  })

  it('pays nothing for a replay with the same score', () => {
    const first = play(emptyProgress(), 4)
    const again = play(first.progress, 4)
    expect(again.xpGained).toBe(0)
    expect(again.progress.xp).toBe(first.progress.xp)
  })

  it('pays nothing for a worse replay', () => {
    const first = play(emptyProgress(), 5)
    const worse = play(first.progress, 2)
    expect(worse.xpGained).toBe(0)
    expect(worse.progress.xp).toBe(70)
  })

  it('pays only the improvement on a better replay', () => {
    const first = play(emptyProgress(), 3) // 30 + 20
    const better = play(first.progress, 5) // +20 only
    expect(better.xpGained).toBe(20)
    expect(better.progress.xp).toBe(70)
  })

  it('never pays more than 70 for one level, however it is replayed', () => {
    let p = emptyProgress()
    for (const score of [0, 2, 1, 4, 3, 5, 5, 2]) p = play(p, score).progress
    expect(p.xp).toBe(70)
  })

  it('is safe to apply the same attempt twice', () => {
    const once = play(emptyProgress(), 4)
    const twice = play(once.progress, 4)
    expect(twice.xpGained).toBe(0)
    expect(twice.newAchievements).toEqual([])
    expect(twice.progress).toEqual({ ...once.progress, levels: { ...once.progress.levels } })
  })

  it('does not change the input', () => {
    const p = emptyProgress()
    const copy = structuredClone(p)
    play(p, 5)
    expect(p).toEqual(copy)
  })
})

describe('applyAttempt: results and unlocking', () => {
  it('keeps the best score, stars and pass after a worse replay', () => {
    const passed = play(emptyProgress(), 4)
    const worse = play(passed.progress, 1)
    expect(worse.result).toEqual({ completed: true, bestCorrect: 4, total: 5, stars: 2, passed: true })
  })

  it('unlocks the next level on the first pass only', () => {
    const fail = play(emptyProgress(), 3)
    expect(fail.newlyUnlocked).toBeNull()
    const pass = play(fail.progress, 4)
    expect(pass.newlyUnlocked).toBe('intermediate')
    const again = play(pass.progress, 5)
    expect(again.newlyUnlocked).toBeNull()
  })

  it('reports the previous result', () => {
    const first = play(emptyProgress(), 3)
    expect(play(first.progress, 5).previous?.bestCorrect).toBe(3)
  })
})

describe('applyAttempt: achievements', () => {
  it('awards First Steps on the first completion with the date', () => {
    const out = play(emptyProgress(), 0)
    expect(out.newAchievements).toEqual(['first-steps'])
    expect(out.progress.achievements['first-steps']).toBe(NOW.toISOString())
  })

  it('awards Perfect for 3 stars', () => {
    expect(play(emptyProgress(), 5).newAchievements).toContain('perfect')
  })

  it('never removes or re-dates a badge', () => {
    const perfect = play(emptyProgress(), 5)
    const later = play(perfect.progress, 0, 'counting', 'beginner', LATER)
    expect(later.progress.achievements.perfect).toBe(NOW.toISOString())
    expect(later.progress.achievements['first-steps']).toBe(NOW.toISOString())
  })

  it('awards Explorer after one level in every subject', () => {
    let p = emptyProgress()
    let last
    for (const s of SUBJECT_IDS) {
      last = applyAttempt(p, s, 'beginner', { correct: 0, total: 5 }, NOW)
      p = last.progress
    }
    expect(last?.newAchievements).toContain('explorer')
  })

  it('awards a Champion badge after passing all 3 levels of a subject', () => {
    let p = emptyProgress()
    let last
    for (const l of LEVEL_ORDER) {
      last = applyAttempt(p, 'shapes', l, { correct: 4, total: 5 }, NOW)
      p = last.progress
    }
    expect(last?.newAchievements).toContain('shapes-champion')
    expect(p.achievements['numbers-champion']).toBeUndefined()
  })

  it('awards Star Collector at 30 stars', () => {
    let p = emptyProgress()
    const earnedAt: string[] = []
    for (const s of SUBJECT_IDS) {
      for (const l of LEVEL_ORDER) {
        const out = applyAttempt(p, s, l, { correct: 5, total: 5 }, NOW)
        if (out.newAchievements.includes('star-collector')) earnedAt.push(`${s}/${l}`)
        p = out.progress
      }
    }
    // 3 stars per level: the 10th level (numbers ×3, counting ×3, shapes ×3, then addition) reaches 30.
    expect(earnedAt).toEqual(['addition/beginner'])
    expect(p.xp).toBe(12 * 70)
  })
})
