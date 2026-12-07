// When lessons play, and what a learner has done with them.
import { getLesson } from '../content/lessons'
import type { LevelId, SubjectId } from '../types/content'
import { levelKey, type LessonStatus, type ProfileProgress } from '../types/progress'

export function lessonStatus(progress: ProfileProgress, subject: SubjectId, level: LevelId): LessonStatus | null {
  return progress.lessons[levelKey(subject, level)] ?? null
}

/**
 * A level's lesson plays by itself the first time: when the level has a lesson,
 * the learner has never skipped or finished it, and hasn't played the level yet
 * (so learners who played before lessons existed aren't sent back to one).
 */
export function shouldPlayLessonFirst(progress: ProfileProgress, subject: SubjectId, level: LevelId): boolean {
  if (!getLesson(subject, level)) return false
  if (lessonStatus(progress, subject, level)) return false
  return !progress.levels[levelKey(subject, level)]?.completed
}

/** Where "Play" goes: the lesson first when it should play by itself, otherwise the quiz. */
export function startPath(progress: ProfileProgress, subject: SubjectId, level: LevelId): string {
  return shouldPlayLessonFirst(progress, subject, level) ? `/learn/${subject}/${level}` : `/play/${subject}/${level}`
}

/** Records a skipped ("seen") or finished ("learned") lesson. Learned is never turned back into seen. */
export function recordLesson(
  progress: ProfileProgress,
  subject: SubjectId,
  level: LevelId,
  status: LessonStatus,
): ProfileProgress {
  const key = levelKey(subject, level)
  const current = progress.lessons[key]
  if (current === status || current === 'learned') return progress
  return { ...progress, lessons: { ...progress.lessons, [key]: status } }
}
