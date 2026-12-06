import type { MascotShape } from '../../content/mascots'
import type { AvatarColor } from '../../content/profiles'

export interface OwlColors {
  body: string
  shade: string
  belly: string
  belly2: string
  face: string
  beak: string
  beakShade: string
}

/** Default mascot colors (warm brown). */
export const OWL_MASCOT: OwlColors = {
  body: '#a0673a',
  shade: '#7a4a26',
  belly: '#f3d9a4',
  belly2: '#d9b77a',
  face: '#e8c58f',
  beak: '#f29b1e',
  beakShade: '#c9700e',
}

/** Owl colors per profile avatar. */
export const OWL_AVATAR: Record<AvatarColor, OwlColors> = {
  sky: {
    body: '#3d86d6',
    shade: '#2766ad',
    belly: '#dcecfb',
    belly2: '#a9cdf2',
    face: '#b9d8f5',
    beak: '#f29b1e',
    beakShade: '#c9700e',
  },
  leaf: {
    body: '#3fa462',
    shade: '#2b7d48',
    belly: '#e2f4e6',
    belly2: '#aedcbb',
    face: '#bfe6c9',
    beak: '#f29b1e',
    beakShade: '#c9700e',
  },
  sun: {
    body: '#efb21f',
    shade: '#c38a0b',
    belly: '#fff3cf',
    belly2: '#f6d98a',
    face: '#fde3a0',
    beak: '#e8590c',
    beakShade: '#b8460a',
  },
  berry: {
    body: '#d4537a',
    shade: '#a9395c',
    belly: '#fbe0e8',
    belly2: '#f2b3c6',
    face: '#f5bfd0',
    beak: '#f29b1e',
    beakShade: '#c9700e',
  },
}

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
export const AVATAR_BG: Record<AvatarColor, string> = {
  sky: '#e4f0fc',
  leaf: '#e5f5ea',
  sun: '#fff6dc',
  berry: '#fce8ef',
}
