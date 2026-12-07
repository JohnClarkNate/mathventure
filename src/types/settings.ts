export type Language = 'en' | 'fil'

export interface Settings {
  language: Language
  largeText: boolean
  highContrast: boolean
  sound: boolean
  /** Lessons read their lines aloud (Web Speech API). */
  readAloud: boolean
  reducedMotion: boolean
  simplified: boolean
}

/** The on/off settings, in the order the Settings page shows them. */
export const TOGGLE_SETTINGS = [
  'largeText',
  'highContrast',
  'sound',
  'readAloud',
  'reducedMotion',
  'simplified',
] as const satisfies readonly (keyof Settings)[]

export type ToggleSetting = (typeof TOGGLE_SETTINGS)[number]
