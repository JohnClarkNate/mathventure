import { ArrowLeft, CircleCheck, Lock } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { Mascot } from '../components/art/Mascot'
import { buttonClasses } from '../components/ui/buttonStyles'
import { PageHeading } from '../components/ui/PageHeading'
import { StarRating } from '../components/ui/StarRating'
import { LEVEL_NAME_KEYS, findSubject } from '../content/subjects'
import { useT } from '../i18n/useT'
import { isLevelUnlocked, levelResult, previousLevel } from '../logic/progression'
import { useBuddy, useProfile } from '../state/contexts'
import { LEVEL_ORDER } from '../types/content'

/** One subject's three levels, showing locked, open and completed states. */
export function SubjectLevels() {
  const t = useT()
  const { subjectId } = useParams()
  const { progress } = useProfile()
  const buddy = useBuddy()
  const subject = findSubject(subjectId)
  if (!subject) return <Navigate to="/map" replace />

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6">
      <Link
        to="/map"
        className="inline-flex min-h-12 items-center gap-2 self-start rounded-btn px-2 font-extrabold text-primary-dark hover:bg-paper-dark contrast:text-black"
      >
        <ArrowLeft aria-hidden="true" className="size-6" />
        {t('subjectPage.back')}
      </Link>

      <div className="flex items-center gap-4">
        <Mascot shape={buddy} pose="encouraging" className="h-24 w-auto shrink-0 simple:hidden sm:h-28" />
        <div className="flex flex-col gap-1">
          <PageHeading title={t(subject.placeKey)} />
          <p className="text-xl text-ink-soft contrast:text-black">{t(subject.nameKey)}</p>
        </div>
      </div>

      <section aria-labelledby="levels-heading">
        <h2 id="levels-heading" className="sr-only">
          {t('subjectPage.levels')}
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {LEVEL_ORDER.map((level, index) => {
            const levelName = t(LEVEL_NAME_KEYS[level])
            const unlocked = isLevelUnlocked(progress, subject.id, level)
            const result = levelResult(progress, subject.id, level)
            const prev = previousLevel(level)

            return (
              <li
                key={level}
                className={`flex flex-col gap-3 rounded-card border-4 p-5 contrast:border-black ${
                  unlocked
                    ? 'border-transparent bg-surface shadow-[0_6px_0_var(--color-line)] contrast:shadow-none'
                    : 'border-dashed border-line bg-paper-dark'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`grid size-10 shrink-0 place-items-center rounded-full text-xl font-black ${
                      unlocked ? 'bg-primary text-white contrast:bg-black' : 'bg-line text-ink-soft'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-2xl font-black">{levelName}</h3>
                </div>
                <p className="text-lg text-ink-soft contrast:text-black">{t(subject.levelKeys[level])}</p>

                {!unlocked && prev && (
                  <div className="mt-auto flex flex-col gap-1">
                    <p className="inline-flex items-center gap-2 text-lg font-extrabold">
                      <Lock aria-hidden="true" className="size-6" />
                      {t('level.locked')}
                    </p>
                    <p className="text-ink-soft contrast:text-black">
                      {t('level.unlockHint', { level: t(LEVEL_NAME_KEYS[prev]) })}
                    </p>
                  </div>
                )}

                {unlocked && result?.completed && (
                  <div className="flex flex-col gap-1">
                    <StarRating stars={result.stars} />
                    <p className="font-bold">
                      {t('level.best', { correct: result.bestCorrect, total: result.total })}
                    </p>
                    {result.passed && (
                      <p className="inline-flex items-center gap-1.5 font-extrabold text-correct contrast:text-black">
                        <CircleCheck aria-hidden="true" className="size-5" />
                        {t('level.passed')}
                      </p>
                    )}
                  </div>
                )}

                {unlocked && (
                  <Link
                    to={`/play/${subject.id}/${level}`}
                    aria-label={t(result?.completed ? 'level.playAgainLabel' : 'level.playLabel', {
                      level: levelName,
                    })}
                    className={buttonClasses(result?.completed ? 'secondary' : 'primary', 'md', 'mt-auto')}
                  >
                    {t(result?.completed ? 'level.playAgain' : 'level.play')}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}
