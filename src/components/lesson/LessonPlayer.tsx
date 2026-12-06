import { ArrowLeft, ArrowRight, Play, SkipForward, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../i18n/useT'
import { useBuddy, useSettings } from '../../state/contexts'
import { playSound } from '../../state/sound'
import { useReadAloud } from '../../state/useReadAloud'
import type { Lesson, LessonBeat } from '../../types/lesson'
import { FeedbackBanner } from '../activity/FeedbackBanner'
import type { Feedback } from '../activity/runReducer'
import { Mascot, type MascotPose } from '../art/Mascot'
import { buttonClasses } from '../ui/buttonStyles'
import type { TextKey } from '../../i18n/en'
import { LessonAction, type ActionStage } from './LessonActions'
import { LessonPick } from './LessonPick'
import { LessonPictureView } from './LessonPictureView'

interface LessonPlayerProps {
  lesson: Lesson
  /** Called when the child finishes the lesson (true) or skips it (false). */
  onDone: (finished: boolean) => void
}

interface PickState {
  wrong: number[]
  solved: boolean
  feedback: Feedback
  /** Changes on every tap so a repeated message is announced again. */
  feedbackId: number
}

const freshPick: PickState = { wrong: [], solved: false, feedback: 'none', feedbackId: 0 }

function poseFor(beat: LessonBeat, pick: PickState, stage: ActionStage): MascotPose {
  if (beat.type === 'say') return 'happy'
  if (beat.type === 'pick') {
    if (pick.solved) return 'happy'
    return pick.feedback === 'wrong' ? 'encouraging' : 'thinking'
  }
  // Action beats: cheer the child on while they work, then celebrate.
  return stage === 'done' ? 'happy' : 'encouraging'
}

/** What the character says: action beats change their line as the child works through them. */
function lineKeyFor(beat: LessonBeat, stage: ActionStage): TextKey {
  if (beat.type === 'say' || beat.type === 'pick') return beat.line
  if (stage === 'done') return beat.doneLine
  if (stage === 'middle' && beat.type === 'combine') return beat.countLine
  return beat.line
}

/**
 * Plays a lesson one beat at a time. The child sets the pace: nothing moves
 * on by itself, Skip is always there, and practice questions are never scored.
 */
export function LessonPlayer({ lesson, onDone }: LessonPlayerProps) {
  const t = useT()
  const { settings } = useSettings()
  const buddy = useBuddy()
  const [index, setIndex] = useState(0)
  // Each practice question remembers its state, so going Back to a solved one keeps it solved.
  const [picks, setPicks] = useState<Record<number, PickState>>({})
  const pick = picks[index] ?? freshPick
  // How far the child has got with each action beat (counting, building…), also kept for Back.
  const [stages, setStages] = useState<Record<number, ActionStage>>({})
  // For screen readers: the new line when it changes partway through a beat ("4 apples!").
  const [announcement, setAnnouncement] = useState('')
  const stage = stages[index] ?? 'start'

  const beat = lesson.beats[index]
  const total = lesson.beats.length
  const isLast = index + 1 >= total
  const canGoOn = beat.type === 'say' || (beat.type === 'pick' ? pick.solved : stage === 'done')
  const line = t(lineKeyFor(beat, stage))

  // Say each new line aloud (again if the language changes).
  const { canSpeak, say } = useReadAloud()
  useEffect(() => {
    say(line)
  }, [index, line, say])

  // Focus the line when the beat changes (not on the first show: the page heading has focus).
  const lineRef = useRef<HTMLHeadingElement>(null)
  const focusedIndex = useRef(index)
  useEffect(() => {
    if (focusedIndex.current === index) return
    focusedIndex.current = index
    lineRef.current?.focus()
  }, [index])

  // Focus Next right after a beat is finished (not when coming Back to a finished one).
  const nextRef = useRef<HTMLButtonElement>(null)
  const justSolved = useRef(false)
  useEffect(() => {
    if (canGoOn && justSolved.current) nextRef.current?.focus()
    justSolved.current = false
  }, [canGoOn])

  function handleStage(next: ActionStage) {
    if (next === 'done') {
      playSound('correct', settings.sound)
      justSolved.current = true
    }
    setStages((all) => ({ ...all, [index]: next }))
    if (beat.type !== 'say' && beat.type !== 'pick') setAnnouncement(t(lineKeyFor(beat, next)))
  }

  function handlePick(choice: number) {
    if (beat.type !== 'pick' || pick.solved) return
    const right = choice === beat.answer
    playSound(right ? 'correct' : 'wrong', settings.sound)
    // Children who can't read yet hear the feedback too.
    say(t(right ? 'feedback.correct' : 'feedback.wrong'))
    justSolved.current = right
    setPicks((all) => {
      const p = all[index] ?? freshPick
      return {
        ...all,
        [index]: {
          wrong: right ? p.wrong : [...p.wrong, choice],
          solved: right,
          feedback: right ? 'correct' : 'wrong',
          feedbackId: p.feedbackId + 1,
        },
      }
    })
  }

  /** Moves to another beat. The feedback message is cleared, so it isn't shown again on return. */
  function goTo(next: number) {
    setPicks((all) => (all[index] ? { ...all, [index]: { ...all[index], feedback: 'none' } } : all))
    setIndex(next)
    setAnnouncement('')
  }

  function handleNext() {
    if (!canGoOn) return
    if (isLast) {
      onDone(true)
      return
    }
    goTo(index + 1)
  }

  function handleBack() {
    if (index > 0) goTo(index - 1)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg font-bold">{t('lesson.progress', { n: index + 1, total })}</p>
          <ol aria-hidden="true" className="flex gap-2 simple:hidden">
            {lesson.beats.map((_, i) => (
              <li
                key={i}
                className={`size-4 rounded-full ${
                  i < index
                    ? 'bg-primary contrast:bg-black'
                    : i === index
                      ? 'bg-primary ring-4 ring-primary/30 contrast:bg-black'
                      : 'bg-line'
                }`}
              />
            ))}
          </ol>
        </div>
        <button
          type="button"
          onClick={() => onDone(false)}
          aria-label={t('lesson.skipLabel')}
          className={buttonClasses('secondary', 'md')}
        >
          {t('lesson.skip')}
          <SkipForward aria-hidden="true" className="size-5" />
        </button>
      </div>

      <section className="flex flex-col gap-6 rounded-card bg-surface p-4 shadow-card contrast:border-[3px] contrast:border-black contrast:shadow-none sm:p-8">
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
        <div className="flex items-center gap-3 sm:gap-6">
          <Mascot
            shape={beat.speaker ?? buddy}
            pose={poseFor(beat, pick, stage)}
            className="h-16 w-auto shrink-0 simple:hidden sm:h-32"
          />
          {/* Speech bubble, with a small tail pointing at the character. On phones the
              replay button sits under the words, so the words get the full width. */}
          <div className="relative flex flex-1 flex-col items-end gap-2 rounded-card bg-primary-soft py-3 pr-3 pl-4 contrast:border-[3px] contrast:border-black contrast:bg-white simple:flex-row simple:items-center sm:flex-row sm:items-center sm:gap-3 sm:py-5 sm:pr-4 sm:pl-7">
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-2 size-5 -translate-y-1/2 rotate-45 bg-primary-soft simple:hidden contrast:hidden"
            />
            <h2
              key={`${index}-${line}`}
              ref={lineRef}
              tabIndex={-1}
              className="relative w-full animate-pop-in text-xl font-display font-semibold outline-none simple:w-auto simple:flex-1 sm:w-auto sm:flex-1 sm:text-3xl"
            >
              {line}
            </h2>
            {canSpeak && (
              <button
                type="button"
                onClick={() => say(line)}
                aria-label={t('lesson.hearAgain')}
                title={t('lesson.hearAgain')}
                className="relative grid size-12 shrink-0 place-items-center rounded-full bg-surface text-primary-dark shadow-button transition-colors hover:bg-paper-dark contrast:border-[3px] contrast:border-black contrast:text-black contrast:shadow-none sm:size-14"
              >
                <Volume2 aria-hidden="true" className="size-7" />
              </button>
            )}
          </div>
        </div>

        {beat.picture && (
          <div key={`picture-${index}`} className="animate-page-in">
            <LessonPictureView picture={beat.picture} />
          </div>
        )}

        {beat.type !== 'say' && beat.type !== 'pick' && (
          <div key={`action-${index}`} className="animate-page-in">
            <LessonAction beat={beat} stage={stage} onStage={handleStage} say={say} />
          </div>
        )}

        {beat.type === 'pick' && (
          <>
            <LessonPick
              key={`pick-${index}`}
              options={beat.options}
              answer={beat.answer}
              wrong={pick.wrong}
              solved={pick.solved}
              onPick={handlePick}
            />
            <FeedbackBanner feedback={pick.feedback} feedbackId={pick.feedbackId} />
          </>
        )}

        {(index > 0 || canGoOn) && (
          // Back is smaller, so Next stays the obvious way on.
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {index > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className={buttonClasses('secondary', 'md', 'whitespace-nowrap')}
              >
                <ArrowLeft aria-hidden="true" className="size-6" />
                {t('lesson.back')}
              </button>
            )}
            {canGoOn && (
              <button
                ref={nextRef}
                type="button"
                onClick={handleNext}
                className={buttonClasses('primary', 'lg', 'whitespace-nowrap')}
              >
                {t(isLast ? 'lesson.play' : 'lesson.next')}
                {isLast ? (
                  <Play aria-hidden="true" className="size-7" />
                ) : (
                  <ArrowRight aria-hidden="true" className="size-7" />
                )}
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
