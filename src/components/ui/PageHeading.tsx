import { useEffect, useRef, type ReactNode } from 'react'
import { useT } from '../../i18n/useT'

interface PageHeadingProps {
  /** Used for the browser tab title. */
  title: string
  children?: ReactNode
  className?: string
}

/**
 * The page's <h1>. On mount it receives focus (so keyboard and screen-reader
 * users start at the new page) and sets document.title.
 */
export function PageHeading({ title, children, className = '' }: PageHeadingProps) {
  const t = useT()
  const ref = useRef<HTMLHeadingElement>(null)
  const appTitle = t('app.title')

  useEffect(() => {
    document.title = title === appTitle ? appTitle : `${title} · ${appTitle}`
  }, [title, appTitle])

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return (
    <h1
      ref={ref}
      tabIndex={-1}
      className={`text-4xl font-display font-semibold tracking-tight outline-none sm:text-5xl ${className}`}
    >
      {children ?? title}
    </h1>
  )
}
