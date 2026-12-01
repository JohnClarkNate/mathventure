import type { Subject } from '../../types/content'

export const numbers: Subject = {
  id: 'numbers',
  levels: [
    {
      id: 'beginner',
      numberRange: [1, 5],
      questions: [
        { id: 'numbers-b-1', type: 'number-match', numbers: [1, 2, 3], object: 'block' },
        { id: 'numbers-b-2', type: 'missing-number', sequence: [1, 2, 3, 4, 5], gapIndex: 2, choices: [2, 3, 4] },
        { id: 'numbers-b-3', type: 'compare', numbers: [2, 4], ask: 'bigger' },
        { id: 'numbers-b-4', type: 'number-match', numbers: [3, 4, 5], object: 'apple' },
        { id: 'numbers-b-5', type: 'missing-number', sequence: [2, 3, 4, 5], gapIndex: 3, choices: [3, 4, 5] },
      ],
    },
  ],
}
