import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  STORAGE_KEY,
  defaultData,
  isWritable,
  load,
  save,
  type KeyValueStore,
  type SavedData,
} from './storage'

class MemoryStore implements KeyValueStore {
  data = new Map<string, string>()
  getItem(key: string) {
    return this.data.get(key) ?? null
  }
  setItem(key: string, value: string) {
    this.data.set(key, value)
  }
  removeItem(key: string) {
    this.data.delete(key)
  }
}

class BrokenStore implements KeyValueStore {
  getItem(): string | null {
    throw new Error('blocked')
  }
  setItem(): void {
    throw new Error('quota exceeded')
  }
  removeItem(): void {
    throw new Error('blocked')
  }
}

function withSaved(store: MemoryStore, value: unknown) {
  store.setItem(STORAGE_KEY, JSON.stringify(value))
}

describe('storage', () => {
  let store: MemoryStore

  beforeEach(() => {
    store = new MemoryStore()
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  it('returns defaults when nothing is saved', () => {
    expect(load(store)).toEqual(defaultData())
  })

  it('returns defaults when storage is unavailable', () => {
    expect(load(null)).toEqual(defaultData())
    expect(load(new BrokenStore())).toEqual(defaultData())
  })

  it('uses the reduced-motion preference for defaults', () => {
    expect(load(store, true).settings.reducedMotion).toBe(true)
  })

  it('round-trips saved data', () => {
    const data: SavedData = defaultData()
    data.activeProfileId = 'pip'
    data.settings.language = 'fil'
    data.settings.largeText = true
    data.progress.pip = {
      xp: 70,
      levels: {
        'counting/beginner': { completed: true, bestCorrect: 5, total: 5, stars: 3, passed: true },
      },
      rewardedCompletions: ['counting/beginner'],
      achievements: { 'first-steps': '2026-12-01T06:00:00.000Z' },
      lessons: { 'counting/beginner': 'learned' },
    }
    expect(save(store, data)).toBe(true)
    expect(load(store)).toEqual(data)
  })

  it('falls back on bad JSON', () => {
    store.setItem(STORAGE_KEY, '{not json')
    expect(load(store)).toEqual(defaultData())
  })

  it('falls back on an unknown version', () => {
    withSaved(store, { ...defaultData(), version: 2 })
    expect(load(store)).toEqual(defaultData())
  })

  it('replaces invalid settings fields with defaults, keeping valid ones', () => {
    withSaved(store, {
      ...defaultData(),
      settings: { language: 'es', largeText: 'yes', highContrast: true },
    })
    const { settings } = load(store)
    expect(settings.language).toBe('en')
    expect(settings.largeText).toBe(false)
    expect(settings.highContrast).toBe(true)
    expect(settings.sound).toBe(true)
  })

  it('loads lessons seen and learned, dropping unknown levels and statuses', () => {
    const data = defaultData()
    const id = Object.keys(data.progress)[0]
    withSaved(store, {
      ...data,
      progress: {
        ...data.progress,
        [id]: {
          ...data.progress[id],
          lessons: { 'counting/beginner': 'learned', 'shapes/beginner': 'seen', 'shapes/expert': 'seen', 'numbers/beginner': 'maybe' },
        },
      },
    })
    expect(load(store).progress[id].lessons).toEqual({ 'counting/beginner': 'learned', 'shapes/beginner': 'seen' })
  })

  it('treats data saved before lessons existed as no lessons seen', () => {
    const data = defaultData()
    const id = Object.keys(data.progress)[0]
    const { lessons: _, ...oldProgress } = data.progress[id]
    withSaved(store, { ...data, progress: { ...data.progress, [id]: oldProgress } })
    expect(load(store).progress[id].lessons).toEqual({})
  })

  it('turns read-aloud on for data saved before the setting existed, and keeps it off when chosen', () => {
    const { readAloud: _, ...oldSettings } = defaultData().settings
    withSaved(store, { ...defaultData(), settings: oldSettings })
    expect(load(store).settings.readAloud).toBe(true)

    withSaved(store, { ...defaultData(), settings: { ...defaultData().settings, readAloud: false } })
    expect(load(store).settings.readAloud).toBe(false)
  })

  it('drops unknown profiles and an unknown active profile', () => {
    withSaved(store, {
      ...defaultData(),
      activeProfileId: 'ghost',
      progress: { ghost: { xp: 10 } },
    })
    const data = load(store)
    expect(data.activeProfileId).toBeNull()
    expect(data.progress).not.toHaveProperty('ghost')
    expect(Object.keys(data.progress).sort()).toEqual(['coco', 'milo', 'pip', 'sunny'])
  })

  it('cleans invalid progress values', () => {
    withSaved(store, {
      ...defaultData(),
      progress: {
        sunny: {
          xp: -50,
          levels: {
            'counting/beginner': { completed: true, bestCorrect: 4, total: 5, stars: 2, passed: true },
            'counting/expert': { completed: true, bestCorrect: 5, total: 5, stars: 3, passed: true },
            'shapes/beginner': { completed: true, bestCorrect: 9, total: 5, stars: 3, passed: true },
            'numbers/beginner': { completed: 'yes' },
          },
          rewardedCompletions: ['counting/beginner', 'counting/beginner', 'bogus', 7],
          achievements: { 'first-steps': '2026-12-01', 'not-a-badge': '2026-12-01', perfect: 'nope' },
        },
      },
    })
    const sunny = load(store).progress.sunny
    expect(sunny.xp).toBe(0)
    expect(Object.keys(sunny.levels)).toEqual(['counting/beginner'])
    expect(sunny.rewardedCompletions).toEqual(['counting/beginner'])
    expect(sunny.achievements).toEqual({ 'first-steps': '2026-12-01' })
  })

  it('reports a failed save', () => {
    expect(save(new BrokenStore(), defaultData())).toBe(false)
    expect(save(null, defaultData())).toBe(false)
  })

  it('detects whether storage is writable', () => {
    expect(isWritable(store)).toBe(true)
    expect(store.data.size).toBe(0)
    expect(isWritable(new BrokenStore())).toBe(false)
  })
})
