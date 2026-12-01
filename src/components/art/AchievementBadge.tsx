import {
  Apple,
  Compass,
  Footprints,
  Hash,
  Lock,
  Plus,
  Shapes,
  Sparkles,
  Star,
  type LucideIcon,
} from 'lucide-react'
import type { AchievementId } from '../../types/progress'

const ICONS: Record<AchievementId, LucideIcon> = {
  'first-steps': Footprints,
  perfect: Sparkles,
  explorer: Compass,
  'numbers-champion': Hash,
  'counting-champion': Apple,
  'shapes-champion': Shapes,
  'addition-champion': Plus,
  'star-collector': Star,
}

interface AchievementBadgeProps {
  id: AchievementId
  earned: boolean
  className?: string
}

/**
 * A round medal. Earned: gold with the badge icon. Not earned: grey with a lock,
 * so the difference never depends on color alone. Decorative; the parent gives the text.
 */
export function AchievementBadge({ id, earned, className = 'size-20' }: AchievementBadgeProps) {
  const Icon = earned ? ICONS[id] : Lock
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center rounded-full border-[6px] ${className} ${
        earned
          ? 'border-sun-dark bg-sun text-ink shadow-[0_4px_0_var(--color-sun-dark)] contrast:border-black contrast:bg-white contrast:shadow-none'
          : 'border-dashed border-line bg-paper-dark text-ink-soft contrast:border-black contrast:bg-white contrast:text-black'
      }`}
    >
      <Icon className="size-1/2" strokeWidth={2.5} />
    </span>
  )
}
