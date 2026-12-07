import { describe, expect, it } from 'vitest'
import { emptyProgress } from '../state/storage'
import type { ProfileProgress } from '../types/progress'
import { lessonStatus, recordLesson, shouldPlayLessonFirst, startPath } from './lessons'

const played = (p: ProfileProgress): ProfileProgress => ({
  ...p,
  levels: { 'counting/beginner': { completed: true, bestCorrect: 4, total: 5, stars: 2, passed: true } },
})

describe('when a lesson plays by itself', () => {
  it('plays first on a new level that has a lesson', () => {
    expect(shouldPlayLessonFirst(emptyProgress(), 'counting', 'beginner')).toBe(true)
    expect(startPath(emptyProgress(), 'counting', 'beginner')).toBe('/learn/counting/beginner')
  })

  it('goes straight to the quiz when the level has no lesson', () => {
    expect(shouldPlayLessonFirst(emptyProgress(), 'counting', 'intermediate')).toBe(false)
    expect(startPath(emptyProgress(), 'counting', 'intermediate')).toBe('/play/counting/intermediate')
  })

  it('does not play again once skipped or finished', () => {
    const seen = recordLesson(emptyProgress(), 'counting', 'beginner', 'seen')
    const learned = recordLesson(emptyProgress(), 'counting', 'beginner', 'learned')
    expect(startPath(seen, 'counting', 'beginner')).toBe('/play/counting/beginner')
    expect(startPath(learned, 'counting', 'beginner')).toBe('/play/counting/beginner')
  })

  it("doesn't send learners who already played the level back to its lesson", () => {
    expect(shouldPlayLessonFirst(played(emptyProgress()), 'counting', 'beginner')).toBe(false)
  })

  it('keeps each level separate', () => {
    const seen = recordLesson(emptyProgress(), 'counting', 'beginner', 'seen')
    expect(shouldPlayLessonFirst(seen, 'shapes', 'beginner')).toBe(true)
  })
})

describe('recordLesson', () => {
  it('records seen and learned', () => {
    expect(lessonStatus(emptyProgress(), 'shapes', 'beginner')).toBeNull()
    const seen = recordLesson(emptyProgress(), 'shapes', 'beginner', 'seen')
    expect(lessonStatus(seen, 'shapes', 'beginner')).toBe('seen')
    expect(lessonStatus(recordLesson(seen, 'shapes', 'beginner', 'learned'), 'shapes', 'beginner')).toBe('learned')
  })

  it('never turns learned back into seen (skipping a replayed lesson)', () => {
    const learned = recordLesson(emptyProgress(), 'shapes', 'beginner', 'learned')
    expect(recordLesson(learned, 'shapes', 'beginner', 'seen')).toBe(learned)
  })

  it('returns the same object when nothing changes, and never changes the input', () => {
    const start = emptyProgress()
    const seen = recordLesson(start, 'shapes', 'beginner', 'seen')
    expect(start.lessons).toEqual({})
    expect(recordLesson(seen, 'shapes', 'beginner', 'seen')).toBe(seen)
  })
})
