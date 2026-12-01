import { ArrowRight, Lock, Star, Trophy } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeading } from '../components/ui/PageHeading'
import { StarRating } from '../components/ui/StarRating'
import { ACHIEVEMENTS } from '../content/achievements'
import { LEVEL_NAME_KEYS, SUBJECT_INFO } from '../content/subjects'
import { useT } from '../i18n/useT'
import { totalStars } from '../logic/achievements'
import { isLevelUnlocked, levelResult, subjectStars } from '../logic/progression'
import { useProfile } from '../state/contexts'
import { LEVEL_ORDER } from '../types/content'

const MAX_STARS = SUBJECT_INFO.length * LEVEL_ORDER.length * 3

/** Total XP, stars and badges, then every level's stars and best score. */
export function Progress() {
  const t = useT()
  const { activeProfile, progress } = useProfile()
  if (!activeProfile) return null
  const badges = ACHIEVEMENTS.filter((a) => progress.achievements[a.id]).length

  const summary = [
    { label: t('progress.xp'), value: t('xp.amount', { xp: progress.xp }), icon: Star },
    {
      label: t('progress.stars'),
      value: t('common.xOfY', { x: totalStars(progress), y: MAX_STARS }),
      icon: Star,
    },
    { label: t('nav.badges'), value: t('common.xOfY', { x: badges, y: ACHIEVEMENTS.length }), icon: Trophy },
  ]

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6">
      <PageHeading title={t('progress.title', { name: activeProfile.name })} />

      <dl className="grid gap-3 sm:grid-cols-3">
        {summary.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-card bg-surface p-4 shadow-[0_6px_0_var(--color-line)] contrast:border-[3px] contrast:border-black contrast:shadow-none"
          >
            <Icon
              aria-hidden="true"
              className="size-10 shrink-0 rounded-full bg-sun-soft p-2 text-sun-dark contrast:bg-white contrast:text-black"
            />
            <div className="flex flex-col-reverse">
              <dt className="font-bold text-ink-soft contrast:text-black">{label}</dt>
              <dd className="text-2xl font-black">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="grid gap-4 md:grid-cols-2">
        {SUBJECT_INFO.map((subject) => {
          const { stars, max } = subjectStars(progress, subject.id)
          return (
            <section
              key={subject.id}
              aria-labelledby={`progress-${subject.id}`}
              className="flex flex-col gap-3 rounded-card bg-surface p-5 shadow-[0_6px_0_var(--color-line)] contrast:border-[3px] contrast:border-black contrast:shadow-none"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={`progress-${subject.id}`} className="text-2xl font-black">
                  {t(subject.placeKey)}
                  <span className="block text-base font-bold text-ink-soft contrast:text-black">
                    {t(subject.nameKey)}
                  </span>
                </h2>
                <p className="font-extrabold">{t('map.stars', { stars, max })}</p>
              </div>

              <ul className="flex flex-col divide-y-2 divide-line contrast:divide-black">
                {LEVEL_ORDER.map((level) => {
                  const result = levelResult(progress, subject.id, level)
                  const unlocked = isLevelUnlocked(progress, subject.id, level)
                  return (
                    <li key={level} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
                      <span className="text-lg font-extrabold">{t(LEVEL_NAME_KEYS[level])}</span>
                      {result?.completed ? (
                        <span className="flex items-center gap-3">
                          <StarRating stars={result.stars} className="size-6" />
                          <span className="font-bold">
                            {t('level.best', { correct: result.bestCorrect, total: result.total })}
                          </span>
                        </span>
                      ) : unlocked ? (
                        <span className="font-bold text-ink-soft contrast:text-black">{t('progress.notPlayed')}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-bold text-ink-soft contrast:text-black">
                          <Lock aria-hidden="true" className="size-5" />
                          {t('level.locked')}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>

              <Link
                to={`/subject/${subject.id}`}
                className="inline-flex min-h-12 items-center gap-2 self-start rounded-btn px-2 font-extrabold text-primary-dark hover:bg-paper-dark contrast:text-black"
              >
                {t('progress.open', { place: t(subject.placeKey) })}
                <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </section>
          )
        })}
      </div>
    </main>
  )
}
