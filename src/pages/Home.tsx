import { Settings } from 'lucide-react'
import { Link } from 'react-router'
import { Mascot } from '../components/art/Mascot'
import { buttonClasses } from '../components/ui/buttonStyles'
import { NavItem } from '../components/ui/NavItem'
import { PageHeading } from '../components/ui/PageHeading'
import { MASCOT_SHAPES } from '../content/mascots'
import { useT } from '../i18n/useT'

export function Home() {
  const t = useT()
  return (
    <div className="flex min-h-svh flex-col">
      <nav aria-label={t('nav.mainMenu')} className="flex justify-end px-4 py-2">
        <NavItem to="/settings" icon={Settings} label={t('nav.settings')} />
      </nav>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-4 pb-16 text-center animate-page-in">
        <div className="grid w-full max-w-xl grid-cols-4 items-end simple:max-w-sm">
          {MASCOT_SHAPES.map((shape) => (
            <Mascot key={shape} shape={shape} ground className="mascot-hover h-auto w-full" />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <PageHeading title={t('app.title')} className="text-5xl sm:text-6xl" />
          <p className="text-xl text-ink-soft contrast:text-black sm:text-2xl">{t('home.tagline')}</p>
        </div>
        <Link to="/profiles" className={buttonClasses('primary', 'lg', 'mt-2')}>
          {t('home.start')}
        </Link>
      </main>
    </div>
  )
}
