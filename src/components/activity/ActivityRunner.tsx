import { ArrowRight, Hand } from 'lucide-react'
import { useEffect, useId, useMemo, useReducer, useRef, useState } from 'react'
import type { TextKey } from '../../i18n/en'
import { useT } from '../../i18n/useT'
import { interactionOf, isChoose, type Interaction } from '../../logic/answers'
import type { Attempt } from '../../logic/rewards'
import { useBuddy, useSettings } from '../../state/contexts'
import { playSound } from '../../state/sound'
import type { Question } from '../../types/content'
import { Mascot, type MascotPose } from '../art/Mascot'
import { buttonClasses } from '../ui/buttonStyles'
import { ChooseTask } from './ChooseTask'
import { FeedbackBanner } from './FeedbackBanner'
import { MatchTask } from './MatchTask'
import { promptText } from './questionText'
import { QuestionVisual } from './QuestionVisual'
import { createRunReducer, initialRun, type Feedback } from './runReducer'
import { SortTask } from './SortTask'

interface ActivityRunnerProps {
  questions: readonly Question[]
  /** Called exactly once, when the learner moves past the last question. */
  onFinished: (attempt: Attempt) => void
}

/** One short "how to play" line per interaction. */
const HOW_TO: Record<Interaction, TextKey> = {
  choose: 'howTo.choose',
  match: 'howTo.match',
  sort: 'howTo.sort',
}

const POSES: Record<Feedback, MascotPose> = {
  none: 'thinking',
  step: 'happy',
  wrong: 'encouraging',
  correct: 'happy',
}

export function ActivityRunner({ questions, onFinished }: ActivityRunnerProps) {
  const t = useT()
  const { settings } = useSettings()
  const buddy = useBuddy()
  const reducer = useMemo(() => createRunReducer(questions), [questions])
  const [state, dispatch] = useReducer(reducer, undefined, initialRun)
  // A new shuffle each time the level is played.
  const [seed] = useState(() => Math.floor(Math.random() * 1_000_000))
  const finished = useRef(false)
  const howToId = useId()

  const question = questions[state.index]
  const total = questions.length

  // Sound for each answer (the sound setting is checked inside playSound).
  const lastFeedbackId = useRef(0)
  useEffect(() => {
    if (state.feedbackId === lastFeedbackId.current) return
    lastFeedbackId.current = state.feedbackId
    if (state.feedback === 'correct' || state.feedback === 'step') playSound('correct', settings.sound)
    if (state.feedback === 'wrong') playSound('wrong', settings.sound)
  }, [state.feedbackId, state.feedback, settings.sound])

  // Focus the prompt when a new question appears (not on the first one: the page heading has focus).
  const promptRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (state.index > 0) promptRef.current?.focus()
  }, [state.index])

  // Focus the Next button when it appears.
  const nextRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (state.phase === 'correct') nextRef.current?.focus()
  }, [state.phase])

  function handleNext() {
    if (state.phase !== 'correct') return
    const isLast = state.index + 1 >= total
    if (isLast && !finished.current) {
      finished.current = true
      playSound('complete', settings.sound)
      onFinished({ correct: state.correctCount, total })
    }
    dispatch({ type: 'next' })
  }

  if (!question || state.phase === 'finished') return null
  const isLast = state.index + 1 >= total

  return (
    <div className="flex flex-col gap-5">
      {/* progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-extrabold">{t('activity.progress', { n: state.index + 1, total })}</p>
        <ol aria-hidden="true" className="flex gap-2 simple:hidden">
          {questions.map((q, i) => (
            <li
              key={q.id}
              className={`size-4 rounded-full ${
                i < state.index
                  ? 'bg-primary contrast:bg-black'
                  : i === state.index
                    ? 'bg-primary ring-4 ring-primary/30 contrast:bg-black'
                    : 'bg-line'
              }`}
            />
          ))}
        </ol>
      </div>

      <section className="flex flex-col gap-6 rounded-card bg-surface p-4 shadow-[0_6px_0_var(--color-line)] contrast:border-[3px] contrast:border-black contrast:shadow-none sm:p-8">
        <div className="flex items-center gap-3 sm:gap-5">
          <Mascot shape={buddy} pose={POSES[state.feedback]} className="h-20 w-auto shrink-0 simple:hidden sm:h-24" />
          <div className="flex flex-col gap-1.5">
            <h2
              ref={promptRef}
              tabIndex={-1}
              aria-describedby={howToId}
              className="text-2xl font-black outline-none sm:text-3xl"
            >
              {promptText(t, question)}
            </h2>
            <p
              id={howToId}
              className="inline-flex items-start gap-2 text-lg font-bold text-primary-dark contrast:text-black"
            >
              <Hand aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
              <span>
                <span className="sr-only">{t('howTo.label')}: </span>
                {t(HOW_TO[interactionOf(question)])}
              </span>
            </p>
          </div>
        </div>

        <QuestionVisual question={question} solved={state.phase !== 'answering'} />

        {isChoose(question) && (
          <ChooseTask key={question.id} question={question} state={state} dispatch={dispatch} seed={seed} />
        )}
        {question.type === 'number-match' && (
          <MatchTask key={question.id} question={question} state={state} dispatch={dispatch} seed={seed} />
        )}
        {question.type === 'shape-sort' && (
          <SortTask key={question.id} question={question} state={state} dispatch={dispatch} />
        )}

        <FeedbackBanner feedback={state.feedback} feedbackId={state.feedbackId} />

        {state.phase === 'correct' && (
          <button
            ref={nextRef}
            type="button"
            onClick={handleNext}
            className={buttonClasses('primary', 'lg', 'self-center')}
          >
            {t(isLast ? 'activity.finish' : 'activity.next')}
            <ArrowRight aria-hidden="true" className="size-7" />
          </button>
        )}
      </section>
    </div>
  )
}
