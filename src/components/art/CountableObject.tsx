import type { ReactNode } from 'react'
import type { ObjectId } from '../../types/content'

interface CountableObjectProps {
  object: ObjectId
  className?: string
}

/**
 * One countable object, drawn in a 100 × 100 box.
 * Always decorative: the parent gives the group a text label such as "7 apples".
 */
export function CountableObject({ object, className = 'size-12' }: CountableObjectProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      {ART[object]}
    </svg>
  )
}

const ART: Record<ObjectId, ReactNode> = {
  apple: (
    <g>
      <path d="M50 28C40 18 14 20 12 48C10 74 30 94 50 88C70 94 90 74 88 48C86 20 60 18 50 28Z" fill="#e0453a" />
      <path d="M50 28C60 18 86 20 88 48C90 74 70 94 50 88Z" fill="#c4352c" />
      <ellipse cx="30" cy="44" rx="7" ry="11" fill="#f2897f" transform="rotate(20 30 44)" />
      <path d="M50 30C50 22 52 14 56 8" stroke="#6b4a2b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M54 18C62 6 78 8 80 12C74 22 62 24 54 18Z" fill="#43a35c" />
    </g>
  ),
  star: (
    <g>
      <path
        d="M50 6L62 36L94 38L69 58L78 90L50 72L22 90L31 58L6 38L38 36Z"
        fill="#f6c445"
        stroke="#e0a516"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M50 20L57 39L76 40L61 52L50 72Z" fill="#fbd96d" />
    </g>
  ),
  block: (
    <g>
      <rect x="12" y="12" width="76" height="76" rx="10" fill="#3d86d6" />
      <path d="M12 22A10 10 0 0 1 22 12H78A10 10 0 0 1 88 22V30H12Z" fill="#6aa7e8" />
      <path d="M88 30V78A10 10 0 0 1 78 88H70V30Z" fill="#2c6cb4" />
      <rect x="28" y="40" width="26" height="26" rx="5" fill="#8fbdf0" />
    </g>
  ),
  fish: (
    <g>
      <path d="M72 50L96 28V72Z" fill="#e8740c" />
      <ellipse cx="44" cy="50" rx="36" ry="24" fill="#f6922a" />
      <path d="M44 26C64 26 80 38 80 50H8C8 38 24 26 44 26Z" fill="#f8a94f" />
      <path d="M40 34Q50 50 40 66" stroke="#e8740c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="44" r="6" fill="#fff" />
      <circle cx="21" cy="44" r="3.5" fill="#1d1d1d" />
    </g>
  ),
  flower: (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="50" cy="26" rx="15" ry="21" fill="#ec6ba0" transform={`rotate(${angle} 50 50)`} />
      ))}
      {[36, 108, 180, 252, 324].map((angle) => (
        <ellipse key={angle} cx="50" cy="30" rx="9" ry="14" fill="#f39cc0" transform={`rotate(${angle} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="14" fill="#f6c445" />
      <circle cx="46" cy="46" r="4" fill="#fbe08f" />
    </g>
  ),
}
