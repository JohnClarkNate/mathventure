export const MASCOT_SHAPES = ['circle', 'square', 'triangle', 'rectangle'] as const
export type MascotShape = (typeof MASCOT_SHAPES)[number]
