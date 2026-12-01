import type { Subject } from '../../types/content'

export const counting: Subject = {
  id: 'counting',
  levels: [
    {
      id: 'beginner',
      numberRange: [1, 5],
      questions: [
        { id: 'counting-b-1', type: 'count', object: 'apple', count: 3, choices: [2, 3, 4] },
        { id: 'counting-b-2', type: 'count', object: 'fish', count: 5, choices: [4, 5, 3] },
        { id: 'counting-b-3', type: 'number-match', numbers: [1, 3, 5], object: 'flower' },
        { id: 'counting-b-4', type: 'count', object: 'star', count: 2, choices: [1, 2, 3] },
        { id: 'counting-b-5', type: 'count', object: 'block', count: 4, choices: [3, 4, 5] },
      ],
    },
  ],
}
