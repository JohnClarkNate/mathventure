import type { Lesson } from '../../types/lesson'

// Teaches what the Numbers Beginner quiz asks: numbers match amounts, go in order, and compare.
export const numbersBeginner: Lesson = {
  subject: 'numbers',
  level: 'beginner',
  beats: [
    { type: 'say', line: 'lesson.numbers.b.1', picture: { kind: 'number', n: 3, object: 'block' } },
    { type: 'build', line: 'lesson.numbers.b.2', doneLine: 'lesson.numbers.b.2done', upTo: 5 },
    {
      type: 'pick',
      line: 'lesson.numbers.b.3',
      options: [
        { kind: 'group', object: 'apple', count: 2 },
        { kind: 'group', object: 'apple', count: 3 },
        { kind: 'group', object: 'apple', count: 5 },
      ],
      answer: 1,
    },
    {
      type: 'pick',
      line: 'lesson.numbers.b.4',
      picture: { kind: 'sequence', numbers: [1, 2, 3, 4, 5], hidden: 3 },
      options: [
        { kind: 'number', n: 3 },
        { kind: 'number', n: 4 },
        { kind: 'number', n: 5 },
      ],
      answer: 1,
    },
    { type: 'say', line: 'lesson.numbers.b.5', picture: { kind: 'towers', numbers: [2, 4] } },
    {
      type: 'pick',
      line: 'lesson.numbers.b.6',
      options: [
        { kind: 'tower', n: 5 },
        { kind: 'tower', n: 3 },
      ],
      answer: 0,
    },
    { type: 'say', line: 'lesson.ready' },
  ],
}
