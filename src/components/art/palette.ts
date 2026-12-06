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
  blue: { fill: '#5b7fb8', edge: '#3f5f94' },
  green: { fill: '#6a9e7f', edge: '#4c7d61' },
  orange: { fill: '#dd9461', edge: '#b5713f' },
  purple: { fill: '#8e7bbf', edge: '#6c5a9c' },
  pink: { fill: '#cf7a96', edge: '#a85a74' },
} as const
export type ShapeColor = keyof typeof SHAPE_COLORS

/** Soft background tint behind each avatar. */
export const MASCOT_BG: Record<MascotShape, string> = {
  circle: '#fbe8dd',
  square: '#e2eeed',
  triangle: '#f8eed6',
  rectangle: '#ebe8f4',
}
