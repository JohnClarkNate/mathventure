import { useId } from 'react'
import { OWL_MASCOT, type OwlColors } from './palette'

export type OwlPose = 'idle' | 'happy' | 'thinking' | 'encouraging'

interface OwlProps {
  pose?: OwlPose
  colors?: OwlColors
  /** Draw the branch the owl sits on. */
  branch?: boolean
  className?: string
  /** Text alternative. Omit when the owl is decorative. */
  label?: string
}

const BODY =
  'M100 30C150 30 172 72 170 122C168 176 140 200 100 200C60 200 32 176 30 122C28 72 50 30 100 30Z'
const LEFT_WING = 'M38 108C20 140 30 182 66 194C54 166 52 136 38 108Z'
const RIGHT_WING = 'M162 108C180 140 170 182 134 194C146 166 148 136 162 108Z'

/** Wing rotation (degrees, around the shoulder) for each pose. */
const WINGS: Record<OwlPose, { left: number; right: number }> = {
  idle: { left: 0, right: 0 },
  happy: { left: 140, right: -140 }, // both wings up
  thinking: { left: 0, right: 0 }, // eyes up, thought bubble
  encouraging: { left: 0, right: -130 }, // right wing waving
}

/**
 * The Mathventure owl, flat 2D illustration, in four poses.
 * The viewBox leaves room on both sides for raised wings, so every pose
 * keeps the same size and position.
 */
export function Owl({ pose = 'idle', colors = OWL_MASCOT, branch = false, className, label }: OwlProps) {
  const clipId = useId()
  const c = colors
  const wings = WINGS[pose]

  return (
    <svg
      viewBox={branch ? '-40 0 280 222' : '-40 4 280 206'}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={BODY} />
        </clipPath>
      </defs>

      {/* ear tufts */}
      <path d="M46 62L54 14L88 44Z" fill={c.body} />
      <path d="M154 62L146 14L112 44Z" fill={c.shade} />

      {/* body with shaded right side */}
      <path d={BODY} fill={c.body} />
      <g clipPath={`url(#${clipId})`}>
        <ellipse cx="190" cy="120" rx="60" ry="110" fill={c.shade} opacity=".35" />
      </g>

      {/* belly with feather marks */}
      <ellipse cx="100" cy="150" rx="46" ry="46" fill={c.belly} />
      <g fill="none" stroke={c.belly2} strokeWidth="4" strokeLinecap="round">
        <path d="M78 136q6 7 12 0" />
        <path d="M110 136q6 7 12 0" />
        <path d="M94 156q6 7 12 0" />
        <path d="M78 174q6 7 12 0" />
        <path d="M110 174q6 7 12 0" />
      </g>

      {/* face discs */}
      <circle cx="72" cy="88" r="32" fill={c.face} />
      <circle cx="128" cy="88" r="32" fill={c.face} />

      <Eyes pose={pose} />
      <Beak pose={pose} colors={c} />

      {branch && <rect x="14" y="202" width="172" height="14" rx="7" fill="#6b4a2b" />}

      {/* feet */}
      <g fill={c.beak}>
        <ellipse cx="74" cy="202" rx="6" ry="8" />
        <ellipse cx="86" cy="202" rx="6" ry="8" />
        <ellipse cx="114" cy="202" rx="6" ry="8" />
        <ellipse cx="126" cy="202" rx="6" ry="8" />
      </g>

      {pose === 'thinking' && (
        <g fill="#ffffff" stroke={c.shade} strokeWidth="3">
          <circle cx="170" cy="54" r="5" />
          <circle cx="184" cy="38" r="8" />
          <ellipse cx="214" cy="22" rx="24" ry="17" />
          <g fill={c.shade} stroke="none">
            <circle cx="203" cy="22" r="3.5" />
            <circle cx="214" cy="22" r="3.5" />
            <circle cx="225" cy="22" r="3.5" />
          </g>
        </g>
      )}

      {/* wings, drawn last so raised wings sit in front */}
      <path d={LEFT_WING} fill={c.shade} transform={`rotate(${wings.left} 40 112)`} />
      <path d={RIGHT_WING} fill={c.shade} transform={`rotate(${wings.right} 160 112)`} />
    </svg>
  )
}

function Eyes({ pose }: { pose: OwlPose }) {
  if (pose === 'happy') {
    // Closed, smiling eyes.
    return (
      <g fill="none" stroke="#1d1d1d" strokeWidth="7" strokeLinecap="round">
        <path d="M56 94Q72 74 88 94" />
        <path d="M112 94Q128 74 144 94" />
      </g>
    )
  }
  // Thinking: pupils look up and to the side.
  const [dx, dy] = pose === 'thinking' ? [6, -9] : [4, 3]
  return (
    <g>
      <circle cx="72" cy="88" r="23" fill="#fff" />
      <circle cx="128" cy="88" r="23" fill="#fff" />
      <circle cx={72 + dx} cy={88 + dy} r="12" fill="#1d1d1d" />
      <circle cx={120 + dx} cy={88 + dy} r="12" fill="#1d1d1d" />
      <circle cx={68 + dx} cy={83 + dy} r="4" fill="#fff" />
      <circle cx={116 + dx} cy={83 + dy} r="4" fill="#fff" />
    </g>
  )
}

function Beak({ pose, colors }: { pose: OwlPose; colors: OwlColors }) {
  if (pose === 'happy' || pose === 'encouraging') {
    // Open beak.
    return (
      <g>
        <path d="M88 106H112L100 118Z" fill={colors.beak} />
        <path d="M92 118H108L100 130Z" fill={colors.beakShade} />
      </g>
    )
  }
  return (
    <g>
      <path d="M90 108H110L100 126Z" fill={colors.beak} />
      <path d="M100 126L105 117H95Z" fill={colors.beakShade} />
    </g>
  )
}
