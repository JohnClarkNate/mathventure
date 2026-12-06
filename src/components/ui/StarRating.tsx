import { Star } from 'lucide-react'
import { useT } from '../../i18n/useT'

interface StarRatingProps {
  stars: number
  max?: number
  className?: string
  /** Pop the stars in one after another. */
  animated?: boolean
}

/** Filled and outlined stars, with a text label for screen readers. */
export function StarRating({ stars, max = 3, className = 'size-8', animated = false }: StarRatingProps) {
  const t = useT()
  return (
    <span role="img" aria-label={t('stars.label', { stars, max })} className="inline-flex gap-1">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          strokeWidth={2.5}
          style={animated ? { animationDelay: `${300 + i * 220}ms` } : undefined}
          className={`${className} ${animated ? 'animate-pop-in' : ''} ${
            i < stars
              ? 'fill-sun text-sun-dark contrast:fill-black contrast:text-black'
              : 'fill-transparent text-line contrast:text-black'
          }`}
        />
      ))}
    </span>
  )
}
