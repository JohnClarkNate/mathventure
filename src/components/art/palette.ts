import type { MascotShape } from '../../content/mascots'

export interface MascotColors {
  body: string
  shade: string
  /** Arms and feet. */
  limb: string
  cheek: string
}

/** Muted colors for the four shape characters. */
export const MASCOT_COLORS: Record<MascotShape, MascotColors> = {
  circle: { body: '#f0a27a', shade: '#d9825a', limb: '#c0704b', cheek: '#e0705f' },
  square: { body: '#6fa3a0', shade: '#4f8582', limb: '#447371', cheek: '#e0806f' },
  triangle: { body: '#e2b451', shade: '#c39434', limb: '#a87d26', cheek: '#e0705f' },
  rectangle: { body: '#9c8fc4', shade: '#7d70a8', limb: '#6c5f96', cheek: '#e0806f' },
}

/** Fill and edge colors for lesson shapes. Shapes never rely on color to be told apart. */
export const SHAPE_COLORS = {
  blue: { fill: '#3d86d6', edge: '#1f5f9e' },
  green: { fill: '#3fa462', edge: '#2b7d48' },
  orange: { fill: '#f6922a', edge: '#c96a0e' },
  purple: { fill: '#8a63d2', edge: '#6544a8' },
  pink: { fill: '#e0558a', edge: '#b23a68' },
} as const
export type ShapeColor = keyof typeof SHAPE_COLORS

/** Soft background tint behind each avatar. */
export const MASCOT_BG: Record<MascotShape, string> = {
  circle: '#fbe8dd',
  square: '#e2eeed',
  triangle: '#f8eed6',
  rectangle: '#ebe8f4',
}
