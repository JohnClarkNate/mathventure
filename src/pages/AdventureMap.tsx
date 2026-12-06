import { Star } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { MapScene } from '../components/art/MapScene'
import { PageHeading } from '../components/ui/PageHeading'
import { SUBJECT_INFO } from '../content/subjects'
import { useT } from '../i18n/useT'
import { subjectStars } from '../logic/progression'
import { useProfile, useSettings } from '../state/contexts'

/**
 * The illustrated map. Each place is a real link, in path order.
 * Wide screens: links sit on the map. Phones and simple-screen mode:
 * links are a list (the picture is hidden in simple mode).
 */
export function AdventureMap() {
  const t = useT()
  const { activeProfile, progress } = useProfile()
  const { settings } = useSettings()
  if (!activeProfile) return null
  const overlay = !settings.simplified

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-6">
      <div className="flex flex-col gap-1">
        <PageHeading title={t('map.title', { name: activeProfile.name })} />
        <p className="text-xl text-ink-soft contrast:text-black">{t('map.intro')}</p>
      </div>

      <div className="relative">
        {overlay && (
          <MapScene className="block h-auto w-full rounded-card border-4 border-surface shadow-card contrast:border-black contrast:shadow-none" />
        )}

        <ol
          aria-label={t('map.places')}
          className={
            overlay ? 'mt-4 grid gap-3 sm:grid-cols-2 md:mt-0 md:block' : 'grid gap-4 sm:grid-cols-2'
          }
        >
          {SUBJECT_INFO.map((subject, index) => {
            const { stars, max } = subjectStars(progress, subject.id)
            const position = {
              '--x': `${subject.mapPosition.x}%`,
              '--y': `${subject.mapPosition.y}%`,
            } as CSSProperties
            return (
              <li
                key={subject.id}
                style={position}
                className={overlay ? 'md:absolute md:top-(--y) md:left-(--x) md:-translate-x-1/2 md:-translate-y-1/2' : ''}
              >
                <Link
                  to={`/subject/${subject.id}`}
                  className="flex min-h-12 items-center gap-3 rounded-card border-4 border-primary bg-surface px-3 py-2 shadow-card transition-[box-shadow,transform] hover:-translate-y-1 hover:shadow-card-hover contrast:border-black contrast:shadow-none md:whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-lg font-display font-semibold text-white contrast:bg-black"
                  >
                    {index + 1}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-lg font-display font-semibold">{t(subject.placeKey)}</span>
                    <span className="text-ink-soft contrast:text-black">{t(subject.nameKey)}</span>
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-1 font-bold contrast:border-2 contrast:border-black contrast:bg-white">
                    <Star
                      aria-hidden="true"
                      className="size-4 fill-sun text-sun-dark contrast:fill-black contrast:text-black"
                    />
                    <span aria-hidden="true">
                      {stars}/{max}
                    </span>
                    <span className="sr-only">{t('map.stars', { stars, max })}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </main>
  )
}
