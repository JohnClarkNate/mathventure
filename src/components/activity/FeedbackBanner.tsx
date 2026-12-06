import { CircleCheck, CircleX, ThumbsUp } from 'lucide-react'
import { useT } from '../../i18n/useT'
import type { Feedback } from './runReducer'

interface FeedbackBannerProps {
  feedback: Feedback
  /** Changes on every answer so a repeated message is announced again. */
  feedbackId: number
}

/**
 * Visible feedback with an icon and text (never color alone), inside a
 * polite live region so screen readers announce it.
 */
export function FeedbackBanner({ feedback, feedbackId }: FeedbackBannerProps) {
  const t = useT()
  // Alternating a trailing no-break space makes identical messages count as new.
  const pad = feedbackId % 2 === 0 ? '' : ' '

  return (
    <div aria-live="polite" aria-atomic="true" className="flex min-h-14 items-center justify-center">
      {feedback === 'correct' && (
        <p key={feedbackId} className="inline-flex animate-pop-in items-center gap-2 rounded-full bg-correct-soft px-5 py-2 text-2xl font-display font-semibold text-correct contrast:border-[3px] contrast:border-black contrast:bg-white contrast:text-black">
          <CircleCheck aria-hidden="true" className="size-8" />
          {t('feedback.correct') + pad}
        </p>
      )}
      {feedback === 'wrong' && (
        <p key={feedbackId} className="inline-flex animate-nudge items-center gap-2 rounded-full bg-wrong-soft px-5 py-2 text-2xl font-display font-semibold text-wrong contrast:border-[3px] contrast:border-black contrast:bg-white contrast:text-black">
          <CircleX aria-hidden="true" className="size-8" />
          {t('feedback.wrong') + pad}
        </p>
      )}
      {feedback === 'step' && (
        <p key={feedbackId} className="inline-flex animate-pop-in items-center gap-2 rounded-full bg-primary-soft px-5 py-2 text-2xl font-display font-semibold text-primary-dark contrast:border-[3px] contrast:border-black contrast:bg-white contrast:text-black">
          <ThumbsUp aria-hidden="true" className="size-7" />
          {t('feedback.step') + pad}
        </p>
      )}
    </div>
  )
}
