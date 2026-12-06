import type { Lesson } from '../../types/lesson'

// Teaches what the Addition Beginner quiz asks: put two groups together, and find how many more.
export const additionBeginner: Lesson = {
  subject: 'addition',
  level: 'beginner',
  beats: [
    {
      type: 'combine',
      line: 'lesson.addition.b.1',
      countLine: 'lesson.addition.b.1count',
      doneLine: 'lesson.addition.b.1done',
      a: 2,
      b: 1,
      object: 'apple',
    },
    {
      type: 'pick',
      line: 'lesson.addition.b.2',
      picture: { kind: 'sum', a: 2, b: 2, object: 'fish' },
      options: [
        { kind: 'number', n: 3 },
        { kind: 'number', n: 4 },
        { kind: 'number', n: 5 },
      ],
      answer: 1,
    },
    { type: 'add-more', line: 'lesson.addition.b.3', doneLine: 'lesson.addition.b.3done', object: 'block', have: 1, want: 3 },
    {
      type: 'pick',
      line: 'lesson.addition.b.4',
      picture: { kind: 'number', n: 2, object: 'star' },
      options: [
        { kind: 'number', n: 1 },
        { kind: 'number', n: 2 },
        { kind: 'number', n: 3 },
      ],
      answer: 0,
    },
    { type: 'say', line: 'lesson.ready' },
  ],
}
