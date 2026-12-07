// Lesson model: a short run of "beats" shown before a level's quiz.
// Each beat is one small step: one line from a shape character, and usually a picture.

import type { MascotShape } from '../content/mascots'
import type { TextKey } from '../i18n/en'
import type { LevelId, ObjectId, ShapeId, SubjectId } from './content'

/** A still picture shown under a beat's line. */
export type LessonPicture =
  /** A big numeral, with that many objects beside it when `object` is given. */
  | { kind: 'number'; n: number; object?: ObjectId }
  | { kind: 'group'; object: ObjectId; count: number }
  /** A row of numbers; the one at `hidden` (an index) shows as "?". */
  | { kind: 'sequence'; numbers: number[]; hidden?: number }
  /** Towers of blocks, each with its number below. */
  | { kind: 'towers'; numbers: number[] }
  | { kind: 'shape'; shape: ShapeId }
  /** Two groups with + between them, and "= total" when `showTotal` is set. */
  | { kind: 'sum'; a: number; b: number; object: ObjectId; showTotal?: boolean }

/** One answer a child can tap in a pick beat. */
export type PickOption =
  | { kind: 'number'; n: number }
  | { kind: 'group'; object: ObjectId; count: number }
  | { kind: 'tower'; n: number }
  | { kind: 'shape'; shape: ShapeId }

interface BeatBase {
  /** What the character says. Keep it to one idea, about 8 words or fewer. */
  line: TextKey
  /** Which character speaks. Defaults to the learner's own buddy. */
  speaker?: MascotShape
  picture?: LessonPicture
}

/** The character says one thing; the child taps Next. */
export interface SayBeat extends BeatBase {
  type: 'say'
}

/** A practice question with no score: wrong taps get a hint, and Next shows once it's solved. */
export interface PickBeat extends BeatBase {
  type: 'pick'
  options: PickOption[]
  /** Index of the right option. */
  answer: number
}

/** A beat the child finishes by doing something. Next shows once it's done. */
interface ActionBeatBase extends BeatBase {
  /** Replaces `line` once the child has finished, e.g. "4 apples!" */
  doneLine: TextKey
}

/** Tap each object once to count it; each gets its number. */
export interface CountAlongBeat extends ActionBeatBase {
  type: 'count-along'
  object: ObjectId
  count: number
}

/** Tap to add towers 1, 2, 3… up to `upTo`, building a staircase. */
export interface BuildBeat extends ActionBeatBase {
  type: 'build'
  upTo: number
}

/** Tap + to put two groups together, then count them all. */
export interface CombineBeat extends ActionBeatBase {
  type: 'combine'
  a: number
  b: number
  object: ObjectId
  /** Shown after the groups join: "Now count them all!" */
  countLine: TextKey
}

/** Tap each side of a shape to count its sides. */
export interface ShapeSidesBeat extends ActionBeatBase {
  type: 'shape-sides'
  shape: 'triangle' | 'square' | 'rectangle'
}

/** Start with `have` objects; tap empty spots to add more until there are `want`. */
export interface AddMoreBeat extends ActionBeatBase {
  type: 'add-more'
  object: ObjectId
  have: number
  want: number
}

export type ActionBeat = CountAlongBeat | BuildBeat | CombineBeat | ShapeSidesBeat | AddMoreBeat

export type LessonBeat = SayBeat | PickBeat | ActionBeat

export interface Lesson {
  subject: SubjectId
  level: LevelId
  beats: LessonBeat[]
}
