import { TriangleAlert } from 'lucide-react'
import { useT } from '../../i18n/useT'
import { useProfile } from '../../state/contexts'

/** Shown on every page when progress can't be saved. */
export function StorageWarning() {
  const t = useT()
  const { saveFailed } = useProfile()
  if (!saveFailed) return null

  return (
    <div
      role="alert"
      className="flex items-center justify-center gap-3 bg-warning px-4 py-3 text-center font-bold text-ink contrast:border-b-[3px] contrast:border-black contrast:bg-white contrast:text-black"
    >
      <TriangleAlert aria-hidden="true" className="size-6 shrink-0" />
      <span>{t('storage.warning')}</span>
    </div>
  )
}
