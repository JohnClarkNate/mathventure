import { describe, expect, it } from 'vitest'
import type { Question, ShapeSortQ } from '../types/content'
import { answerOf, checkQuestion, groupOf, interactionOf, isChoose } from './answers'

describe('answerOf', () => {
  it('derives each Choose answer from the question data', () => {
    const cases: [Question, number | string][] = [
      [{ id: 'a', type: 'missing-number', sequence: [2, 3, 4, 5], gapIndex: 2, choices: [3, 4, 5] }, 4],
      [{ id: 'b', type: 'compare', numbers: [3, 7], ask: 'bigger' }, 7],
      [{ id: 'c', type: 'compare', numbers: [3, 7], ask: 'smaller' }, 3],
      [{ id: 'd', type: 'count', object: 'apple', count: 6, choices: [5, 6, 7] }, 6],
      [{ id: 'e', type: 'shape-match', target: 'oval', cue: 'name', choices: ['circle', 'oval'] }, 'oval'],
      [{ id: 'f', type: 'add', a: 2, b: 3, object: 'star', choices: [4, 5, 6] }, 5],
      [{ id: 'g', type: 'missing-part', a: 2, total: 5, object: 'fish', choices: [2, 3, 4] }, 3],
    ]
    for (const [q, expected] of cases) {
      if (!isChoose(q)) throw new Error('expected a Choose question')
      expect(answerOf(q), q.id).toBe(expected)
    }
  })
})

describe('interactionOf', () => {
  it('maps question types to interactions', () => {
    expect(interactionOf({ id: 'm', type: 'number-match', numbers: [1, 2, 3], object: 'block' })).toBe('match')
    expect(
      interactionOf({ id: 's', type: 'shape-sort', rule: 'shape', groups: ['circle', 'square'], items: [] }),
    ).toBe('sort')
    expect(interactionOf({ id: 'c', type: 'count', object: 'apple', count: 2, choices: [1, 2] })).toBe('choose')
  })
})

describe('groupOf', () => {
  it('sorts by shape or by number of sides', () => {
    const byShape: ShapeSortQ = { id: 's', type: 'shape-sort', rule: 'shape', groups: [], items: [] }
    const bySides: ShapeSortQ = { ...byShape, rule: 'sides' }
    expect(groupOf(byShape, 'circle')).toBe('circle')
    expect(groupOf(bySides, 'triangle')).toBe('3')
    expect(groupOf(bySides, 'rectangle')).toBe('4')
    expect(groupOf(bySides, 'diamond')).toBe('4')
  })
})

describe('checkQuestion', () => {
  it('accepts valid questions', () => {
    expect(checkQuestion({ id: 'a', type: 'add', a: 1, b: 2, object: 'apple', choices: [2, 3, 4] })).toEqual([])
  })

  it('rejects an answer that is not a choice', () => {
    expect(checkQuestion({ id: 'a', type: 'add', a: 1, b: 2, object: 'apple', choices: [4, 5] })).toContain(
      'answer 3 is not a choice',
    )
  })

  it('rejects duplicate choices and equal compare numbers', () => {
    expect(checkQuestion({ id: 'c', type: 'count', object: 'apple', count: 2, choices: [2, 2, 3] })).toContain(
      'choices must be different',
    )
    expect(checkQuestion({ id: 'x', type: 'compare', numbers: [4, 4], ask: 'bigger' })).toContain(
      'numbers must be different',
    )
  })

  it('rejects an uneven sequence', () => {
    expect(
      checkQuestion({ id: 'n', type: 'missing-number', sequence: [1, 2, 4, 5], gapIndex: 1, choices: [1, 2, 3] }),
    ).toContain('sequence must go up or down by a constant step')
  })

  it('rejects sorting items that fit no group, and empty groups', () => {
    const errors = checkQuestion({
      id: 's',
      type: 'shape-sort',
      rule: 'shape',
      groups: ['circle', 'square'],
      items: ['circle', 'triangle', 'circle', 'circle'],
    })
    expect(errors).toContain('triangle fits no group')
    expect(errors).toContain('group square is empty')
  })
})
