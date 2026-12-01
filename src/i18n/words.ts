import type { ObjectId, ShapeId } from '../types/content'
import type { TextKey } from './en'
import type { TextVars } from './translate'

type T = (key: TextKey, vars?: TextVars) => string

const OBJECT_KEYS: Record<ObjectId, { one: TextKey; other: TextKey }> = {
  apple: { one: 'object.apple.one', other: 'object.apple.other' },
  star: { one: 'object.star.one', other: 'object.star.other' },
  block: { one: 'object.block.one', other: 'object.block.other' },
  fish: { one: 'object.fish.one', other: 'object.fish.other' },
  flower: { one: 'object.flower.one', other: 'object.flower.other' },
}

const SHAPE_KEYS: Record<ShapeId, TextKey> = {
  circle: 'shape.circle',
  square: 'shape.square',
  triangle: 'shape.triangle',
  rectangle: 'shape.rectangle',
  oval: 'shape.oval',
  star: 'shape.star',
  diamond: 'shape.diamond',
}

/** "apple" or "apples", depending on the count (Filipino uses one form). */
export function objectWord(t: T, object: ObjectId, count: number): string {
  return t(count === 1 ? OBJECT_KEYS[object].one : OBJECT_KEYS[object].other)
}

export function shapeWord(t: T, shape: ShapeId): string {
  return t(SHAPE_KEYS[shape])
}

/** "7 apples" */
export function objectsText(t: T, object: ObjectId, count: number): string {
  return t('alt.objects', { count, object: objectWord(t, object, count) })
}
