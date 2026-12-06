import type { Lesson } from '../../types/lesson'

// Teaches what the Counting Beginner quiz asks: count up to 5, and the last number says how many.
export const countingBeginner: Lesson = {
  subject: 'counting',
  level: 'beginner',
  beats: [
    { type: 'count-along', line: 'lesson.counting.b.1', doneLine: 'lesson.counting.b.1done', object: 'apple', count: 4 },
    { type: 'count-along', line: 'lesson.counting.b.2', doneLine: 'lesson.counting.b.2done', object: 'fish', count: 5 },
    {
      type: 'pick',
      line: 'lesson.counting.b.3',
      picture: { kind: 'group', object: 'star', count: 3 },
      options: [
        { kind: 'number', n: 2 },
        { kind: 'number', n: 3 },
        { kind: 'number', n: 4 },
      ],
      answer: 1,
    },
    {
      type: 'pick',
      line: 'lesson.counting.b.4',
      options: [
        { kind: 'group', object: 'flower', count: 5 },
        { kind: 'group', object: 'flower', count: 4 },
      ],
      answer: 0,
    },
    { type: 'say', line: 'lesson.ready' },
  ],
}
