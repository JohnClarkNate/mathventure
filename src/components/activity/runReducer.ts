// Question-by-question state of one level attempt (TECHNICAL_SPEC.md §7.6).
// Answers are only accepted while a question is waiting for one.
import { answerOf, groupOf, isChoose } from '../../logic/answers'
import type { Question } from '../../types/content'

export type Phase = 'answering' | 'correct' | 'finished'
export type Feedback = 'none' | 'step' | 'wrong' | 'correct'

export interface RunState {
  index: number
  phase: Phase
  /** No wrong taps yet on this question. */
  firstTry: boolean
  /** First-try correct answers so far. */
  correctCount: number
  /** Choose: wrong choices. Match: wrong "left:right" pairs. Sort: wrong groups for the current item. */
  wrong: string[]
  /** Match: matched numbers. Sort: indexes of sorted items. */
  matched: string[]
  /** Match: the selected left-column number. */
  selected: string | null
  feedback: Feedback
  /** Increases on every answer, so repeated feedback is announced again. */
  feedbackId: number
}

export type RunAction =
  | { type: 'choose'; value: string }
  | { type: 'selectLeft'; value: string }
  | { type: 'matchRight'; value: string }
  /** A drag-and-drop match: number `left` dropped on group `right`. */
  | { type: 'matchPair'; left: string; right: string }
  | { type: 'sort'; group: string }
  | { type: 'next' }

export function initialRun(): RunState {
  return {
    index: 0,
    phase: 'answering',
    firstTry: true,
    correctCount: 0,
    wrong: [],
    matched: [],
    selected: null,
    feedback: 'none',
    feedbackId: 0,
  }
}

function questionDone(state: RunState, extra: Partial<RunState> = {}): RunState {
  return {
    ...state,
    ...extra,
    phase: 'correct',
    feedback: 'correct',
    feedbackId: state.feedbackId + 1,
    correctCount: state.correctCount + (state.firstTry ? 1 : 0),
  }
}

function wrongAnswer(state: RunState, key: string, extra: Partial<RunState> = {}): RunState {
  return {
    ...state,
    ...extra,
    firstTry: false,
    wrong: [...state.wrong, key],
    feedback: 'wrong',
    feedbackId: state.feedbackId + 1,
  }
}

function step(state: RunState, extra: Partial<RunState>): RunState {
  return { ...state, ...extra, feedback: 'step', feedbackId: state.feedbackId + 1 }
}

export function createRunReducer(questions: readonly Question[]) {
  return function runReducer(state: RunState, action: RunAction): RunState {
    if (action.type === 'next') {
      if (state.phase !== 'correct') return state
      if (state.index + 1 >= questions.length) return { ...state, phase: 'finished', feedback: 'none' }
      return { ...initialRun(), index: state.index + 1, correctCount: state.correctCount }
    }

    if (state.phase !== 'answering') return state
    const q = questions[state.index]
    if (!q) return state

    switch (action.type) {
      case 'choose': {
        if (!isChoose(q) || state.wrong.includes(action.value)) return state
        return action.value === String(answerOf(q)) ? questionDone(state) : wrongAnswer(state, action.value)
      }

      case 'selectLeft': {
        if (q.type !== 'number-match' || state.matched.includes(action.value)) return state
        return {
          ...state,
          selected: state.selected === action.value ? null : action.value,
          feedback: 'none',
        }
      }

      case 'matchPair': {
        if (q.type !== 'number-match' || state.matched.includes(action.left)) return state
        return runReducer({ ...state, selected: action.left }, { type: 'matchRight', value: action.right })
      }

      case 'matchRight': {
        if (q.type !== 'number-match' || state.selected === null) return state
        if (state.matched.includes(action.value)) return state
        if (action.value === state.selected) {
          const matched = [...state.matched, action.value]
          return matched.length === q.numbers.length
            ? questionDone(state, { matched, selected: null })
            : step(state, { matched, selected: null })
        }
        const pair = `${state.selected}:${action.value}`
        if (state.wrong.includes(pair)) return { ...state, selected: null }
        return wrongAnswer(state, pair, { selected: null })
      }

      case 'sort': {
        if (q.type !== 'shape-sort' || state.wrong.includes(action.group)) return state
        const item = q.items[state.matched.length]
        if (item === undefined) return state
        if (action.group === groupOf(q, item)) {
          const matched = [...state.matched, String(state.matched.length)]
          return matched.length === q.items.length
            ? questionDone(state, { matched, wrong: [] })
            : step(state, { matched, wrong: [] })
        }
        return wrongAnswer(state, action.group)
      }

      default:
        return state
    }
  }
}
