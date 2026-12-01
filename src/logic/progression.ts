// Level unlocking (TECHNICAL_SPEC.md §7.3).
import { LEVEL_ORDER, type LevelId, type SubjectId } from '../types/content'
import { levelKey, type LevelResult, type ProfileProgress } from '../types/progress'

export function previousLevel(level: LevelId): LevelId | null {
  const i = LEVEL_ORDER.indexOf(level)
  return i > 0 ? LEVEL_ORDER[i - 1] : null
}

export function nextLevel(level: LevelId): LevelId | null {
  const i = LEVEL_ORDER.indexOf(level)
  return i >= 0 && i < LEVEL_ORDER.length - 1 ? LEVEL_ORDER[i + 1] : null
}

export function levelResult(
  progress: ProfileProgress,
  subject: SubjectId,
  level: LevelId,
): LevelResult | undefined {
  return progress.levels[levelKey(subject, level)]
}

/**
 * Beginner is always open; every other level needs the previous one passed.
 * `passed` never goes back to false, so a level can't be locked again.
 */
export function isLevelUnlocked(progress: ProfileProgress, subject: SubjectId, level: LevelId): boolean {
  const prev = previousLevel(level)
  if (prev === null) return true
  return levelResult(progress, subject, prev)?.passed === true
}

/** Total stars earned in one subject, and the most possible. */
export function subjectStars(progress: ProfileProgress, subject: SubjectId): { stars: number; max: number } {
  const stars = LEVEL_ORDER.reduce((sum, l) => sum + (levelResult(progress, subject, l)?.stars ?? 0), 0)
  return { stars, max: LEVEL_ORDER.length * 3 }
}
