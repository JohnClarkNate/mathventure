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
    {
      id: 'intermediate',
      numberRange: [1, 10],
      questions: [
        { id: 'counting-i-1', type: 'count', object: 'apple', count: 7, choices: [6, 7, 8] },
        { id: 'counting-i-2', type: 'count', object: 'star', count: 9, choices: [8, 9, 10] },
        { id: 'counting-i-3', type: 'number-match', numbers: [4, 6, 8], object: 'fish' },
        { id: 'counting-i-4', type: 'count', object: 'block', count: 6, choices: [5, 6, 7] },
        { id: 'counting-i-5', type: 'count', object: 'flower', count: 10, choices: [8, 9, 10] },
      ],
    },
    {
      // Counts above 10 are shown in tens frames: one full frame plus ones.
      id: 'advanced',
      numberRange: [10, 20],
      questions: [
        { id: 'counting-a-1', type: 'count', object: 'apple', count: 12, choices: [11, 12, 13] },
        { id: 'counting-a-2', type: 'count', object: 'star', count: 15, choices: [14, 15, 16] },
        { id: 'counting-a-3', type: 'count', object: 'block', count: 18, choices: [17, 18, 19] },
        { id: 'counting-a-4', type: 'count', object: 'fish', count: 11, choices: [10, 11, 12] },
        { id: 'counting-a-5', type: 'count', object: 'flower', count: 20, choices: [18, 19, 20] },
      ],
    },
  ],
}
