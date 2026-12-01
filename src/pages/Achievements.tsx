import { AchievementBadge } from '../components/art/AchievementBadge'
import { PageHeading } from '../components/ui/PageHeading'
import { ACHIEVEMENTS } from '../content/achievements'
import { useT } from '../i18n/useT'
import { useProfile, useSettings } from '../state/contexts'

/** All badges: earned ones with their date, the rest with how to earn them. */
export function Achievements() {
  const t = useT()
  const { progress } = useProfile()
  const { settings } = useSettings()
  const earnedCount = ACHIEVEMENTS.filter((a) => progress.achievements[a.id]).length
  const dateFormat = new Intl.DateTimeFormat(settings.language === 'fil' ? 'fil-PH' : 'en-US', {
    dateStyle: 'medium',
  })

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6">
      <div className="flex flex-col gap-1">
        <PageHeading title={t('badges.title')} />
        <p className="text-xl text-ink-soft contrast:text-black">
          {t('badges.intro', { earned: earnedCount, total: ACHIEVEMENTS.length })}
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((a) => {
          const date = progress.achievements[a.id]
          return (
            <li
              key={a.id}
              className={`flex flex-col items-center gap-2 rounded-card p-5 text-center contrast:border-[3px] contrast:border-black ${
                date ? 'bg-surface shadow-[0_6px_0_var(--color-line)] contrast:shadow-none' : 'bg-paper-dark'
              }`}
            >
              <AchievementBadge id={a.id} earned={Boolean(date)} />
              <h2 className="text-xl font-black">{t(a.nameKey)}</h2>
              <p className="text-ink-soft contrast:text-black">{t(a.descKey)}</p>
              <p className={`font-extrabold ${date ? 'text-correct contrast:text-black' : ''}`}>
                {date ? t('badges.earned', { date: dateFormat.format(new Date(date)) }) : t('badges.notYet')}
              </p>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
