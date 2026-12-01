export const AVATAR_COLORS = ['sky', 'leaf', 'sun', 'berry'] as const
export type AvatarColor = (typeof AVATAR_COLORS)[number]

export interface Profile {
  id: string
  /** A proper name; not translated. */
  name: string
  /** Set separately from the name. */
  avatarColor: AvatarColor
}

export const PROFILES: readonly Profile[] = [
  { id: 'sunny', name: 'Sunny', avatarColor: 'sky' },
  { id: 'pip', name: 'Pip', avatarColor: 'leaf' },
  { id: 'coco', name: 'Coco', avatarColor: 'berry' },
  { id: 'milo', name: 'Milo', avatarColor: 'sun' },
]

export function findProfile(id: string | null | undefined): Profile | null {
  return PROFILES.find((p) => p.id === id) ?? null
}
