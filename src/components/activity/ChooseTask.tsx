import { Check, X } from 'lucide-react'
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useT } from '../../i18n/useT'
import { shapeWord } from '../../i18n/words'
import { answerOf, choicesOf, type ChooseQuestion } from '../../logic/answers'
import { hashString, shuffle } from '../../logic/shuffle'
import { BaseTenBlocks } from '../art/BaseTenBlocks'
import { ObjectGroup } from '../art/ObjectGroup'
import { Shape } from '../art/Shape'
import type { ShapeColor } from '../art/palette'
import type { RunAction, RunState } from './runReducer'
import { useRoving } from './useRoving'

interface ChooseTaskProps {
  question: ChooseQuestion
  state: RunState
  dispatch: (action: RunAction) => void
  seed: number
}

const CHOICE_COLORS: ShapeColor[] = ['blue', 'green', 'purple', 'pink']

/** Tap one answer. Wrong answers are marked and disabled; the right one turns green. */
export function ChooseTask({ question: q, state, dispatch, seed }: ChooseTaskProps) {
  const t = useT()
  const answer = String(answerOf(q))
  const options = useMemo(() => shuffle(choicesOf(q), seed + hashString(q.id)), [q, seed])
  const answering = state.phase === 'answering'
  const isEnabled = (i: number) => answering && !state.wrong.includes(String(options[i]))
  const roving = useRoving(options.length, isEnabled)

  // After a wrong answer, move focus to the next enabled choice.
  const lastWrongCount = useRef(state.wrong.length)
  useEffect(() => {
    if (state.wrong.length > lastWrongCount.current) {
      const lastWrong = state.wrong[state.wrong.length - 1]
      roving.focusNextFrom(options.findIndex((o) => String(o) === lastWrong))
    }
    lastWrongCount.current = state.wrong.length
  }, [state.wrong, options, roving])

  const cols = options.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'

  return (
    <div role="group" aria-label={t('activity.choices')} className={`mx-auto grid w-full max-w-2xl gap-3 sm:gap-4 ${cols}`}>
      {options.map((option, i) => {
        const value = String(option)
        const isWrong = state.wrong.includes(value)
        const isRight = !answering && value === answer
        let content: ReactNode
        let label: string | undefined
        if (typeof option === 'string') {
          label = shapeWord(t, option)
          content = <Shape shape={option} color={CHOICE_COLORS[i % CHOICE_COLORS.length]} className="size-16 sm:size-20" />
        } else if (q.type === 'compare' && option <= 10) {
          // Compare: each number with its objects below, so size can be seen as well as read.
          content = (
            <span className="flex flex-col items-center gap-2">
              <span className="text-4xl font-black sm:text-5xl">{option}</span>
              <ObjectGroup object="block" count={option} size="size-5 sm:size-6" />
            </span>
          )
        } else if (q.type === 'compare') {
          // Above 10: base-ten blocks (a rod per ten, cubes for the ones).
          content = (
            <span className="flex flex-col items-center gap-2">
              <span className="text-4xl font-black sm:text-5xl">{option}</span>
              <BaseTenBlocks count={option} />
            </span>
          )
        } else {
          content = <span className="text-4xl font-black sm:text-5xl">{option}</span>
        }
        return (
          <button
            key={value}
            ref={roving.ref(i)}
            type="button"
            tabIndex={roving.tabIndex(i)}
            onKeyDown={roving.onKeyDown(i)}
            onFocus={roving.onFocus(i)}
            disabled={!isEnabled(i)}
            aria-label={label}
            onClick={() => dispatch({ type: 'choose', value })}
            className={`relative grid min-h-24 place-items-center rounded-card border-4 bg-surface p-3 shadow-[0_5px_0_var(--color-line)] transition-transform enabled:hover:-translate-y-0.5 enabled:active:translate-y-0.5 contrast:shadow-none sm:min-h-28 ${
              isRight
                ? 'border-correct bg-correct-soft contrast:border-black'
                : isWrong
                  ? 'border-wrong opacity-60 contrast:border-black'
                  : 'border-line contrast:border-black'
            } disabled:cursor-default`}
          >
            {content}
            {isRight && (
              <Check aria-hidden="true" className="absolute top-1.5 right-1.5 size-7 rounded-full bg-correct p-1 text-white contrast:bg-black" />
            )}
            {isWrong && (
              <X aria-hidden="true" className="absolute top-1.5 right-1.5 size-7 rounded-full bg-wrong p-1 text-white contrast:bg-black" />
            )}
          </button>
        )
      })}
    </div>
  )
}
