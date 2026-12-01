// Achievement conditions (TECHNICAL_SPEC.md §7.5).
import { LEVEL_ORDER, SUBJECT_IDS, type SubjectId } from '../types/content'
import { ACHIEVEMENT_IDS, levelKey, type AchievementId, type ProfileProgress } from '../types/progress'

export const STAR_COLLECTOR_TARGET = 30

export function totalStars(p: ProfileProgress): number {
  return Object.values(p.levels).reduce((sum, r) => sum + (r?.stars ?? 0), 0)
}

const champion = (subject: SubjectId) => (p: ProfileProgress) =>
  LEVEL_ORDER.every((l) => p.levels[levelKey(subject, l)]?.passed === true)

const CHECKS: Record<AchievementId, (p: ProfileProgress) => boolean> = {
  'first-steps': (p) => Object.values(p.levels).some((r) => r?.completed),
  perfect: (p) => Object.values(p.levels).some((r) => r?.stars === 3),
  explorer: (p) =>
    SUBJECT_IDS.every((s) => LEVEL_ORDER.some((l) => p.levels[levelKey(s, l)]?.completed)),
  'numbers-champion': champion('numbers'),
  'counting-champion': champion('counting'),
  'shapes-champion': champion('shapes'),
  'addition-champion': champion('addition'),
  'star-collector': (p) => totalStars(p) >= STAR_COLLECTOR_TARGET,
}

/** Every achievement whose condition the progress meets. */
export function earnedAchievements(p: ProfileProgress): AchievementId[] {
  return ACHIEVEMENT_IDS.filter((id) => CHECKS[id](p))
}
