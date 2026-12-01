import type { Subject } from '../../types/content'

export const shapes: Subject = {
  id: 'shapes',
  levels: [
    {
      id: 'beginner',
      numberRange: [0, 0],
      questions: [
        { id: 'shapes-b-1', type: 'shape-match', target: 'circle', cue: 'picture', choices: ['circle', 'square', 'triangle'] },
        { id: 'shapes-b-2', type: 'shape-match', target: 'triangle', cue: 'name', choices: ['square', 'triangle', 'circle'] },
        {
          id: 'shapes-b-3',
          type: 'shape-sort',
          rule: 'shape',
          groups: ['circle', 'square'],
          items: ['circle', 'square', 'square', 'circle'],
        },
        { id: 'shapes-b-4', type: 'shape-match', target: 'square', cue: 'name', choices: ['triangle', 'circle', 'square'] },
        { id: 'shapes-b-5', type: 'shape-match', target: 'triangle', cue: 'picture', choices: ['triangle', 'square', 'circle'] },
      ],
    },
  ],
}
