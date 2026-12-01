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
  ],
}
