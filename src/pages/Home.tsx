import { useT } from '../i18n/useT'

// Phase 0 shell. The full homepage (owl, Start Learning) is built in Phase 1.
export function Home() {
  const t = useT()
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{t('app.title')}</h1>
      <p className="text-lg text-ink-soft">{t('home.tagline')}</p>
    </main>
  )
}
