import type { AvatarColor } from '../../content/profiles'
import { Owl } from './Owl'
import { AVATAR_BG, OWL_AVATAR } from './palette'

interface AvatarProps {
  color: AvatarColor
  className?: string
}

/** A colored owl in a round tile. Decorative: always pair it with the learner's name. */
export function Avatar({ color, className = 'size-12' }: AvatarProps) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-full contrast:ring-2 contrast:ring-black ${className}`}
      style={{ backgroundColor: AVATAR_BG[color] }}
      aria-hidden="true"
    >
      <Owl colors={OWL_AVATAR[color]} className="mt-[12%] h-[92%] w-auto" />
    </span>
  )
}
