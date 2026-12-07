// The only module that touches localStorage. See TECHNICAL_SPEC.md §8.
import { PROFILES, findProfile } from '../content/profiles'
import {
  ACHIEVEMENT_IDS,
  ALL_LEVEL_KEYS,
  type AchievementId,
  type LevelKey,
  type LevelResult,
  type ProfileProgress,
} from '../types/progress'
import type { Settings } from '../types/settings'

export const STORAGE_KEY = 'mathventure:v1'

export interface SavedData {
  version: 1
  activeProfileId: string | null
  /** Shared by everyone on the device. */
  settings: Settings
  /** Keyed by profile id. */
  progress: Record<string, ProfileProgress>
}

/** The subset of the Storage API we use, so tests can pass a fake. */
export interface KeyValueStore {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export function defaultSettings(prefersReducedMotion = false): Settings {
  return {
    language: 'en',
    largeText: false,
    highContrast: false,
    sound: true,
    readAloud: true,
    reducedMotion: prefersReducedMotion,
    simplified: false,
  }
}

export function emptyProgress(): ProfileProgress {
  return { xp: 0, levels: {}, rewardedCompletions: [], achievements: {}, lessons: {} }
}

export function defaultData(prefersReducedMotion = false): SavedData {
  return {
    version: 1,
    activeProfileId: null,
    settings: defaultSettings(prefersReducedMotion),
    progress: Object.fromEntries(PROFILES.map((p) => [p.id, emptyProgress()])),
  }
}

/** Returns window.localStorage, or null if the browser blocks it. */
export function getBrowserStore(): KeyValueStore | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

/** True if a test value can be written and removed. */
export function isWritable(store: KeyValueStore): boolean {
  const probe = `${STORAGE_KEY}:probe`
  try {
    store.setItem(probe, '1')
    store.removeItem(probe)
    return true
  } catch {
    return false
  }
}

/** Reads saved data. Never throws; anything invalid falls back to defaults. */
export function load(store: KeyValueStore | null, prefersReducedMotion = false): SavedData {
  const fallback = defaultData(prefersReducedMotion)
  if (!store) return fallback

  let raw: unknown
  try {
    const text = store.getItem(STORAGE_KEY)
    if (text === null) return fallback
    raw = JSON.parse(text)
  } catch (error) {
    console.warn('Mathventure: saved data could not be read; starting fresh.', error)
    return fallback
  }

  if (!isRecord(raw) || raw.version !== 1) {
    console.warn('Mathventure: saved data has an unknown format; starting fresh.')
    return fallback
  }

  const progress = { ...fallback.progress }
  if (isRecord(raw.progress)) {
    for (const profile of PROFILES) {
      const saved = raw.progress[profile.id]
      if (saved !== undefined) progress[profile.id] = parseProgress(saved)
    }
  }

  return {
    version: 1,
    activeProfileId:
      typeof raw.activeProfileId === 'string' && findProfile(raw.activeProfileId)
        ? raw.activeProfileId
        : null,
    settings: parseSettings(raw.settings, fallback.settings),
    progress,
  }
}

/** Writes all data. Returns false if the browser refused. */
export function save(store: KeyValueStore | null, data: SavedData): boolean {
  if (!store) return false
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

// ---- validation helpers ----

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function parseSettings(raw: unknown, fallback: Settings): Settings {
  if (!isRecord(raw)) return fallback
  const bool = (key: keyof Settings) =>
    typeof raw[key] === 'boolean' ? (raw[key] as boolean) : (fallback[key] as boolean)
  return {
    language: raw.language === 'en' || raw.language === 'fil' ? raw.language : fallback.language,
    largeText: bool('largeText'),
    highContrast: bool('highContrast'),
    sound: bool('sound'),
    readAloud: bool('readAloud'),
    reducedMotion: bool('reducedMotion'),
    simplified: bool('simplified'),
  }
}

const LEVEL_KEY_SET = new Set<string>(ALL_LEVEL_KEYS)
const ACHIEVEMENT_SET = new Set<string>(ACHIEVEMENT_IDS)

function parseLevelResult(raw: unknown): LevelResult | null {
  if (!isRecord(raw)) return null
  const { completed, bestCorrect, total, stars, passed } = raw
  if (typeof completed !== 'boolean' || typeof passed !== 'boolean') return null
  if (!isCount(bestCorrect) || !isCount(total) || total === 0 || bestCorrect > total) return null
  if (stars !== 0 && stars !== 1 && stars !== 2 && stars !== 3) return null
  return { completed, bestCorrect, total, stars, passed }
}

function parseProgress(raw: unknown): ProfileProgress {
  const progress = emptyProgress()
  if (!isRecord(raw)) return progress

  if (isCount(raw.xp)) progress.xp = raw.xp

  if (isRecord(raw.levels)) {
    for (const [key, value] of Object.entries(raw.levels)) {
      if (!LEVEL_KEY_SET.has(key)) continue
      const result = parseLevelResult(value)
      if (result) progress.levels[key as LevelKey] = result
    }
  }

  if (Array.isArray(raw.rewardedCompletions)) {
    const keys = raw.rewardedCompletions.filter(
      (k): k is LevelKey => typeof k === 'string' && LEVEL_KEY_SET.has(k),
    )
    progress.rewardedCompletions = [...new Set(keys)]
  }

  if (isRecord(raw.achievements)) {
    for (const [id, date] of Object.entries(raw.achievements)) {
      if (ACHIEVEMENT_SET.has(id) && typeof date === 'string' && !Number.isNaN(Date.parse(date))) {
        progress.achievements[id as AchievementId] = date
      }
    }
  }

  // Missing in data saved before lessons existed: then no lesson has been seen.
  if (isRecord(raw.lessons)) {
    for (const [key, status] of Object.entries(raw.lessons)) {
      if (LEVEL_KEY_SET.has(key) && (status === 'seen' || status === 'learned')) {
        progress.lessons[key as LevelKey] = status
      }
    }
  }

  return progress
}
