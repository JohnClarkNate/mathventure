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
    {
      // Adds rectangle and oval, contrasted with the shapes they're easily confused with.
      id: 'intermediate',
      numberRange: [0, 0],
      questions: [
        { id: 'shapes-i-1', type: 'shape-match', target: 'rectangle', cue: 'name', choices: ['square', 'rectangle', 'triangle'] },
        { id: 'shapes-i-2', type: 'shape-match', target: 'oval', cue: 'picture', choices: ['circle', 'oval', 'rectangle'] },
        {
          id: 'shapes-i-3',
          type: 'shape-sort',
          rule: 'shape',
          groups: ['circle', 'oval'],
          items: ['oval', 'circle', 'oval', 'circle', 'circle'],
        },
        {
          id: 'shapes-i-4',
          type: 'shape-match',
          target: 'oval',
          cue: 'name',
          choices: ['oval', 'circle', 'square', 'rectangle'],
        },
        {
          id: 'shapes-i-5',
          type: 'shape-sort',
          rule: 'shape',
          groups: ['square', 'rectangle'],
          items: ['rectangle', 'square', 'square', 'rectangle'],
        },
      ],
    },
    {
      // Adds star and diamond, and sorting by number of sides.
      id: 'advanced',
      numberRange: [0, 0],
      questions: [
        {
          id: 'shapes-a-1',
          type: 'shape-match',
          target: 'diamond',
          cue: 'name',
          choices: ['square', 'diamond', 'triangle', 'star'],
        },
        {
          id: 'shapes-a-2',
          type: 'shape-match',
          target: 'star',
          cue: 'picture',
          choices: ['star', 'diamond', 'triangle', 'circle'],
        },
        {
          id: 'shapes-a-3',
          type: 'shape-sort',
          rule: 'sides',
          groups: ['3', '4'],
          items: ['triangle', 'square', 'rectangle', 'triangle', 'diamond', 'triangle'],
        },
        {
          id: 'shapes-a-4',
          type: 'shape-match',
          target: 'rectangle',
          cue: 'picture',
          choices: ['square', 'rectangle', 'oval', 'diamond'],
        },
        {
          id: 'shapes-a-5',
          type: 'shape-sort',
          rule: 'sides',
          groups: ['3', '4'],
          items: ['diamond', 'triangle', 'rectangle', 'square', 'triangle'],
        },
      ],
    },
  ],
}
