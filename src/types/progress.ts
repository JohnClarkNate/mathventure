// Saved progress model. See TECHNICAL_SPEC.md §5.
import { LEVEL_ORDER, SUBJECT_IDS, type LevelId, type SubjectId } from './content'

export type LevelKey = `${SubjectId}/${LevelId}`

export function levelKey(subject: SubjectId, level: LevelId): LevelKey {
  return `${subject}/${level}`
}

export const ALL_LEVEL_KEYS: readonly LevelKey[] = SUBJECT_IDS.flatMap((s) =>
  LEVEL_ORDER.map((l) => levelKey(s, l)),
)

export interface LevelResult {
  /** Reached the end at least once. */
  completed: boolean
  /** Best first-try correct count. */
  bestCorrect: number
  /** Questions in the level when last played. */
  total: number
  stars: 0 | 1 | 2 | 3
  /** bestCorrect / total >= 80%. */
  passed: boolean
}

export const ACHIEVEMENT_IDS = [
  'first-steps',
  'perfect',
  'explorer',
  'numbers-champion',
  'counting-champion',
  'shapes-champion',
  'addition-champion',
  'star-collector',
] as const
export type AchievementId = (typeof ACHIEVEMENT_IDS)[number]

export type LessonStatus = 'seen' | 'learned'

export interface ProfileProgress {
  /** Total XP. Never goes down. */
  xp: number
  levels: Partial<Record<LevelKey, LevelResult>>
  /** Levels that already paid the 20 XP completion bonus. */
  rewardedCompletions: LevelKey[]
  /** Achievement id → ISO date earned. */
  achievements: Partial<Record<AchievementId, string>>
  /** Lessons the learner skipped ("seen") or finished ("learned"). Seen or learned lessons no longer play by themselves. */
  lessons: Partial<Record<LevelKey, LessonStatus>>
}
