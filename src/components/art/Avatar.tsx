import type { MascotShape } from '../../content/mascots'
import { Mascot } from './Mascot'
import { MASCOT_BG } from './palette'

interface AvatarProps {
  character: MascotShape
  className?: string
}

/** A learner's shape character in a round tile. Decorative: always pair it with the learner's name. */
export function Avatar({ character, className = 'size-12' }: AvatarProps) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-full contrast:ring-2 contrast:ring-black ${className}`}
      style={{ backgroundColor: MASCOT_BG[character] }}
      aria-hidden="true"
    >
      <Mascot shape={character} className="mt-[14%] h-[88%] w-auto max-w-none" />
    </span>
  )
}
