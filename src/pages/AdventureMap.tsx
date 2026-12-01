import { PageHeading } from '../components/ui/PageHeading'
import { SUBJECT_INFO } from '../content/subjects'
import { useT } from '../i18n/useT'
import { useProfile } from '../state/contexts'

// Phase 1: lists the four places. Phase 2 replaces this with the illustrated
// map, where each place becomes a button into its subject.
export function AdventureMap() {
  const t = useT()
  const { activeProfile } = useProfile()
  if (!activeProfile) return null

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-2">
        <PageHeading title={t('map.title', { name: activeProfile.name })} />
        <p className="text-xl text-ink-soft contrast:text-black">{t('map.intro')}</p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {SUBJECT_INFO.map((subject) => (
          <li
            key={subject.id}
            className="rounded-card bg-surface p-6 contrast:border-[3px] contrast:border-black"
          >
            <p className="text-2xl font-black">{t(subject.placeKey)}</p>
            <p className="text-lg text-ink-soft contrast:text-black">{t(subject.nameKey)}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
