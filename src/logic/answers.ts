// Correct answers are worked out from each question's inputs, so a picture and
// its answer can never disagree (TECHNICAL_SPEC.md §6, §7.1).
import type { NumberMatchQ, Question, ShapeId, ShapeSortQ } from '../types/content'
import { SHAPE_IDS } from '../types/content'
import { SHAPE_SIDES } from './shapes'

export type ChooseQuestion = Exclude<Question, NumberMatchQ | ShapeSortQ>
export type ChoiceValue = number | ShapeId
export type Interaction = 'choose' | 'match' | 'sort'

export function interactionOf(q: Question): Interaction {
  switch (q.type) {
    case 'number-match':
      return 'match'
    case 'shape-sort':
      return 'sort'
    case 'missing-number':
    case 'compare':
    case 'count':
    case 'shape-match':
    case 'add':
    case 'missing-part':
      return 'choose'
    default:
      return assertNever(q)
  }
}

export function isChoose(q: Question): q is ChooseQuestion {
  return interactionOf(q) === 'choose'
}

/** The correct answer of a Choose question. */
export function answerOf(q: ChooseQuestion): ChoiceValue {
  switch (q.type) {
    case 'missing-number':
      return q.sequence[q.gapIndex]
    case 'compare':
      return q.ask === 'bigger' ? Math.max(...q.numbers) : Math.min(...q.numbers)
    case 'count':
      return q.count
    case 'shape-match':
      return q.target
    case 'add':
      return q.a + q.b
    case 'missing-part':
      return q.total - q.a
    default:
      return assertNever(q)
  }
}

/** The options offered by a Choose question, in content order. */
export function choicesOf(q: ChooseQuestion): ChoiceValue[] {
  return q.type === 'compare' ? [...q.numbers] : [...q.choices]
}

/** Which group a shape belongs to in a sorting question. */
export function groupOf(q: ShapeSortQ, item: ShapeId): string {
  return q.rule === 'shape' ? item : String(SHAPE_SIDES[item])
}

/** Every number a learner sees in a question, including answers and choices. */
export function numbersShown(q: Question): number[] {
  switch (q.type) {
    case 'number-match':
      return q.numbers
    case 'missing-number':
      return [...q.sequence, ...q.choices]
    case 'compare':
      return q.numbers
    case 'count':
      return [q.count, ...q.choices]
    case 'add':
      return [q.a, q.b, q.a + q.b, ...q.choices]
    case 'missing-part':
      return [q.a, q.total, q.total - q.a, ...q.choices]
    case 'shape-match':
    case 'shape-sort':
      return []
    default:
      return assertNever(q)
  }
}

/** Consistency errors in a question; an empty list means it's valid. */
export function checkQuestion(q: Question): string[] {
  const errors: string[] = []
  const unique = <T>(xs: T[]) => new Set(xs).size === xs.length

  if (isChoose(q)) {
    const choices = choicesOf(q)
    if (choices.length < 2 || choices.length > 4) errors.push('needs 2–4 choices')
    if (!unique(choices)) errors.push('choices must be different')
    if (!choices.includes(answerOf(q))) errors.push(`answer ${answerOf(q)} is not a choice`)
  }

  switch (q.type) {
    case 'number-match':
      if (q.numbers.length < 3 || q.numbers.length > 4) errors.push('needs 3–4 numbers')
      if (!unique(q.numbers)) errors.push('numbers must be different')
      break
    case 'missing-number': {
      const step = q.sequence[1] - q.sequence[0]
      if (q.sequence.length < 3) errors.push('sequence too short')
      if (step === 0 || q.sequence.some((n, i) => i > 0 && n - q.sequence[i - 1] !== step)) {
        errors.push('sequence must go up or down by a constant step')
      }
      if (q.gapIndex < 0 || q.gapIndex >= q.sequence.length) errors.push('gap outside sequence')
      break
    }
    case 'compare':
      if (q.numbers[0] === q.numbers[1]) errors.push('numbers must be different')
      break
    case 'missing-part':
      if (q.a < 0 || q.a > q.total) errors.push('a must be between 0 and total')
      break
    case 'shape-match':
      if (!SHAPE_IDS.includes(q.target)) errors.push('unknown target')
      break
    case 'shape-sort': {
      if (q.items.length < 4 || q.items.length > 6) errors.push('needs 4–6 items')
      if (q.groups.length < 2) errors.push('needs at least 2 groups')
      for (const item of q.items) {
        const g = groupOf(q, item)
        if (!q.groups.includes(g)) errors.push(`${item} fits no group`)
      }
      for (const g of q.groups) {
        if (!q.items.some((item) => groupOf(q, item) === g)) errors.push(`group ${g} is empty`)
      }
      break
    }
    case 'count':
    case 'add':
      break
    default:
      assertNever(q)
  }
  return errors
}

export function assertNever(x: never): never {
  throw new Error(`Unhandled question type: ${JSON.stringify(x)}`)
}
