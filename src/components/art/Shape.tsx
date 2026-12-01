import { pointsAttr, shapeGeometry } from '../../logic/shapes'
import type { ShapeId } from '../../types/content'
import { SHAPE_COLORS, type ShapeColor } from './palette'

interface ShapeProps {
  shape: ShapeId
  color?: ShapeColor
  className?: string
}

/**
 * A lesson shape drawn from exact geometry.
 * Decorative by default; the parent provides the text (e.g. "a triangle").
 */
export function Shape({ shape, color = 'blue', className = 'size-16' }: ShapeProps) {
  const g = shapeGeometry(shape)
  const { fill, edge } = SHAPE_COLORS[color]
  const common = {
    fill,
    stroke: edge,
    strokeWidth: 4,
    strokeLinejoin: 'round' as const,
    className: 'contrast:stroke-black contrast:[stroke-width:6]',
  }

  return (
    <svg viewBox="-4 -4 108 108" className={className} aria-hidden="true" focusable="false">
      {g.kind === 'ellipse' ? (
        <ellipse cx="50" cy="50" rx={g.rx} ry={g.ry} {...common} />
      ) : (
        <polygon points={pointsAttr(g.points)} {...common} />
      )}
    </svg>
  )
}
