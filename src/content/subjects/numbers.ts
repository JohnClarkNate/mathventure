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
    {
      id: 'intermediate',
      numberRange: [1, 10],
      questions: [
        { id: 'numbers-i-1', type: 'compare', numbers: [6, 9], ask: 'bigger' },
        { id: 'numbers-i-2', type: 'missing-number', sequence: [5, 6, 7, 8], gapIndex: 1, choices: [5, 6, 7] },
        { id: 'numbers-i-3', type: 'number-match', numbers: [6, 8, 10], object: 'star' },
        { id: 'numbers-i-4', type: 'compare', numbers: [7, 4], ask: 'smaller' },
        { id: 'numbers-i-5', type: 'missing-number', sequence: [7, 8, 9, 10], gapIndex: 2, choices: [7, 9, 10] },
      ],
    },
    {
      id: 'advanced',
      numberRange: [1, 20],
      questions: [
        { id: 'numbers-a-1', type: 'missing-number', sequence: [11, 12, 13, 14, 15], gapIndex: 3, choices: [13, 14, 16] },
        { id: 'numbers-a-2', type: 'compare', numbers: [15, 12], ask: 'bigger' },
        // Counting by twos.
        { id: 'numbers-a-3', type: 'missing-number', sequence: [2, 4, 6, 8, 10], gapIndex: 2, choices: [5, 6, 7] },
        { id: 'numbers-a-4', type: 'missing-number', sequence: [17, 18, 19, 20], gapIndex: 0, choices: [16, 17, 18] },
        { id: 'numbers-a-5', type: 'compare', numbers: [19, 16], ask: 'smaller' },
      ],
    },
  ],
}
