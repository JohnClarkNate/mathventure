// Content model. See TECHNICAL_SPEC.md §5–6.
// Questions store only their inputs; correct answers are derived in logic/answers.ts.

export const SUBJECT_IDS = ['numbers', 'counting', 'shapes', 'addition'] as const
export type SubjectId = (typeof SUBJECT_IDS)[number]

export const LEVEL_ORDER = ['beginner', 'intermediate', 'advanced'] as const
export type LevelId = (typeof LEVEL_ORDER)[number]

export const OBJECT_IDS = ['apple', 'star', 'block', 'fish', 'flower'] as const
export type ObjectId = (typeof OBJECT_IDS)[number]

export const SHAPE_IDS = ['circle', 'square', 'triangle', 'rectangle', 'oval', 'star', 'diamond'] as const
export type ShapeId = (typeof SHAPE_IDS)[number]

interface QuestionBase {
  /** Unique across all content, e.g. 'counting-b-3'. */
  id: string
}

/** Match numerals to groups of objects. */
export interface NumberMatchQ extends QuestionBase {
  type: 'number-match'
  numbers: number[]
  object: ObjectId
}

/** Fill the gap in a counting sequence. */
export interface MissingNumberQ extends QuestionBase {
  type: 'missing-number'
  sequence: number[]
  gapIndex: number
  choices: number[]
}

/** Pick the bigger or smaller of two numbers. */
export interface CompareQ extends QuestionBase {
  type: 'compare'
  numbers: [number, number]
  ask: 'bigger' | 'smaller'
}

/** Count a group of objects. */
export interface CountQ extends QuestionBase {
  type: 'count'
  object: ObjectId
  count: number
  choices: number[]
}

/** Find the target shape, cued by its picture or its name. */
export interface ShapeMatchQ extends QuestionBase {
  type: 'shape-match'
  target: ShapeId
  cue: 'picture' | 'name'
  choices: ShapeId[]
}

/** Sort shapes into groups, by shape or by number of sides. */
export interface ShapeSortQ extends QuestionBase {
  type: 'shape-sort'
  rule: 'shape' | 'sides'
  groups: string[]
  items: ShapeId[]
}

/** Add two groups of objects. */
export interface AddQ extends QuestionBase {
  type: 'add'
  a: number
  b: number
  object: ObjectId
  choices: number[]
}

/** a + ? = total, with objects. */
export interface MissingPartQ extends QuestionBase {
  type: 'missing-part'
  a: number
  total: number
  object: ObjectId
  choices: number[]
}

export type Question =
  | NumberMatchQ
  | MissingNumberQ
  | CompareQ
  | CountQ
  | ShapeMatchQ
  | ShapeSortQ
  | AddQ
  | MissingPartQ

export interface Level {
  id: LevelId
  /** Every number shown (including sums) must fall in this range. */
  numberRange: [min: number, max: number]
  questions: Question[]
}

export interface Subject {
  id: SubjectId
  levels: Level[]
}
