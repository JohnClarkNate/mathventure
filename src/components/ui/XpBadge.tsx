import { Star } from 'lucide-react'
import { useT } from '../../i18n/useT'

export function XpBadge({ xp }: { xp: number }) {
  const t = useT()
  return (
    <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-sun-soft px-3 font-extrabold text-ink contrast:border-2 contrast:border-black contrast:bg-white">
      <Star aria-hidden="true" className="size-5 fill-sun text-sun-dark contrast:fill-black contrast:text-black" />
      {t('xp.amount', { xp })}
    </span>
  )
}
