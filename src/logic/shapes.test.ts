import { describe, expect, it } from 'vitest'
import { SHAPE_IDS } from '../types/content'
import { SHAPE_SIDES, shapeGeometry, type Point } from './shapes'

const dist = ([ax, ay]: Point, [bx, by]: Point) => Math.hypot(ax - bx, ay - by)

function bounds(points: readonly Point[]) {
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), xs, ys }
}

describe('shape geometry', () => {
  it('stays inside the 100 × 100 box', () => {
    for (const shape of SHAPE_IDS) {
      const g = shapeGeometry(shape)
      if (g.kind === 'ellipse') {
        expect(g.rx, shape).toBeLessThanOrEqual(50)
        expect(g.ry, shape).toBeLessThanOrEqual(50)
      } else {
        for (const [x, y] of g.points) {
          expect(x, shape).toBeGreaterThanOrEqual(0)
          expect(x, shape).toBeLessThanOrEqual(100)
          expect(y, shape).toBeGreaterThanOrEqual(0)
          expect(y, shape).toBeLessThanOrEqual(100)
        }
      }
    }
  })

  it('has one corner per side for polygons', () => {
    for (const shape of SHAPE_IDS) {
      const g = shapeGeometry(shape)
      if (g.kind === 'polygon') expect(g.points.length, shape).toBe(SHAPE_SIDES[shape])
      else expect(SHAPE_SIDES[shape], shape).toBe(0)
    }
  })

  it('draws a true circle', () => {
    const g = shapeGeometry('circle')
    expect(g.kind === 'ellipse' && g.rx === g.ry).toBe(true)
  })

  it('makes ovals clearly wider than tall (≥ 1.6×)', () => {
    const g = shapeGeometry('oval')
    if (g.kind !== 'ellipse') throw new Error('oval should be an ellipse')
    expect(g.rx / g.ry).toBeGreaterThanOrEqual(1.6)
  })

  it('makes rectangles clearly wider than tall (≥ 1.8×)', () => {
    const g = shapeGeometry('rectangle')
    if (g.kind !== 'polygon') throw new Error('rectangle should be a polygon')
    const { w, h } = bounds(g.points)
    expect(w / h).toBeGreaterThanOrEqual(1.8)
  })

  it('draws equal sides for the square and triangle', () => {
    for (const shape of ['square', 'triangle'] as const) {
      const g = shapeGeometry(shape)
      if (g.kind !== 'polygon') throw new Error(`${shape} should be a polygon`)
      const sides = g.points.map((p, i) => dist(p, g.points[(i + 1) % g.points.length]))
      for (const s of sides) expect(s, shape).toBeCloseTo(sides[0], 0)
    }
  })

  it('draws the diamond with four equal sides but not as a square', () => {
    const g = shapeGeometry('diamond')
    if (g.kind !== 'polygon') throw new Error('diamond should be a polygon')
    const sides = g.points.map((p, i) => dist(p, g.points[(i + 1) % 4]))
    for (const s of sides) expect(s).toBeCloseTo(sides[0], 5)
    const { w, h } = bounds(g.points)
    expect(h / w).toBeGreaterThan(1.2)
  })
})
