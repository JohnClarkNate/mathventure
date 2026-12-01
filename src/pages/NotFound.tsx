import { Link } from 'react-router'
import { useT } from '../i18n/useT'

export function NotFound() {
  const t = useT()
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-black tracking-tight">{t('notFound.title')}</h1>
      <p className="text-lg text-ink-soft">{t('notFound.body')}</p>
      <Link
        to="/"
        className="inline-flex min-h-12 items-center rounded-btn bg-primary px-6 text-lg font-bold text-white hover:bg-primary-dark contrast:bg-black"
      >
        {t('notFound.home')}
      </Link>
    </main>
  )
}
