import type { Subject } from '../../types/content'

export const addition: Subject = {
  id: 'addition',
  levels: [
    {
      id: 'beginner',
      numberRange: [1, 5],
      questions: [
        { id: 'addition-b-1', type: 'add', a: 1, b: 1, object: 'apple', choices: [1, 2, 3] },
        { id: 'addition-b-2', type: 'add', a: 2, b: 1, object: 'star', choices: [2, 3, 4] },
        { id: 'addition-b-3', type: 'add', a: 2, b: 2, object: 'fish', choices: [3, 4, 5] },
        { id: 'addition-b-4', type: 'missing-part', a: 1, total: 3, object: 'block', choices: [1, 2, 3] },
        { id: 'addition-b-5', type: 'add', a: 3, b: 2, object: 'flower', choices: [3, 4, 5] },
      ],
    },
    {
      id: 'intermediate',
      numberRange: [1, 10],
      questions: [
        { id: 'addition-i-1', type: 'add', a: 4, b: 3, object: 'apple', choices: [6, 7, 8] },
        { id: 'addition-i-2', type: 'add', a: 5, b: 2, object: 'star', choices: [7, 8, 6] },
        { id: 'addition-i-3', type: 'missing-part', a: 3, total: 6, object: 'block', choices: [2, 3, 4] },
        { id: 'addition-i-4', type: 'add', a: 6, b: 4, object: 'fish', choices: [9, 10, 8] },
        { id: 'addition-i-5', type: 'missing-part', a: 5, total: 8, object: 'flower', choices: [3, 4, 2] },
      ],
    },
    {
      // Sums up to 20. Each part is at most 10 so it can be shown as one group.
      id: 'advanced',
      numberRange: [1, 20],
      questions: [
        { id: 'addition-a-1', type: 'add', a: 8, b: 5, object: 'apple', choices: [12, 13, 14] },
        { id: 'addition-a-2', type: 'add', a: 9, b: 6, object: 'star', choices: [14, 15, 16] },
        { id: 'addition-a-3', type: 'missing-part', a: 7, total: 12, object: 'block', choices: [4, 5, 6] },
        { id: 'addition-a-4', type: 'add', a: 10, b: 7, object: 'block', choices: [16, 17, 18] },
        { id: 'addition-a-5', type: 'missing-part', a: 9, total: 15, object: 'fish', choices: [5, 6, 7] },
      ],
    },
  ],
}
