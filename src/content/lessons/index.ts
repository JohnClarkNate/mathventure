import type { LevelId, SubjectId } from '../../types/content'
import type { Lesson } from '../../types/lesson'
import { additionBeginner } from './addition'
import { countingBeginner } from './counting'
import { numbersBeginner } from './numbers'
import { shapesBeginner } from './shapes'

/** Lessons written so far: the Beginner level of each subject. */
export const LESSONS: readonly Lesson[] = [numbersBeginner, countingBeginner, shapesBeginner, additionBeginner]

/** A level's lesson, or undefined if it has none. */
export function getLesson(subject: SubjectId, level: LevelId): Lesson | undefined {
  return LESSONS.find((l) => l.subject === subject && l.level === level)
}
