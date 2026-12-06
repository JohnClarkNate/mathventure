// Merging a finished attempt into saved progress (TECHNICAL_SPEC.md §7.4).
// No value can go down, and no reward is paid twice.
import type { LevelId, SubjectId } from '../types/content'
import { levelKey, type AchievementId, type LevelResult, type ProfileProgress } from '../types/progress'
import { earnedAchievements } from './achievements'
import { isLevelUnlocked, nextLevel } from './progression'
import { isPassed, starsFor, type Stars } from './scoring'

export const XP_PER_CORRECT = 10
export const XP_FOR_COMPLETION = 20

export interface Attempt {
  /** First-try correct answers. */
  correct: number
  total: number
}

export interface AttemptOutcome {
  progress: ProfileProgress
  result: LevelResult
  /** The previous saved result, if any. */
  previous: LevelResult | undefined
  xpGained: number
  newAchievements: AchievementId[]
  newlyUnlocked: LevelId | null
}

export function applyAttempt(
  prev: ProfileProgress,
  subject: SubjectId,
  level: LevelId,
  attempt: Attempt,
  now: Date,
): AttemptOutcome {
  const key = levelKey(subject, level)
  const previous = prev.levels[key]
  const total = attempt.total
  const correct = Math.max(0, Math.min(attempt.correct, total))

  // 1. Merge the result. Nothing goes down.
  const oldBest = Math.min(previous?.bestCorrect ?? 0, total)
  const bestCorrect = Math.max(oldBest, correct)
  const result: LevelResult = {
    completed: true,
    bestCorrect,
    total,
    stars: Math.max(previous?.stars ?? 0, starsFor(bestCorrect, total)) as Stars,
    passed: previous?.passed === true || isPassed(bestCorrect, total),
  }

  // 2. Correct-answer XP: each question slot pays once, when the best score rises.
  const answerXp = XP_PER_CORRECT * (bestCorrect - oldBest)

  // 3. Completion XP: once per level, ever.
  const firstCompletion = !prev.rewardedCompletions.includes(key)
  const completionXp = firstCompletion ? XP_FOR_COMPLETION : 0
  const xpGained = answerXp + completionXp

  const progress: ProfileProgress = {
    xp: prev.xp + xpGained,
    levels: { ...prev.levels, [key]: result },
    rewardedCompletions: firstCompletion ? [...prev.rewardedCompletions, key] : prev.rewardedCompletions,
    achievements: { ...prev.achievements },
    lessons: { ...prev.lessons },
  }

  // 5. Achievements: add new ones with today's date; never remove or re-date.
  const newAchievements = earnedAchievements(progress).filter((id) => !prev.achievements[id])
  for (const id of newAchievements) progress.achievements[id] = now.toISOString()

  // 6. Did this attempt open the next level?
  const next = nextLevel(level)
  const newlyUnlocked =
    next && !isLevelUnlocked(prev, subject, next) && isLevelUnlocked(progress, subject, next) ? next : null

  return { progress, result, previous, xpGained, newAchievements, newlyUnlocked }
}
