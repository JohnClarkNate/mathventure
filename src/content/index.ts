import type { Level, LevelId, Subject, SubjectId } from '../types/content'
import { addition } from './subjects/addition'
import { counting } from './subjects/counting'
import { numbers } from './subjects/numbers'
import { shapes } from './subjects/shapes'

export const SUBJECTS: Record<SubjectId, Subject> = { numbers, counting, shapes, addition }

/** A level's content, or undefined if it isn't written yet. */
export function getLevel(subject: SubjectId, level: LevelId): Level | undefined {
  return SUBJECTS[subject].levels.find((l) => l.id === level)
}
