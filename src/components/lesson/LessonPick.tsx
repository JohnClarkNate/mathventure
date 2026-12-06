import { Check, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { useT } from '../../i18n/useT'
import { objectsText, shapeWord } from '../../i18n/words'
import type { PickOption } from '../../types/lesson'
import { ObjectGroup } from '../art/ObjectGroup'
import { Shape } from '../art/Shape'
import type { ShapeColor } from '../art/palette'
import { useRoving } from '../activity/useRoving'
import { BlockTower } from './LessonPictureView'

interface LessonPickProps {
  options: readonly PickOption[]
  answer: number
  /** Indexes already tapped wrongly. */
  wrong: readonly number[]
  solved: boolean
  onPick: (index: number) => void
}

const SHAPE_COLORS: ShapeColor[] = ['blue', 'green', 'purple', 'pink']

function optionLabel(t: ReturnType<typeof useT>, o: PickOption): string {
  switch (o.kind) {
    case 'number':
    case 'tower':
      return String(o.n)
    case 'group':
      return objectsText(t, o.object, o.count)
    case 'shape':
      return shapeWord(t, o.shape)
  }
}

function optionContent(o: PickOption, i: number): ReactNode {
  switch (o.kind) {
    case 'number':
      return <span className="text-5xl font-display font-semibold">{o.n}</span>
    case 'tower':
      return <BlockTower n={o.n} size="size-7 sm:size-8" />
    case 'group':
      return <ObjectGroup object={o.object} count={o.count} size="size-8" />
    case 'shape':
      return <Shape shape={o.shape} color={SHAPE_COLORS[i % SHAPE_COLORS.length]} className="size-16 sm:size-20" />
  }
}

/**
 * Tap the right answer. Nothing is scored: a wrong tap is marked, and the
 * right answer is then outlined (and gently pulses) as a hint.
 */
export function LessonPick({ options, answer, wrong, solved, onPick }: LessonPickProps) {
  const t = useT()
  const isEnabled = (i: number) => !solved && !wrong.includes(i)
  const roving = useRoving(options.length, isEnabled)
  const hinting = wrong.length > 0 && !solved

  // After a wrong tap, move focus to the next answer still open.
  const lastWrongCount = useRef(wrong.length)
  useEffect(() => {
    if (wrong.length > lastWrongCount.current) roving.focusNextFrom(wrong[wrong.length - 1])
    lastWrongCount.current = wrong.length
  }, [wrong, roving])

  // Groups of objects need room to sit in one row, so they stack on narrow screens.
  const hasGroups = options.some((o) => o.kind === 'group')
  const cols = hasGroups
    ? options.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-3'
    : options.length === 2
      ? 'grid-cols-2'
      : 'grid-cols-3'

  return (
    <div role="group" aria-label={t('lesson.choices')} className={`mx-auto grid w-full max-w-2xl gap-3 sm:gap-4 ${cols}`}>
      {options.map((option, i) => {
        const isWrong = wrong.includes(i)
        const isRight = solved && i === answer
        const isHint = hinting && i === answer
        return (
          <button
            key={i}
            ref={roving.ref(i)}
            type="button"
            tabIndex={roving.tabIndex(i)}
            onKeyDown={roving.onKeyDown(i)}
            onFocus={roving.onFocus(i)}
            disabled={!isEnabled(i)}
            aria-label={optionLabel(t, option)}
            onClick={() => onPick(i)}
            className={`relative grid min-h-28 place-items-center rounded-card border-4 bg-surface p-3 shadow-card transition-shadow enabled:hover:shadow-card-hover contrast:shadow-none disabled:cursor-default ${
              isRight
                ? 'border-correct bg-correct-soft contrast:border-black'
                : isWrong
                  ? 'border-wrong opacity-60 contrast:border-black'
                  : isHint
                    ? 'animate-hint border-primary contrast:border-dashed contrast:border-black'
                    : 'border-line contrast:border-black'
            }`}
          >
            {optionContent(option, i)}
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
