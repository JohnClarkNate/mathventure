import { CircleCheck, LockOpen, Map as MapIcon, RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { findAchievement } from '../../content/achievements'
import { LEVEL_NAME_KEYS } from '../../content/subjects'
import { useT } from '../../i18n/useT'
import { startPath } from '../../logic/lessons'
import { nextLevel } from '../../logic/progression'
import { useBuddy } from '../../state/contexts'
import type { Attempt, AttemptOutcome } from '../../logic/rewards'
import type { LevelId, SubjectId } from '../../types/content'
import { AchievementBadge } from '../art/AchievementBadge'
import { Mascot } from '../art/Mascot'
import { buttonClasses } from '../ui/buttonStyles'
import { StarRating } from '../ui/StarRating'

interface LevelCompleteProps {
  subject: SubjectId
  level: LevelId
  attempt: Attempt
  outcome: AttemptOutcome
  onPlayAgain: () => void
}

/** End-of-level screen: score, best score, stars, XP, new badges and what opened. */
export function LevelComplete({ subject, level, attempt, outcome, onPlayAgain }: LevelCompleteProps) {
  const t = useT()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const buddy = useBuddy()
  const { result, xpGained, newAchievements, newlyUnlocked } = outcome
  const needed = Math.ceil((attempt.total * 80) / 100)
  // The next level is open once this one has ever been passed.
  const next = nextLevel(level)
  const nextOpen = next && result.passed ? next : null

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section className="flex flex-col items-center gap-5 rounded-card bg-surface p-6 text-center shadow-card contrast:border-[3px] contrast:border-black contrast:shadow-none sm:p-10">
      <Mascot shape={buddy} pose="happy" className="h-28 w-auto simple:hidden sm:h-36" />
      <h2 ref={headingRef} tabIndex={-1} className="text-4xl font-display font-semibold outline-none sm:text-5xl">
        {t('complete.title')}
      </h2>

      <StarRating stars={result.stars} animated className="size-12 sm:size-14" />

      <div className="flex flex-col gap-1 text-xl">
        <p className="font-bold">{t('complete.thisTime', { correct: attempt.correct, total: attempt.total })}</p>
        <p className="text-ink-soft contrast:text-black">
          {t('complete.best', { correct: result.bestCorrect, total: result.total })}
        </p>
      </div>

      {result.passed ? (
        <p className="inline-flex items-center gap-2 text-xl font-bold text-correct contrast:text-black">
          <CircleCheck aria-hidden="true" className="size-7" />
          {t('complete.passed')}
        </p>
      ) : (
        <p className="text-lg font-bold">{t('complete.notPassed', { needed })}</p>
      )}

      <p className="animate-pop-in rounded-full bg-sun-soft px-5 py-2 text-2xl [animation-delay:1s] font-display font-semibold contrast:border-[3px] contrast:border-black contrast:bg-white">
        {xpGained > 0 ? t('complete.xp', { xp: xpGained }) : t('complete.bestKept')}
      </p>

      {newlyUnlocked && (
        <p className="inline-flex items-center gap-2 text-xl font-bold text-primary-dark contrast:text-black">
          <LockOpen aria-hidden="true" className="size-7" />
          {t('complete.unlocked', { level: t(LEVEL_NAME_KEYS[newlyUnlocked]) })}
        </p>
      )}

      {newAchievements.length > 0 && (
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-2xl font-display font-semibold">{t('complete.newBadges')}</h3>
          <ul className="flex flex-wrap justify-center gap-4">
            {newAchievements.map((id) => {
              const info = findAchievement(id)
              return (
                <li key={id} className="flex w-32 animate-pop-in flex-col items-center gap-2 [animation-delay:1.2s]">
                  <AchievementBadge id={id} earned />
                  <span className="font-bold">{t(info.nameKey)}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <div className="mt-2 flex w-full flex-wrap justify-center gap-3">
        {nextOpen && (
          <Link to={startPath(outcome.progress, subject, nextOpen)} className={buttonClasses('primary', 'lg')}>
            {t('complete.nextLevel')}
          </Link>
        )}
        <button type="button" onClick={onPlayAgain} className={buttonClasses(nextOpen ? 'secondary' : 'primary', 'lg')}>
          <RotateCcw aria-hidden="true" className="size-6" />
          {t('level.playAgain')}
        </button>
        <Link to="/map" className={buttonClasses('secondary', 'lg')}>
          <MapIcon aria-hidden="true" className="size-6" />
          {t('complete.map')}
        </Link>
      </div>
    </section>
  )
}
