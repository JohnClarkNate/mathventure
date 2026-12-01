// Shape geometry, in a 100 × 100 box centred on (50, 50).
// Drawn from exact geometry so lesson shapes are accurate (TECHNICAL_SPEC.md §10).
import type { ShapeId } from '../types/content'

export type Point = readonly [x: number, y: number]

export type ShapeGeometry =
  | { kind: 'ellipse'; rx: number; ry: number }
  | { kind: 'polygon'; points: Point[] }

/** Number of straight sides; 0 for curved shapes. */
export const SHAPE_SIDES: Record<ShapeId, number> = {
  circle: 0,
  oval: 0,
  triangle: 3,
  square: 4,
  rectangle: 4,
  diamond: 4,
  star: 10,
}

/** Corners of a regular polygon with `n` sides and the given radius, first corner at the top. */
function regularPolygon(n: number, radius: number, cx = 50, cy = 50): Point[] {
  return Array.from({ length: n }, (_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n
    return [round(cx + radius * Math.cos(angle)), round(cy + radius * Math.sin(angle))] as const
  })
}

function starPoints(outer: number, inner: number): Point[] {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    return [round(50 + r * Math.cos(angle)), round(52 + r * Math.sin(angle))] as const
  })
}

const round = (n: number) => Math.round(n * 100) / 100

const GEOMETRY: Record<ShapeId, ShapeGeometry> = {
  circle: { kind: 'ellipse', rx: 42, ry: 42 },
  // At least 1.6× wider than tall so it never looks like a circle.
  oval: { kind: 'ellipse', rx: 46, ry: 27 },
  // Equilateral, nudged down so it looks centred.
  triangle: { kind: 'polygon', points: regularPolygon(3, 50, 50, 58) },
  square: {
    kind: 'polygon',
    points: [
      [12, 12],
      [88, 12],
      [88, 88],
      [12, 88],
    ],
  },
  // At least 1.8× wider than tall so it never looks like a square.
  rectangle: {
    kind: 'polygon',
    points: [
      [4, 25],
      [96, 25],
      [96, 75],
      [4, 75],
    ],
  },
  diamond: {
    kind: 'polygon',
    points: [
      [50, 4],
      [84, 50],
      [50, 96],
      [16, 50],
    ],
  },
  star: { kind: 'polygon', points: starPoints(48, 20) },
}

export function shapeGeometry(shape: ShapeId): ShapeGeometry {
  return GEOMETRY[shape]
}

/** SVG `points` attribute for a polygon. */
export function pointsAttr(points: readonly Point[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ')
}
