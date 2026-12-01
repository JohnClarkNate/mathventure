import { Link } from 'react-router'
import { buttonClasses } from '../components/ui/buttonStyles'
import { PageHeading } from '../components/ui/PageHeading'
import { useT } from '../i18n/useT'

export function NotFound() {
  const t = useT()
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
      <PageHeading title={t('notFound.title')} className="text-3xl sm:text-4xl" />
      <p className="text-lg text-ink-soft contrast:text-black">{t('notFound.body')}</p>
      <Link to="/" className={buttonClasses('primary', 'md')}>
        {t('notFound.home')}
      </Link>
    </main>
  )
}
