import { Check, GripVertical } from 'lucide-react'
import { useMemo } from 'react'
import { useT } from '../../i18n/useT'
import { objectsText } from '../../i18n/words'
import { hashString, shuffle } from '../../logic/shuffle'
import type { NumberMatchQ } from '../../types/content'
import { ObjectGroup } from '../art/ObjectGroup'
import type { RunAction, RunState } from './runReducer'
import { usePointerDrag } from './usePointerDrag'
import { useRoving } from './useRoving'

interface MatchTaskProps {
  question: NumberMatchQ
  state: RunState
  dispatch: (action: RunAction) => void
  seed: number
}

const cell =
  'relative flex min-h-20 w-full items-center justify-center rounded-card border-4 bg-surface p-2 ' +
  'shadow-card contrast:shadow-none disabled:cursor-default'

/**
 * Drag each number onto the group with the same amount.
 * Alternatives to dragging: tap a number then its group, or use the keyboard
 * (arrow keys inside each column, Enter to pick).
 */
export function MatchTask({ question: q, state, dispatch, seed }: MatchTaskProps) {
  const t = useT()
  const left = useMemo(() => [...q.numbers].sort((a, b) => a - b), [q])
  const right = useMemo(() => shuffle(q.numbers, seed + hashString(q.id)), [q, seed])
  const answering = state.phase === 'answering'
  const isMatched = (n: number | string) => state.matched.includes(String(n))

  const leftRoving = useRoving(left.length, (i) => answering && !isMatched(left[i]))
  const rightRoving = useRoving(right.length, (i) => answering && !isMatched(right[i]))

  const { drag, handlers, isDragClick } = usePointerDrag({
    canDrag: (value) => answering && !isMatched(value),
    onDrop: (value, target) => dispatch({ type: 'matchPair', left: value, right: target }),
  })

  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-8">
      <div role="group" aria-label={t('activity.numbers')} className="flex flex-col gap-3">
        <p aria-hidden="true" className="text-center font-bold text-ink-soft contrast:text-black">
          {t('activity.numbers')}
        </p>
        {left.map((n, i) => {
          const value = String(n)
          const matched = isMatched(n)
          const selected = state.selected === value
          const beingDragged = drag?.value === value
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
              {...handlers(value)}
              onClick={() => {
                if (isDragClick()) return
                dispatch({ type: 'selectLeft', value })
              }}
              className={`${cell} touch-none text-4xl font-display font-semibold select-none ${
                matched
                  ? 'border-correct bg-correct-soft contrast:border-black'
                  : selected
                    ? 'border-primary bg-primary-soft ring-4 ring-primary/30 contrast:border-black contrast:bg-black contrast:text-white'
                    : 'cursor-grab border-line contrast:border-black'
              } ${beingDragged ? 'opacity-40' : ''}`}
            >
              {!matched && (
                <GripVertical aria-hidden="true" className="absolute left-1.5 size-6 text-line contrast:text-black" />
              )}
              {n}
              {matched && <MatchedMark />}
            </button>
          )
        })}
      </div>

      <div role="group" aria-label={t('activity.groups')} className="flex flex-col gap-3">
        <p aria-hidden="true" className="text-center font-bold text-ink-soft contrast:text-black">
          {t('activity.groups')}
        </p>
        {right.map((n, i) => {
          const value = String(n)
          const matched = isMatched(n)
          const dropHover = drag !== null && drag.over === value && !matched
          return (
            <button
              key={n}
              ref={rightRoving.ref(i)}
              type="button"
              data-drop-value={value}
              tabIndex={rightRoving.tabIndex(i)}
              onKeyDown={rightRoving.onKeyDown(i)}
              onFocus={rightRoving.onFocus(i)}
              disabled={!answering || matched}
              aria-label={
                matched ? `${objectsText(t, q.object, n)}, ${t('activity.matched')}` : objectsText(t, q.object, n)
              }
              onClick={() => dispatch({ type: 'matchRight', value })}
              className={`${cell} ${
                matched
                  ? 'border-correct bg-correct-soft contrast:border-black'
                  : dropHover
                    ? 'scale-105 border-primary bg-primary-soft contrast:border-black'
                    : drag
                      ? 'border-dashed border-primary contrast:border-black'
                      : 'border-line contrast:border-black'
              }`}
            >
              <ObjectGroup object={q.object} count={n} size="size-6 sm:size-8" />
              {matched && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-1.5 rounded-full bg-correct px-2 text-sm font-display font-semibold text-white contrast:bg-black"
                >
                  {n}
                </span>
              )}
              {matched && <MatchedMark />}
            </button>
          )
        })}
      </div>

      {/* The number card that follows the pointer while dragging. */}
      {drag && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 grid size-20 -translate-x-1/2 -translate-y-[115%] place-items-center rounded-card border-4 border-primary bg-surface text-4xl font-display font-semibold shadow-xl contrast:border-black"
          style={{ left: drag.x, top: drag.y }}
        >
          {drag.value}
        </div>
      )}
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
