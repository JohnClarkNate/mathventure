import { useId, type CSSProperties } from 'react'
import type { MascotShape } from '../../content/mascots'
import { MASCOT_COLORS } from './palette'

export type MascotPose = 'idle' | 'happy' | 'thinking' | 'encouraging'

interface MascotProps {
  shape: MascotShape
  pose?: MascotPose
  /** Draw a soft shadow under the feet. */
  ground?: boolean
  className?: string
  /** Text alternative. Omit when the mascot is decorative. */
  label?: string
  /** Breathing, blinking and pose movement. Turned off by the "Less motion" setting. */
  animated?: boolean
}

/** Offsets that keep several characters on screen from moving in step. */
const DELAYS: Record<MascotShape, string> = {
  circle: '0s',
  square: '-1.3s',
  triangle: '-2.4s',
  rectangle: '-0.7s',
}

type Point = readonly [number, number]

/** Where the shared parts sit on each body. */
interface Layout {
  body: string
  /** Right edge of the body, for the shading. */
  right: number
  /** Center between the eyes. */
  face: Point
  eyeGap: number
  mouthY: number
  shoulderL: Point
  shoulderR: Point
  feetY: number
  bag: Point
  /** Where the thought bubble starts. */
  bubble: Point
}

const fmt = (n: number) => Math.round(n * 10) / 10

function toward(p: Point, q: Point, r: number): string {
  const dx = q[0] - p[0]
  const dy = q[1] - p[1]
  const len = Math.hypot(dx, dy)
  return `${fmt(p[0] + (dx / len) * r)} ${fmt(p[1] + (dy / len) * r)}`
}

/** A polygon with soft, rounded corners. */
function roundedPolygon(points: Point[], r: number): string {
  const n = points.length
  let d = ''
  points.forEach((p, i) => {
    const start = toward(p, points[(i - 1 + n) % n], r)
    const end = toward(p, points[(i + 1) % n], r)
    d += `${i === 0 ? 'M' : 'L'}${start}Q${p[0]} ${p[1]} ${end}`
  })
  return `${d}Z`
}

const LAYOUTS: Record<MascotShape, Layout> = {
  circle: {
    body: 'M100 42A74 74 0 1 1 99.9 42Z',
    right: 174,
    face: [100, 100],
    eyeGap: 22,
    mouthY: 120,
    shoulderL: [30, 128],
    shoulderR: [170, 128],
    feetY: 190,
    bag: [40, 146],
    bubble: [160, 52],
  },
  square: {
    body: roundedPolygon([[30, 54], [170, 54], [170, 190], [30, 190]], 28),
    right: 170,
    face: [100, 102],
    eyeGap: 24,
    mouthY: 124,
    shoulderL: [32, 128],
    shoulderR: [168, 128],
    feetY: 190,
    bag: [42, 148],
    bubble: [160, 50],
  },
  triangle: {
    body: roundedPolygon([[100, 18], [184, 190], [16, 190]], 24),
    right: 184,
    face: [100, 130],
    eyeGap: 20,
    mouthY: 150,
    shoulderL: [44, 150],
    shoulderR: [156, 150],
    feetY: 190,
    bag: [44, 158],
    bubble: [130, 46],
  },
  rectangle: {
    body: roundedPolygon([[54, 20], [146, 20], [146, 190], [54, 190]], 26),
    right: 146,
    face: [100, 76],
    eyeGap: 19,
    mouthY: 98,
    shoulderL: [56, 120],
    shoulderR: [144, 120],
    feetY: 190,
    bag: [60, 150],
    bubble: [152, 44],
  },
}

const INK = '#2b2420'

/**
 * One of the four Mathventure shape characters (circle, square, triangle, rectangle), flat 2D, in four poses.
 * They share the face, arms, feet and satchel, placed by each shape's layout.
 * Every shape and pose uses the same viewBox, so they line up side by side.
 */
export function Mascot({ shape, pose = 'idle', ground = false, className, label, animated = true }: MascotProps) {
  const clipId = useId()
  const c = MASCOT_COLORS[shape]
  const l = LAYOUTS[shape]
  const [fx] = l.face

  return (
    <svg
      viewBox="-40 -8 280 220"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={{ '--mascot-delay': DELAYS[shape] } as CSSProperties}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={l.body} />
        </clipPath>
      </defs>

      {ground && <ellipse cx="100" cy="204" rx="78" ry="7" fill={INK} opacity=".1" />}

      {/* Keyed by pose so each new pose springs in. */}
      <g key={pose} className={animated ? 'mascot-pop' : undefined}>
        <g className={animated ? 'mascot-move' : undefined} data-pose={pose}>
          {/* feet, peeking out under the body */}
          <g fill={c.limb}>
            <ellipse cx={fx - 22} cy={l.feetY + 4} rx="15" ry="9" />
            <ellipse cx={fx + 22} cy={l.feetY + 4} rx="15" ry="9" />
          </g>

          {/* body: light from the top left, shade on the right */}
          <path d={l.body} fill={c.body} />
          <g clipPath={`url(#${clipId})`}>
            <ellipse cx={l.right + 6} cy="130" rx="46" ry="130" fill={c.shade} opacity=".5" />
            <ellipse cx="60" cy="40" rx="50" ry="36" fill="#fff" opacity=".16" />
          </g>

          <Satchel at={l.bag} />
          <Face layout={l} pose={pose} cheek={c.cheek} animated={animated} />
          <Arms layout={l} pose={pose} color={c.limb} animated={animated} />

          {pose === 'thinking' && <ThoughtBubble at={l.bubble} color={c.limb} animated={animated} />}
        </g>
      </g>
    </svg>
  )
}

function Face({ layout, pose, cheek, animated }: { layout: Layout; pose: MascotPose; cheek: string; animated: boolean }) {
  const [fx, fy] = layout.face
  const g = layout.eyeGap
  const my = layout.mouthY

  let eyes
  if (pose === 'happy') {
    // Closed, smiling eyes.
    eyes = (
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d={`M${fx - g - 8} ${fy + 3}Q${fx - g} ${fy - 9} ${fx - g + 8} ${fy + 3}`} />
        <path d={`M${fx + g - 8} ${fy + 3}Q${fx + g} ${fy - 9} ${fx + g + 8} ${fy + 3}`} />
      </g>
    )
  } else {
    // Thinking: pupils look up and to the side.
    const [dx, dy] = pose === 'thinking' ? [3, -4] : [0, 0]
    eyes = (
      <g className={animated ? 'mascot-blink' : undefined}>
        <ellipse cx={fx - g + dx} cy={fy + dy} rx="7.5" ry="9" fill={INK} />
        <ellipse cx={fx + g + dx} cy={fy + dy} rx="7.5" ry="9" fill={INK} />
        <circle cx={fx - g + dx - 2.5} cy={fy + dy - 3.5} r="2.6" fill="#fff" />
        <circle cx={fx + g + dx - 2.5} cy={fy + dy - 3.5} r="2.6" fill="#fff" />
      </g>
    )
  }

  let mouth
  if (pose === 'happy' || pose === 'encouraging') {
    // Open smile.
    mouth = (
      <g>
        <path d={`M${fx - 13} ${my - 3}H${fx + 13}Q${fx + 13} ${my + 13} ${fx} ${my + 13}Q${fx - 13} ${my + 13} ${fx - 13} ${my - 3}Z`} fill={INK} />
        <ellipse cx={fx} cy={my + 8} rx="7" ry="4" fill="#e9877b" />
      </g>
    )
  } else if (pose === 'thinking') {
    mouth = <path d={`M${fx - 6} ${my + 3}Q${fx + 2} ${my - 1} ${fx + 9} ${my + 1}`} fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
  } else {
    mouth = <path d={`M${fx - 10} ${my}Q${fx} ${my + 10} ${fx + 10} ${my}`} fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
  }

  return (
    <g>
      <g fill={cheek} opacity=".55">
        <ellipse cx={fx - g - 12} cy={my - 4} rx="8" ry="5" />
        <ellipse cx={fx + g + 12} cy={my - 4} rx="8" ry="5" />
      </g>
      {eyes}
      {mouth}
    </g>
  )
}

type ArmPose = 'down' | 'up' | 'chin'

const ARMS: Record<MascotPose, { left: ArmPose; right: ArmPose }> = {
  idle: { left: 'down', right: 'down' },
  happy: { left: 'up', right: 'up' }, // both arms up
  thinking: { left: 'down', right: 'chin' }, // hand on chin, thought bubble
  encouraging: { left: 'down', right: 'up' }, // waving
}

function armPath(shoulder: Point, side: -1 | 1, arm: ArmPose, layout: Layout): { d: string; hand: Point } {
  const [sx, sy] = shoulder
  if (arm === 'up') {
    const hand: Point = [sx + side * 24, sy - 44]
    return { d: `M${sx} ${sy}Q${sx + side * 22} ${sy - 12} ${hand[0]} ${hand[1]}`, hand }
  }
  if (arm === 'chin') {
    const hand: Point = [layout.face[0] + 20, layout.mouthY + 16]
    return { d: `M${sx} ${sy}Q${sx - 2} ${sy + 26} ${hand[0]} ${hand[1]}`, hand }
  }
  const hand: Point = [sx + side * 14, sy + 32]
  return { d: `M${sx} ${sy}Q${sx + side * 12} ${sy + 10} ${hand[0]} ${hand[1]}`, hand }
}

function Arms({ layout, pose, color, animated }: { layout: Layout; pose: MascotPose; color: string; animated: boolean }) {
  const arms = ARMS[pose]
  const left = armPath(layout.shoulderL, -1, arms.left, layout)
  const right = armPath(layout.shoulderR, 1, arms.right, layout)
  const waving = pose === 'encouraging'
  const [sx, sy] = layout.shoulderR
  return (
    <g>
      <path d={left.d} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" />
      <circle cx={left.hand[0]} cy={left.hand[1]} r="9" fill={color} />
      {/* The waving arm swings from its shoulder. */}
      <g
        className={waving && animated ? 'mascot-wave' : undefined}
        style={waving ? { transformBox: 'view-box', transformOrigin: `${sx}px ${sy}px` } : undefined}
      >
        <path d={right.d} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" />
        <circle cx={right.hand[0]} cy={right.hand[1]} r="9" fill={color} />
        {waving && (
          // little motion lines beside the waving hand
          <g fill="none" stroke={color} strokeWidth="4" strokeLinecap="round">
            <path d={`M${right.hand[0] + 16} ${right.hand[1] - 10}q6 6 2 14`} />
            <path d={`M${right.hand[0] + 24} ${right.hand[1] - 18}q9 10 3 24`} />
          </g>
        )}
      </g>
    </g>
  )
}

/** A small satchel with a rolled-up map, at the explorer's hip. */
function Satchel({ at }: { at: Point }) {
  const [x, y] = at
  return (
    <g>
      {/* rolled map */}
      <rect x={x + 6} y={y - 8} width="10" height="16" rx="3" fill="#f3ead6" />
      <rect x={x + 6} y={y - 8} width="10" height="4" rx="2" fill="#d8c8a6" />
      {/* bag and flap */}
      <rect x={x} y={y} width="30" height="26" rx="7" fill="#8a6a4f" />
      <path d={`M${x} ${y + 7}Q${x} ${y} ${x + 7} ${y}H${x + 23}Q${x + 30} ${y} ${x + 30} ${y + 7}V${y + 11}Q${x + 15} ${y + 17} ${x} ${y + 11}Z`} fill="#6f5440" />
      <circle cx={x + 15} cy={y + 13} r="2.5" fill="#e2b451" />
    </g>
  )
}

function ThoughtBubble({ at, color, animated }: { at: Point; color: string; animated: boolean }) {
  const [x, y] = at
  const dot = animated ? 'mascot-dot' : undefined
  return (
    <g fill="#fff" stroke={color} strokeWidth="3" className={animated ? 'mascot-bubble' : undefined}>
      <circle cx={x + 8} cy={y - 4} r="5" />
      <circle cx={x + 22} cy={y - 18} r="8" />
      <ellipse cx={x + 50} cy={y - 34} rx="24" ry="17" />
      <g fill={color} stroke="none">
        <circle className={dot} cx={x + 39} cy={y - 34} r="3.5" />
        <circle className={dot} cx={x + 50} cy={y - 34} r="3.5" />
        <circle className={dot} cx={x + 61} cy={y - 34} r="3.5" />
      </g>
    </g>
  )
}
