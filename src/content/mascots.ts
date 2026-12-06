export const MASCOT_SHAPES = ['circle', 'square', 'triangle', 'rectangle'] as const
export type MascotShape = (typeof MASCOT_SHAPES)[number]

/** The shape characters' names. Proper names: not translated. */
export const MASCOT_NAMES: Record<MascotShape, string> = {
  circle: 'Bilog',
  square: 'Kwadi',
  triangle: 'Tatsi',
  rectangle: 'Haba',
}
