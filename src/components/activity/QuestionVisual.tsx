import { useT } from '../../i18n/useT'
import { objectWord, objectsText, shapeWord } from '../../i18n/words'
import type { Question } from '../../types/content'
import { ObjectGroup } from '../art/ObjectGroup'
import { Shape } from '../art/Shape'

interface QuestionVisualProps {
  question: Question
  /** Show the answer in the gap once the question is solved. */
  solved: boolean
}

const symbol = 'text-4xl font-display font-semibold text-ink-soft contrast:text-black sm:text-5xl'

/** The picture part of a question. Match and Sort questions draw theirs inside the task. */
export function QuestionVisual({ question: q, solved }: QuestionVisualProps) {
  const t = useT()

  switch (q.type) {
    case 'missing-number': {
      const answer = q.sequence[q.gapIndex]
      const list = q.sequence.map((n, i) => (i === q.gapIndex && !solved ? t('alt.blank') : n)).join(', ')
      return (
        <div role="img" aria-label={t('alt.sequence', { list })} className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {q.sequence.map((n, i) => {
            const isGap = i === q.gapIndex
            return (
              <span
                key={i}
                className={`grid size-14 place-items-center rounded-btn text-3xl font-display font-semibold sm:size-16 sm:text-4xl ${
                  isGap && !solved
                    ? 'border-4 border-dashed border-primary bg-primary-soft text-primary-dark contrast:border-black contrast:bg-white'
                    : isGap
                      ? 'border-4 border-correct bg-surface text-correct contrast:border-black contrast:text-black'
                      : 'border-4 border-line bg-surface contrast:border-black'
                }`}
              >
                {isGap && !solved ? '?' : isGap ? answer : n}
              </span>
            )
          })}
        </div>
      )
    }

    case 'count':
      return <ObjectGroup object={q.object} count={q.count} label={objectsText(t, q.object, q.count)} />

    case 'shape-match':
      return q.cue === 'picture' ? (
        <div role="img" aria-label={t('alt.shape', { shape: shapeWord(t, q.target) })} className="flex justify-center">
          <Shape shape={q.target} color="orange" className="size-28 sm:size-36" />
        </div>
      ) : (
        <p className="text-center">
          <span className="inline-block rounded-full bg-primary-soft px-6 py-2 text-4xl font-display font-semibold text-primary-dark contrast:border-[3px] contrast:border-black contrast:bg-white contrast:text-black sm:text-5xl">
            {shapeWord(t, q.target)}
          </span>
        </p>
      )

    case 'add':
      return (
        <div
          role="img"
          aria-label={t('alt.sum', {
            a: q.a,
            objectA: objectWord(t, q.object, q.a),
            b: q.b,
            objectB: objectWord(t, q.object, q.b),
          })}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5"
        >
          <ObjectGroup object={q.object} count={q.a} />
          <span aria-hidden="true" className={symbol}>
            +
          </span>
          <ObjectGroup object={q.object} count={q.b} />
          <span aria-hidden="true" className={symbol}>
            =
          </span>
          <span aria-hidden="true" className={`${symbol} ${solved ? 'text-correct' : ''}`}>
            {solved ? q.a + q.b : '?'}
          </span>
        </div>
      )

    case 'missing-part':
      return (
        <div
          role="img"
          aria-label={t('alt.missingPart', { a: q.a, object: objectWord(t, q.object, q.a), total: q.total })}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5"
        >
          <ObjectGroup object={q.object} count={q.a} />
          <span aria-hidden="true" className={symbol}>
            +
          </span>
          {solved ? (
            <ObjectGroup object={q.object} count={q.total - q.a} />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-16 place-items-center rounded-btn border-4 border-dashed border-primary bg-primary-soft text-4xl font-display font-semibold text-primary-dark contrast:border-black contrast:bg-white"
            >
              ?
            </span>
          )}
          <span aria-hidden="true" className={symbol}>
            =
          </span>
          <span aria-hidden="true" className="text-5xl font-display font-semibold">
            {q.total}
          </span>
        </div>
      )

    case 'compare':
    case 'number-match':
    case 'shape-sort':
      return null
  }
}
