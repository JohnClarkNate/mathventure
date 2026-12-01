import { Check } from 'lucide-react'
import { useMemo } from 'react'
import { useT } from '../../i18n/useT'
import { objectsText } from '../../i18n/words'
import { hashString, shuffle } from '../../logic/shuffle'
import type { NumberMatchQ } from '../../types/content'
import { ObjectGroup } from '../art/ObjectGroup'
import type { RunAction, RunState } from './runReducer'
import { useRoving } from './useRoving'

interface MatchTaskProps {
  question: NumberMatchQ
  state: RunState
  dispatch: (action: RunAction) => void
  seed: number
}

const cell =
  'relative flex min-h-20 w-full items-center justify-center rounded-card border-4 bg-surface p-2 ' +
  'shadow-[0_4px_0_var(--color-line)] contrast:shadow-none disabled:cursor-default'

/** Tap a number on the left, then its group on the right. */
export function MatchTask({ question: q, state, dispatch, seed }: MatchTaskProps) {
  const t = useT()
  const left = useMemo(() => [...q.numbers].sort((a, b) => a - b), [q])
  const right = useMemo(() => shuffle(q.numbers, seed + hashString(q.id)), [q, seed])
  const answering = state.phase === 'answering'
  const isMatched = (n: number) => state.matched.includes(String(n))

  const leftRoving = useRoving(left.length, (i) => answering && !isMatched(left[i]))
  const rightRoving = useRoving(right.length, (i) => answering && !isMatched(right[i]))

  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-8">
      <div role="group" aria-label={t('activity.numbers')} className="flex flex-col gap-3">
        <p aria-hidden="true" className="text-center font-extrabold text-ink-soft contrast:text-black">
          {t('activity.numbers')}
        </p>
        {left.map((n, i) => {
          const matched = isMatched(n)
          const selected = state.selected === String(n)
          return (
            <button
              key={n}
              ref={leftRoving.ref(i)}
              type="button"
              tabIndex={leftRoving.tabIndex(i)}
              onKeyDown={leftRoving.onKeyDown(i)}
              onFocus={leftRoving.onFocus(i)}
              disabled={!answering || matched}
              aria-pressed={matched ? undefined : selected}
              aria-label={
                matched ? `${t('activity.numberLabel', { n })}, ${t('activity.matched')}` : t('activity.numberLabel', { n })
              }
              onClick={() => dispatch({ type: 'selectLeft', value: String(n) })}
              className={`${cell} text-4xl font-black ${
                matched
                  ? 'border-correct bg-correct-soft contrast:border-black'
                  : selected
                    ? 'border-primary bg-primary-soft ring-4 ring-primary/30 contrast:border-black contrast:bg-black contrast:text-white'
                    : 'border-line contrast:border-black'
              }`}
            >
              {n}
              {matched && <MatchedMark />}
            </button>
          )
        })}
      </div>

      <div role="group" aria-label={t('activity.groups')} className="flex flex-col gap-3">
        <p aria-hidden="true" className="text-center font-extrabold text-ink-soft contrast:text-black">
          {t('activity.groups')}
        </p>
        {right.map((n, i) => {
          const matched = isMatched(n)
          return (
            <button
              key={n}
              ref={rightRoving.ref(i)}
              type="button"
              tabIndex={rightRoving.tabIndex(i)}
              onKeyDown={rightRoving.onKeyDown(i)}
              onFocus={rightRoving.onFocus(i)}
              disabled={!answering || matched}
              aria-label={
                matched ? `${objectsText(t, q.object, n)}, ${t('activity.matched')}` : objectsText(t, q.object, n)
              }
              onClick={() => dispatch({ type: 'matchRight', value: String(n) })}
              className={`${cell} ${matched ? 'border-correct bg-correct-soft contrast:border-black' : 'border-line contrast:border-black'}`}
            >
              <ObjectGroup object={q.object} count={n} size="size-6 sm:size-8" />
              {matched && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-1.5 rounded-full bg-correct px-2 text-sm font-black text-white contrast:bg-black"
                >
                  {n}
                </span>
              )}
              {matched && <MatchedMark />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function MatchedMark() {
  return (
    <Check
      aria-hidden="true"
      className="absolute top-1 right-1 size-6 rounded-full bg-correct p-1 text-white contrast:bg-black"
    />
  )
}
