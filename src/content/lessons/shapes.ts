import type { Lesson } from '../../types/lesson'

// Teaches what the Shapes Beginner quiz asks: circle, square and triangle, by picture and by name.
// Each shape character introduces its own shape.
export const shapesBeginner: Lesson = {
  subject: 'shapes',
  level: 'beginner',
  beats: [
    { type: 'say', line: 'lesson.shapes.b.1', speaker: 'circle', picture: { kind: 'shape', shape: 'circle' } },
    { type: 'shape-sides', line: 'lesson.shapes.b.2', doneLine: 'lesson.shapes.b.2done', speaker: 'square', shape: 'square' },
    {
      type: 'shape-sides',
      line: 'lesson.shapes.b.3',
      doneLine: 'lesson.shapes.b.3done',
      speaker: 'triangle',
      shape: 'triangle',
    },
    {
      type: 'pick',
      line: 'lesson.shapes.b.4',
      options: [
        { kind: 'shape', shape: 'square' },
        { kind: 'shape', shape: 'triangle' },
        { kind: 'shape', shape: 'circle' },
      ],
      answer: 1,
    },
    {
      type: 'pick',
      line: 'lesson.shapes.b.5',
      picture: { kind: 'shape', shape: 'circle' },
      options: [
        { kind: 'shape', shape: 'triangle' },
        { kind: 'shape', shape: 'square' },
        { kind: 'shape', shape: 'circle' },
      ],
      answer: 2,
    },
    { type: 'say', line: 'lesson.ready' },
  ],
}
