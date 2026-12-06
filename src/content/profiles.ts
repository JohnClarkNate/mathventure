import type { MascotShape } from './mascots'

export interface Profile {
  id: string
  /** A proper name; not translated. */
  name: string
  /** The learner's shape character, used for the avatar and as their buddy in lessons. */
  character: MascotShape
}

export const PROFILES: readonly Profile[] = [
  { id: 'sunny', name: 'Sunny', character: 'circle' },
  { id: 'pip', name: 'Pip', character: 'triangle' },
  { id: 'coco', name: 'Coco', character: 'square' },
  { id: 'milo', name: 'Milo', character: 'rectangle' },
]

export function findProfile(id: string | null | undefined): Profile | null {
  return PROFILES.find((p) => p.id === id) ?? null
}
