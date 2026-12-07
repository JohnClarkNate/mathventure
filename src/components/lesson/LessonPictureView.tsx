import { useT } from '../../i18n/useT'
import { objectWord, objectsText, shapeWord } from '../../i18n/words'
import type { LessonPicture } from '../../types/lesson'
import { CountableObject } from '../art/CountableObject'
import { ObjectGroup } from '../art/ObjectGroup'
import { Shape } from '../art/Shape'

const numeral = 'text-6xl font-display font-semibold sm:text-7xl'
const symbol = 'text-4xl font-display font-semibold text-ink-soft contrast:text-black sm:text-5xl'

/** A tower of `n` blocks with its number underneath. Decorative: the parent gives the text. */
export function BlockTower({ n, size = 'size-8 sm:size-10' }: { n: number; size?: string }) {
  return (
    <span aria-hidden="true" className="flex flex-col items-center gap-1">
      <span className="flex flex-col-reverse items-center">
        {Array.from({ length: n }, (_, i) => (
          <CountableObject key={i} object="block" className={size} />
        ))}
      </span>
      <span className="text-3xl font-display font-semibold sm:text-4xl">{n}</span>
    </span>
  )
}

/** The still picture under a lesson line, with a text alternative. */
export function LessonPictureView({ picture: p }: { picture: LessonPicture }) {
  const t = useT()

  switch (p.kind) {
    case 'number':
      return (
        <div
          role="img"
          aria-label={p.object ? objectsText(t, p.object, p.n) : String(p.n)}
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-8"
        >
          <span aria-hidden="true" className={numeral}>
            {p.n}
          </span>
          {p.object && <ObjectGroup object={p.object} count={p.n} />}
        </div>
      )

    case 'group':
      return <ObjectGroup object={p.object} count={p.count} label={objectsText(t, p.object, p.count)} />

    case 'sequence': {
      const list = p.numbers.map((n, i) => (i === p.hidden ? t('alt.blank') : n)).join(', ')
      return (
        <div role="img" aria-label={t('alt.sequence', { list })} className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {p.numbers.map((n, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`grid size-14 place-items-center rounded-btn border-4 text-3xl font-display font-semibold sm:size-16 sm:text-4xl ${
                i === p.hidden
                  ? 'border-dashed border-primary bg-primary-soft text-primary-dark contrast:border-black contrast:bg-white'
                  : 'border-line bg-surface contrast:border-black'
              }`}
            >
              {i === p.hidden ? '?' : n}
            </span>
          ))}
        </div>
      )
    }

    case 'towers':
      return (
        <div
          role="img"
          aria-label={t('alt.towers', { list: p.numbers.join(', ') })}
          className="flex flex-wrap items-end justify-center gap-4 sm:gap-8"
        >
          {p.numbers.map((n, i) => (
            <BlockTower key={i} n={n} />
          ))}
        </div>
      )

    case 'shape':
      return (
        <div role="img" aria-label={t('alt.shape', { shape: shapeWord(t, p.shape) })} className="flex justify-center">
          <Shape shape={p.shape} color="orange" className="size-28 sm:size-36" />
        </div>
      )

    case 'sum': {
      const vars = {
        a: p.a,
        objectA: objectWord(t, p.object, p.a),
        b: p.b,
        objectB: objectWord(t, p.object, p.b),
        total: p.a + p.b,
      }
      return (
        <div
          role="img"
          aria-label={t(p.showTotal ? 'alt.sumTotal' : 'alt.sum', vars)}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5"
        >
          <span className="flex flex-col items-center gap-2">
            <ObjectGroup object={p.object} count={p.a} />
            <span aria-hidden="true" className={symbol}>
              {p.a}
            </span>
          </span>
          <span aria-hidden="true" className={symbol}>
            +
          </span>
          <span className="flex flex-col items-center gap-2">
            <ObjectGroup object={p.object} count={p.b} />
            <span aria-hidden="true" className={symbol}>
              {p.b}
            </span>
          </span>
          {p.showTotal && (
            <>
              <span aria-hidden="true" className={symbol}>
                =
              </span>
              <span aria-hidden="true" className={`${numeral} text-correct contrast:text-black`}>
                {p.a + p.b}
              </span>
            </>
          )}
        </div>
      )
    }
  }
}
