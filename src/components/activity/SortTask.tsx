import { useEffect, useRef } from 'react'
import { useT } from '../../i18n/useT'
import { shapeWord } from '../../i18n/words'
import { groupOf } from '../../logic/answers'
import { SHAPE_IDS, type ShapeId, type ShapeSortQ } from '../../types/content'
import { Shape } from '../art/Shape'
import type { ShapeColor } from '../art/palette'
import type { RunAction, RunState } from './runReducer'
import { usePointerDrag } from './usePointerDrag'
import { useRoving } from './useRoving'

interface SortTaskProps {
  question: ShapeSortQ
  state: RunState
  dispatch: (action: RunAction) => void
}

const ITEM_COLORS: ShapeColor[] = ['blue', 'orange', 'green', 'purple', 'pink']

/** One shape at a time: drag it onto its group, or tap the group. */
export function SortTask({ question: q, state, dispatch }: SortTaskProps) {
  const t = useT()
  const done = state.matched.length
  const current = q.items[done] as ShapeId | undefined
  const answering = state.phase === 'answering'
  const isEnabled = (i: number) => answering && !state.wrong.includes(q.groups[i])
  const roving = useRoving(q.groups.length, isEnabled)

  // Drag the shape onto a group; tapping a group (or the keyboard) does the same.
  const { drag, handlers } = usePointerDrag({
    canDrag: () => answering,
    onDrop: (_item, group) => dispatch({ type: 'sort', group }),
  })

  const groupLabel = (g: string) =>
    q.rule === 'sides' ? t('sides.count', { n: g }) : shapeWord(t, g as ShapeId)

  // After a wrong group, move focus to the next enabled group.
  const lastWrongCount = useRef(state.wrong.length)
  useEffect(() => {
    if (state.wrong.length > lastWrongCount.current) {
      roving.focusNextFrom(q.groups.indexOf(state.wrong[state.wrong.length - 1]))
    }
    lastWrongCount.current = state.wrong.length
  }, [state.wrong, q.groups, roving])

  const sortedInto = (g: string) =>
    q.items.slice(0, done).map((item, i) => ({ item, i })).filter(({ item }) => groupOf(q, item) === g)

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-5">
      <div className="flex flex-col items-center gap-2">
        {current ? (
          <div
            role="img"
            aria-label={`${t('activity.sortThis')}: ${t('alt.shape', { shape: shapeWord(t, current) })}`}
            {...handlers(current)}
            className={`grid size-36 touch-none place-items-center rounded-card border-4 border-dashed border-primary bg-surface select-none contrast:border-black sm:size-40 ${
              answering ? 'cursor-grab' : ''
            } ${drag ? 'opacity-40' : ''}`}
          >
            <Shape shape={current} color={ITEM_COLORS[done % ITEM_COLORS.length]} className="size-28 sm:size-32" />
          </div>
        ) : null}
        <p className="font-extrabold text-ink-soft contrast:text-black">
          {t('activity.sorted', { n: done, total: q.items.length })}
        </p>
      </div>

      <div role="group" aria-label={t('activity.groups')} className="grid w-full grid-cols-2 gap-3 sm:gap-4">
        {q.groups.map((g, i) => {
          const isWrong = state.wrong.includes(g)
          const dropHover = drag !== null && drag.over === g && !isWrong
          return (
            <button
              key={g}
              ref={roving.ref(i)}
              type="button"
              data-drop-value={g}
              tabIndex={roving.tabIndex(i)}
              onKeyDown={roving.onKeyDown(i)}
              onFocus={roving.onFocus(i)}
              disabled={!isEnabled(i)}
              onClick={() => dispatch({ type: 'sort', group: g })}
              className={`flex min-h-28 flex-col items-center justify-center gap-2 rounded-card border-4 bg-surface p-3 shadow-[0_5px_0_var(--color-line)] contrast:shadow-none disabled:cursor-default ${
                isWrong
                  ? 'border-wrong opacity-60 contrast:border-black'
                  : dropHover
                    ? 'scale-105 border-primary bg-primary-soft contrast:border-black'
                    : drag
                      ? 'border-dashed border-primary contrast:border-black'
                      : 'border-line contrast:border-black'
              }`}
            >
              {q.rule === 'shape' && SHAPE_IDS.includes(g as ShapeId) && (
                <Shape shape={g as ShapeId} color="green" className="size-12" />
              )}
              <span className="text-2xl font-black">{groupLabel(g)}</span>
              {/* Shapes already sorted into this group */}
              <span aria-hidden="true" className="flex min-h-6 flex-wrap justify-center gap-1">
                {sortedInto(g).map(({ item, i: idx }) => (
                  <Shape key={idx} shape={item} color={ITEM_COLORS[idx % ITEM_COLORS.length]} className="size-6" />
                ))}
              </span>
            </button>
          )
        })}
      </div>

      {/* The shape that follows the pointer while dragging. */}
      {drag && current && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 grid size-28 -translate-x-1/2 -translate-y-[115%] place-items-center rounded-card border-4 border-primary bg-surface shadow-xl contrast:border-black"
          style={{ left: drag.x, top: drag.y }}
        >
          <Shape shape={current} color={ITEM_COLORS[done % ITEM_COLORS.length]} className="size-20" />
        </div>
      )}
    </div>
  )
}
