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
      <path d="M50 28C40 18 14 20 12 48C10 74 30 94 50 88C70 94 90 74 88 48C86 20 60 18 50 28Z" fill="#cf5f50" />
      <path d="M50 28C60 18 86 20 88 48C90 74 70 94 50 88Z" fill="#b04c40" />
      <ellipse cx="30" cy="44" rx="7" ry="11" fill="#e8978c" transform="rotate(20 30 44)" />
      <path d="M50 30C50 22 52 14 56 8" stroke="#6b4a2b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M54 18C62 6 78 8 80 12C74 22 62 24 54 18Z" fill="#6a9e6f" />
    </g>
  ),
  star: (
    <g>
      <path
        d="M50 6L62 36L94 38L69 58L78 90L50 72L22 90L31 58L6 38L38 36Z"
        fill="#e2b451"
        stroke="#c39434"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M50 20L57 39L76 40L61 52L50 72Z" fill="#efcd7e" />
    </g>
  ),
  block: (
    <g>
      <rect x="12" y="12" width="76" height="76" rx="10" fill="#5b7fb8" />
      <path d="M12 22A10 10 0 0 1 22 12H78A10 10 0 0 1 88 22V30H12Z" fill="#86a3d0" />
      <path d="M88 30V78A10 10 0 0 1 78 88H70V30Z" fill="#4a6aa0" />
      <rect x="28" y="40" width="26" height="26" rx="5" fill="#a9bfe0" />
    </g>
  ),
  fish: (
    <g>
      <path d="M72 50L96 28V72Z" fill="#c97a45" />
      <ellipse cx="44" cy="50" rx="36" ry="24" fill="#dd9461" />
      <path d="M44 26C64 26 80 38 80 50H8C8 38 24 26 44 26Z" fill="#e6ad80" />
      <path d="M40 34Q50 50 40 66" stroke="#c97a45" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="44" r="6" fill="#fff" />
      <circle cx="21" cy="44" r="3.5" fill="#1d1d1d" />
    </g>
  ),
  flower: (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="50" cy="26" rx="15" ry="21" fill="#d9849f" transform={`rotate(${angle} 50 50)`} />
      ))}
      {[36, 108, 180, 252, 324].map((angle) => (
        <ellipse key={angle} cx="50" cy="30" rx="9" ry="14" fill="#e9b0c4" transform={`rotate(${angle} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="14" fill="#e2b451" />
      <circle cx="46" cy="46" r="4" fill="#f1dca0" />
    </g>
  ),
}
