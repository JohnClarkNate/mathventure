import { House, Settings } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Avatar } from '../components/art/Avatar'
import { NavItem } from '../components/ui/NavItem'
import { PageHeading } from '../components/ui/PageHeading'
import { XpBadge } from '../components/ui/XpBadge'
import { PROFILES } from '../content/profiles'
import { useT } from '../i18n/useT'
import { useProfile } from '../state/contexts'

export function Profiles() {
  const t = useT()
  const navigate = useNavigate()
  const { activeProfile, progressFor, selectProfile } = useProfile()

  function choose(profileId: string) {
    selectProfile(profileId)
    navigate('/map')
  }

  return (
    <div className="flex min-h-svh flex-col">
      <nav aria-label={t('nav.mainMenu')} className="flex justify-between px-4 py-2">
        <NavItem to="/" icon={House} label={t('nav.home')} />
        <NavItem to="/settings" icon={Settings} label={t('nav.settings')} />
      </nav>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center gap-8 px-4 pt-4 pb-16 animate-page-in">
        <div className="flex flex-col gap-2 text-center">
          <PageHeading title={t('profiles.title')} />
          <p className="text-xl text-ink-soft contrast:text-black">{t('profiles.intro')}</p>
        </div>

        <ul className="grid w-full grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {PROFILES.map((profile) => {
            const isActive = activeProfile?.id === profile.id
            return (
              <li key={profile.id}>
                <button
                  type="button"
                  onClick={() => choose(profile.id)}
                  aria-label={
                    t('profiles.choose', { name: profile.name }) +
                    (isActive ? `. ${t('profiles.current')}` : '')
                  }
                  className={`mascot-hover relative flex w-full flex-col items-center gap-3 rounded-card border-4 bg-surface p-4 shadow-card transition-[box-shadow,transform] hover:-translate-y-1 hover:shadow-card-hover contrast:border-black contrast:shadow-none sm:p-6 ${
                    isActive ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  {isActive && (
                    <span className="absolute -top-4 rounded-full bg-primary px-3 py-1 text-sm font-bold text-white contrast:bg-black">
                      {t('profiles.current')}
                    </span>
                  )}
                  <Avatar character={profile.character} className="size-24 sm:size-32 simple:size-20" />
                  <span className="text-2xl font-display font-semibold">{profile.name}</span>
                  <XpBadge xp={progressFor(profile.id).xp} />
                </button>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}
