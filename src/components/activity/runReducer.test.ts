import { describe, expect, it } from 'vitest'
import type { Question } from '../../types/content'
import { createRunReducer, initialRun, type RunAction, type RunState } from './runReducer'

const count: Question = { id: 'c', type: 'count', object: 'apple', count: 3, choices: [2, 3, 4] }
const match: Question = { id: 'm', type: 'number-match', numbers: [1, 2, 3], object: 'block' }
const sort: Question = {
  id: 's',
  type: 'shape-sort',
  rule: 'shape',
  groups: ['circle', 'square'],
  items: ['circle', 'square', 'circle', 'square'],
}

const run = (questions: Question[], actions: RunAction[], start: RunState = initialRun()) => {
  const reducer = createRunReducer(questions)
  return actions.reduce(reducer, start)
}

describe('Choose', () => {
  it('scores a first-try correct answer', () => {
    const s = run([count], [{ type: 'choose', value: '3' }])
    expect(s).toMatchObject({ phase: 'correct', correctCount: 1, feedback: 'correct' })
  })

  it('does not score a correct answer after a wrong one', () => {
    const s = run([count], [
      { type: 'choose', value: '2' },
      { type: 'choose', value: '3' },
    ])
    expect(s).toMatchObject({ phase: 'correct', correctCount: 0, wrong: ['2'] })
  })

  it('stays on the question after a wrong answer', () => {
    const s = run([count], [{ type: 'choose', value: '4' }])
    expect(s).toMatchObject({ phase: 'answering', firstTry: false, feedback: 'wrong', wrong: ['4'] })
  })

  it('ignores a repeated wrong answer', () => {
    const once = run([count], [{ type: 'choose', value: '4' }])
    expect(run([count], [{ type: 'choose', value: '4' }], once)).toBe(once)
  })

  it('ignores answers outside the answering phase', () => {
    const correct = run([count], [{ type: 'choose', value: '3' }])
    expect(run([count], [{ type: 'choose', value: '3' }], correct)).toBe(correct)
    expect(run([count], [{ type: 'choose', value: '2' }], correct)).toBe(correct)
  })

  it('ignores next until the question is answered', () => {
    const s = initialRun()
    expect(run([count, count], [{ type: 'next' }], s)).toBe(s)
  })
})

describe('Next and finishing', () => {
  it('moves through questions and finishes after the last', () => {
    const s = run([count, count], [
      { type: 'choose', value: '3' },
      { type: 'next' },
      { type: 'choose', value: '2' },
      { type: 'choose', value: '3' },
      { type: 'next' },
    ])
    expect(s).toMatchObject({ phase: 'finished', correctCount: 1, index: 1 })
  })

  it('resets per-question state on next', () => {
    const s = run([count, count], [
      { type: 'choose', value: '2' },
      { type: 'choose', value: '3' },
      { type: 'next' },
    ])
    expect(s).toMatchObject({ index: 1, phase: 'answering', firstTry: true, wrong: [] })
  })

  it('ignores everything once finished', () => {
    const done = run([count], [{ type: 'choose', value: '3' }, { type: 'next' }])
    expect(run([count], [{ type: 'next' }, { type: 'choose', value: '3' }], done)).toBe(done)
  })
})

describe('Match', () => {
  it('matches all pairs on the first try', () => {
    const s = run([match], [
      { type: 'selectLeft', value: '2' },
      { type: 'matchRight', value: '2' },
      { type: 'selectLeft', value: '1' },
      { type: 'matchRight', value: '1' },
      { type: 'selectLeft', value: '3' },
      { type: 'matchRight', value: '3' },
    ])
    expect(s).toMatchObject({ phase: 'correct', correctCount: 1 })
  })

  it('gives step feedback for each correct pair', () => {
    const s = run([match], [
      { type: 'selectLeft', value: '1' },
      { type: 'matchRight', value: '1' },
    ])
    expect(s).toMatchObject({ phase: 'answering', feedback: 'step', matched: ['1'], selected: null })
  })

  it('a wrong pair releases the selection and loses the first try', () => {
    const s = run([match], [
      { type: 'selectLeft', value: '1' },
      { type: 'matchRight', value: '3' },
    ])
    expect(s).toMatchObject({ selected: null, firstTry: false, feedback: 'wrong', wrong: ['1:3'] })
  })

  it('matches by drag and drop (matchPair)', () => {
    const s = run([match], [
      { type: 'matchPair', left: '1', right: '1' },
      { type: 'matchPair', left: '2', right: '2' },
      { type: 'matchPair', left: '3', right: '3' },
    ])
    expect(s).toMatchObject({ phase: 'correct', correctCount: 1, selected: null })
  })

  it('a wrong drop loses the first try and leaves nothing selected', () => {
    const s = run([match], [{ type: 'matchPair', left: '2', right: '3' }])
    expect(s).toMatchObject({ phase: 'answering', firstTry: false, wrong: ['2:3'], selected: null })
  })

  it('a drop works even when another number was selected by tapping', () => {
    const s = run([match], [
      { type: 'selectLeft', value: '3' },
      { type: 'matchPair', left: '1', right: '1' },
    ])
    expect(s).toMatchObject({ matched: ['1'], selected: null, feedback: 'step' })
  })

  it('ignores dropping an already matched number', () => {
    const s1 = run([match], [{ type: 'matchPair', left: '1', right: '1' }])
    expect(run([match], [{ type: 'matchPair', left: '1', right: '2' }], s1)).toBe(s1)
  })

  it('ignores a right-column tap with nothing selected, and already matched items', () => {
    const s0 = initialRun()
    expect(run([match], [{ type: 'matchRight', value: '1' }], s0)).toBe(s0)
    const s1 = run([match], [
      { type: 'selectLeft', value: '1' },
      { type: 'matchRight', value: '1' },
    ])
    expect(run([match], [{ type: 'selectLeft', value: '1' }], s1)).toBe(s1)
  })
})

describe('Sort', () => {
  it('sorts all items on the first try', () => {
    const s = run([sort], [
      { type: 'sort', group: 'circle' },
      { type: 'sort', group: 'square' },
      { type: 'sort', group: 'circle' },
      { type: 'sort', group: 'square' },
    ])
    expect(s).toMatchObject({ phase: 'correct', correctCount: 1 })
  })

  it('a wrong group keeps the item and loses the first try', () => {
    const s = run([sort], [{ type: 'sort', group: 'square' }])
    expect(s).toMatchObject({ phase: 'answering', matched: [], wrong: ['square'], firstTry: false })
    const after = run([sort], [{ type: 'sort', group: 'circle' }], s)
    expect(after).toMatchObject({ matched: ['0'], wrong: [], feedback: 'step' })
  })
})
