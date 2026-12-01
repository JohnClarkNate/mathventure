import { useId } from 'react'
import { OWL_MASCOT, type OwlColors } from './palette'

interface OwlProps {
  colors?: OwlColors
  /** Draw the branch the owl sits on. */
  branch?: boolean
  className?: string
  /** Text alternative. Omit when the owl is decorative. */
  label?: string
}

/**
 * The Mathventure owl, flat 2D illustration.
 * Phase 2 adds poses (happy, thinking, encouraging).
 */
export function Owl({ colors = OWL_MASCOT, branch = false, className, label }: OwlProps) {
  const clipId = useId()
  const c = colors
  return (
    <svg
      viewBox={branch ? '0 0 200 222' : '0 4 200 206'}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M100 30C150 30 172 72 170 122C168 176 140 200 100 200C60 200 32 176 30 122C28 72 50 30 100 30Z" />
        </clipPath>
      </defs>

      {/* ear tufts */}
      <path d="M46 62L54 14L88 44Z" fill={c.body} />
      <path d="M154 62L146 14L112 44Z" fill={c.shade} />

      {/* body with shaded right side */}
      <path
        d="M100 30C150 30 172 72 170 122C168 176 140 200 100 200C60 200 32 176 30 122C28 72 50 30 100 30Z"
        fill={c.body}
      />
      <g clipPath={`url(#${clipId})`}>
        <ellipse cx="190" cy="120" rx="60" ry="110" fill={c.shade} opacity=".35" />
      </g>

      {/* wings */}
      <path d="M38 108C20 140 30 182 66 194C54 166 52 136 38 108Z" fill={c.shade} />
      <path d="M162 108C180 140 170 182 134 194C146 166 148 136 162 108Z" fill={c.shade} />

      {/* belly with feather marks */}
      <ellipse cx="100" cy="150" rx="46" ry="46" fill={c.belly} />
      <g fill="none" stroke={c.belly2} strokeWidth="4" strokeLinecap="round">
        <path d="M78 136q6 7 12 0" />
        <path d="M110 136q6 7 12 0" />
        <path d="M94 156q6 7 12 0" />
        <path d="M78 174q6 7 12 0" />
        <path d="M110 174q6 7 12 0" />
      </g>

      {/* face discs and eyes */}
      <circle cx="72" cy="88" r="32" fill={c.face} />
      <circle cx="128" cy="88" r="32" fill={c.face} />
      <circle cx="72" cy="88" r="23" fill="#fff" />
      <circle cx="128" cy="88" r="23" fill="#fff" />
      <circle cx="76" cy="91" r="12" fill="#1d1d1d" />
      <circle cx="124" cy="91" r="12" fill="#1d1d1d" />
      <circle cx="72" cy="86" r="4" fill="#fff" />
      <circle cx="120" cy="86" r="4" fill="#fff" />

      {/* beak */}
      <path d="M90 108H110L100 126Z" fill={c.beak} />
      <path d="M100 126L105 117H95Z" fill={c.beakShade} />

      {branch && <rect x="14" y="202" width="172" height="14" rx="7" fill="#6b4a2b" />}

      {/* feet */}
      <g fill={c.beak}>
        <ellipse cx="74" cy="202" rx="6" ry="8" />
        <ellipse cx="86" cy="202" rx="6" ry="8" />
        <ellipse cx="114" cy="202" rx="6" ry="8" />
        <ellipse cx="126" cy="202" rx="6" ry="8" />
      </g>
    </svg>
  )
}
