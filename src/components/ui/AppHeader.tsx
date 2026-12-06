import { ChartColumn, House, Map as MapIcon, Settings, Trophy } from 'lucide-react'
import { Link } from 'react-router'
import { useT } from '../../i18n/useT'
import { useProfile } from '../../state/contexts'
import { Avatar } from '../art/Avatar'
import { NavItem } from './NavItem'
import { XpBadge } from './XpBadge'

/** Header on every page except Home and Profiles. */
export function AppHeader() {
  const t = useT()
  const { activeProfile, progress } = useProfile()

  return (
    <header className="border-b-2 border-line bg-surface contrast:border-b-[3px] contrast:border-black">
      <nav
        aria-label={t('nav.mainMenu')}
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2"
      >
        <div className="flex flex-wrap items-center gap-1">
          {activeProfile ? (
            <>
              <NavItem to="/map" icon={MapIcon} label={t('nav.map')} />
              <NavItem to="/achievements" icon={Trophy} label={t('nav.badges')} />
              <NavItem to="/progress" icon={ChartColumn} label={t('nav.progress')} />
            </>
          ) : (
            <NavItem to="/" icon={House} label={t('nav.home')} />
          )}
          <NavItem to="/settings" icon={Settings} label={t('nav.settings')} />
        </div>

        {activeProfile && (
          <div className="flex items-center gap-2">
            <XpBadge xp={progress.xp} />
            <Link
              to="/profiles"
              aria-label={t('nav.switchLearner', { name: activeProfile.name })}
              className="inline-flex min-h-12 items-center gap-2 rounded-full py-1 pr-4 pl-1 font-extrabold hover:bg-paper-dark"
            >
              <Avatar character={activeProfile.character} className="size-10" />
              <span aria-hidden="true">{activeProfile.name}</span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
