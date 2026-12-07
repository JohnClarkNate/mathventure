import { Plus } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useT } from '../../i18n/useT'
import { objectWord } from '../../i18n/words'
import { shapeGeometry, type Point } from '../../logic/shapes'
import type { ObjectId } from '../../types/content'
import type {
  ActionBeat,
  AddMoreBeat,
  BuildBeat,
  CombineBeat,
  CountAlongBeat,
  ShapeSidesBeat,
} from '../../types/lesson'
import { CountableObject } from '../art/CountableObject'
import { SHAPE_COLORS } from '../art/palette'
import { BlockTower } from './LessonPictureView'

/** How far a child has got with an action beat. `middle` is only used by combine (joined, not yet counted). */
export type ActionStage = 'start' | 'middle' | 'done'

interface ActionProps<B extends ActionBeat> {
  beat: B
  stage: ActionStage
  onStage: (stage: ActionStage) => void
  /** Reads a short text aloud, such as the number just counted. */
  say: (text: string) => void
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

const tapTarget =
  'relative grid place-items-center rounded-card border-4 transition-[background-color,border-color,transform] duration-300 aria-disabled:cursor-default'
const untapped = 'border-line bg-surface shadow-card hover:border-primary/60 contrast:border-black contrast:shadow-none'
const tapped = '-translate-y-1 border-primary bg-primary-soft contrast:border-black contrast:bg-white'
const symbol = 'text-4xl font-display font-semibold text-ink-soft contrast:text-black sm:text-5xl'

/** The number a counted thing gets, in a small round badge. */
function Badge({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-3 -right-3 grid size-9 animate-pop-in place-items-center rounded-full bg-primary text-xl font-display font-semibold text-white contrast:bg-black"
    >
      {n}
    </span>
  )
}

/** The running count, big, so the numeral grows as the child counts. Announced politely. */
function RunningCount({ n }: { n: number }) {
  return (
    <p aria-live="polite" className="min-h-16 text-center text-6xl font-display font-semibold sm:min-h-20 sm:text-7xl">
      {n > 0 ? <span key={n} className="inline-block animate-pop-in">{n}</span> : null}
    </p>
  )
}

interface CountTapsProps {
  object: ObjectId
  count: number
  done: boolean
  onDone: () => void
  say: (text: string) => void
  /** Focus the first object when shown (used when the button that led here has gone). */
  focusFirst?: boolean
}

/** Objects to tap one at a time; each gets the next number. */
function CountTaps({ object, count, done, onDone, say, focusFirst = false }: CountTapsProps) {
  const t = useT()
  // Tap order: order[k] is the index of the (k+1)th object counted.
  const [order, setOrder] = useState<number[]>(() => (done ? range(count) : []))
  const word = objectWord(t, object, 1)
  const firstRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (focusFirst) firstRef.current?.focus()
  }, [focusFirst])

  function tap(i: number) {
    if (order.includes(i)) return
    const next = [...order, i]
    setOrder(next)
    say(String(next.length))
    if (next.length === count) onDone()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`grid justify-center gap-3 sm:gap-4 ${count > 5 ? 'grid-cols-5' : ''}`} style={count <= 5 ? { gridTemplateColumns: `repeat(${count}, auto)` } : undefined}>
        {range(count).map((i) => {
          const n = order.indexOf(i) + 1
          return (
            <button
              key={i}
              ref={i === 0 ? firstRef : undefined}
              type="button"
              onClick={() => tap(i)}
              aria-disabled={n > 0}
              aria-label={n > 0 ? t('lesson.counted', { object: word, n }) : t('lesson.tapToCount', { object: word })}
              className={`${tapTarget} size-14 sm:size-20 ${n > 0 ? tapped : untapped}`}
            >
              <CountableObject object={object} className="size-10 sm:size-14" />
              {n > 0 && <Badge n={n} />}
            </button>
          )
        })}
      </div>
      <RunningCount n={order.length} />
    </div>
  )
}

function CountAlong({ beat, stage, onStage, say }: ActionProps<CountAlongBeat>) {
  return <CountTaps object={beat.object} count={beat.count} done={stage === 'done'} onDone={() => onStage('done')} say={say} />
}

/** Tap to add the next, taller tower: a staircase from 1 up. */
function Build({ beat, stage, onStage, say }: ActionProps<BuildBeat>) {
  const t = useT()
  const [built, setBuilt] = useState(stage === 'done' ? beat.upTo : 0)

  function add() {
    const n = built + 1
    setBuilt(n)
    say(String(n))
    if (n === beat.upTo) onStage('done')
  }

  return (
    <div className="flex min-h-52 flex-wrap items-end justify-center gap-3 sm:min-h-64 sm:gap-6">
      {range(built).map((i) => (
        <span key={i} className="animate-pop-in">
          <BlockTower n={i + 1} />
        </span>
      ))}
      {built < beat.upTo && (
        <button
          type="button"
          onClick={add}
          aria-label={t('lesson.addStep', { n: built + 1 })}
          className="grid size-16 animate-hint place-items-center self-end rounded-card border-4 border-dashed border-primary bg-primary-soft text-primary-dark transition-colors hover:bg-surface contrast:border-black contrast:bg-white contrast:text-black sm:size-20"
        >
          <Plus aria-hidden="true" className="size-10" />
        </button>
      )}
    </div>
  )
}

/** Tap + to join two groups, then count them all. The sum appears once counted. */
function Combine({ beat, stage, onStage, say }: ActionProps<CombineBeat>) {
  const t = useT()
  const total = beat.a + beat.b
  // The + button goes away once tapped, so keyboard focus moves on to the first apple.
  const [joinedHere, setJoinedHere] = useState(false)

  if (stage === 'start') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
        <Group object={beat.object} count={beat.a} />
        <button
          type="button"
          // The line then changes to "Now count them all!", which is read aloud.
          onClick={() => {
            setJoinedHere(true)
            onStage('middle')
          }}
          aria-label={t('lesson.join')}
          className="grid size-20 animate-hint place-items-center rounded-full bg-primary text-white shadow-button transition-colors hover:bg-primary-dark contrast:bg-black sm:size-24"
        >
          <Plus aria-hidden="true" className="size-12" />
        </button>
        <Group object={beat.object} count={beat.b} />
      </div>
    )
  }

  const done = stage === 'done'
  return (
    <div className="flex animate-pop-in flex-col items-center gap-4">
      <p aria-hidden="true" className={`${symbol} flex items-center gap-3`}>
        <span>{beat.a}</span>
        <span>+</span>
        <span>{beat.b}</span>
        <span>=</span>
        <span className={done ? 'text-correct contrast:text-black' : ''}>{done ? total : '?'}</span>
      </p>
      <CountTaps
        object={beat.object}
        count={total}
        done={done}
        onDone={() => onStage('done')}
        say={say}
        focusFirst={joinedHere && !done}
      />
    </div>
  )
}

/** A group with its number underneath (decorative: the line says what it is). */
function Group({ object, count }: { object: ObjectId; count: number }) {
  return (
    <span aria-hidden="true" className="flex flex-col items-center gap-2">
      <span className="flex gap-1">
        {range(count).map((i) => (
          <CountableObject key={i} object={object} className="size-12 sm:size-16" />
        ))}
      </span>
      <span className={symbol}>{count}</span>
    </span>
  )
}

/** A shape whose sides can be tapped one by one; each lights up and gets its number. */
function ShapeSides({ beat, stage, onStage, say }: ActionProps<ShapeSidesBeat>) {
  const t = useT()
  const geometry = shapeGeometry(beat.shape)
  const points: readonly Point[] = geometry.kind === 'polygon' ? geometry.points : []
  const sides = points.map((p, i) => [p, points[(i + 1) % points.length]] as const)
  const [order, setOrder] = useState<number[]>(() => (stage === 'done' ? range(sides.length) : []))
  const { fill, edge } = SHAPE_COLORS.orange

  function tap(i: number) {
    if (order.includes(i)) return
    const next = [...order, i]
    setOrder(next)
    say(String(next.length))
    if (next.length === sides.length) onStage('done')
  }

  const onKey = (i: number) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      tap(i)
    }
  }

  // Number labels sit just outside each side's middle.
  const cx = points.reduce((s, p) => s + p[0], 0) / (points.length || 1)
  const cy = points.reduce((s, p) => s + p[1], 0) / (points.length || 1)

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="-22 -22 144 144" className="size-60 touch-manipulation sm:size-72" role="group" aria-label={t('lesson.sides')}>
        <polygon points={points.map((p) => p.join(',')).join(' ')} fill={fill} fillOpacity={0.35} stroke="none" />
        {sides.map(([a, b], i) => {
          const n = order.indexOf(i) + 1
          return (
            <line
              key={`edge-${i}`}
              x1={a[0]}
              y1={a[1]}
              x2={b[0]}
              y2={b[1]}
              stroke={n > 0 ? 'var(--color-primary)' : edge}
              strokeWidth={n > 0 ? 9 : 5}
              strokeLinecap="round"
              className="pointer-events-none transition-[stroke,stroke-width] duration-300 contrast:stroke-black"
            />
          )
        })}
        {sides.map(([a, b], i) => {
          const n = order.indexOf(i) + 1
          const mx = (a[0] + b[0]) / 2
          const my = (a[1] + b[1]) / 2
          const len = Math.hypot(mx - cx, my - cy) || 1
          const lx = mx + ((mx - cx) / len) * 13
          const ly = my + ((my - cy) / len) * 13
          return (
            <g key={`side-${i}`}>
              {/* A wide, invisible line makes each side easy to tap. */}
              <line
                x1={a[0]}
                y1={a[1]}
                x2={b[0]}
                y2={b[1]}
                role="button"
                tabIndex={n > 0 ? -1 : 0}
                aria-disabled={n > 0}
                aria-label={n > 0 ? t('lesson.sideCounted', { n }) : t('lesson.side')}
                onClick={() => tap(i)}
                onKeyDown={onKey(i)}
                className="side-hit cursor-pointer"
                stroke="var(--color-focus)"
                strokeOpacity={0}
                strokeWidth={22}
                strokeLinecap="round"
              />
              {n > 0 && (
                <g aria-hidden="true" className="pointer-events-none">
                  <circle cx={lx} cy={ly} r={9} className="fill-primary contrast:fill-black" />
                  <text x={lx} y={ly} dy="0.35em" textAnchor="middle" className="fill-white font-display text-[12px] font-semibold">
                    {n}
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </svg>
      <RunningCount n={order.length} />
    </div>
  )
}

/** Start with some objects (already counted), then tap empty spots to add more until there are enough. */
function AddMore({ beat, stage, onStage, say }: ActionProps<AddMoreBeat>) {
  const t = useT()
  const missing = beat.want - beat.have
  const [filled, setFilled] = useState<number[]>(() => (stage === 'done' ? range(missing) : []))
  const word = objectWord(t, beat.object, 1)
  const done = filled.length === missing

  function fill(i: number) {
    if (filled.includes(i)) return
    const next = [...filled, i]
    setFilled(next)
    say(String(beat.have + next.length))
    if (next.length === missing) onStage('done')
  }

  const items: ReactNode[] = range(beat.have).map((i) => (
    <span key={`have-${i}`} aria-hidden="true" className={`${tapTarget} size-16 sm:size-20 ${tapped}`}>
      <CountableObject object={beat.object} className="size-11 sm:size-14" />
      <Badge n={i + 1} />
    </span>
  ))
  range(missing).forEach((i) => {
    const k = filled.indexOf(i)
    items.push(
      <button
        key={`slot-${i}`}
        type="button"
        onClick={() => fill(i)}
        aria-disabled={k >= 0}
        aria-label={k >= 0 ? t('lesson.counted', { object: word, n: beat.have + k + 1 }) : t('lesson.addOne', { object: word })}
        className={`${tapTarget} size-16 sm:size-20 ${
          k >= 0 ? tapped : 'border-dashed border-primary bg-primary-soft/50 hover:bg-primary-soft contrast:border-black contrast:bg-white'
        }`}
      >
        {k >= 0 ? (
          <>
            <span className="animate-pop-in">
              <CountableObject object={beat.object} className="size-11 sm:size-14" />
            </span>
            <Badge n={beat.have + k + 1} />
          </>
        ) : (
          <Plus aria-hidden="true" className="size-8 text-primary-dark contrast:text-black" />
        )}
      </button>,
    )
  })

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">{items}</div>
      <p aria-hidden="true" className={`${symbol} flex items-center gap-3`}>
        <span>{beat.have}</span>
        <span>+</span>
        <span className={done ? 'text-correct contrast:text-black' : ''}>{done ? missing : '?'}</span>
        <span>=</span>
        <span>{beat.want}</span>
      </p>
    </div>
  )
}

/** The interactive part of an action beat. */
export function LessonAction(props: ActionProps<ActionBeat>) {
  const { beat } = props
  switch (beat.type) {
    case 'count-along':
      return <CountAlong {...props} beat={beat} />
    case 'build':
      return <Build {...props} beat={beat} />
    case 'combine':
      return <Combine {...props} beat={beat} />
    case 'shape-sides':
      return <ShapeSides {...props} beat={beat} />
    case 'add-more':
      return <AddMore {...props} beat={beat} />
  }
}
