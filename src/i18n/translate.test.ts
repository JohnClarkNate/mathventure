import { describe, expect, it } from 'vitest'
import { en, type TextKey } from './en'
import { fil } from './fil'
import { translate } from './translate'

describe('translate', () => {
  it('returns English text', () => {
    expect(translate('en', 'notFound.home')).toBe('Go home')
  })

  it('returns Filipino text', () => {
    expect(translate('fil', 'notFound.home')).toBe(fil['notFound.home'])
  })

  it('fills placeholders', () => {
    expect(translate('en', 'profiles.choose', { name: 'Pip' })).toBe('Play as Pip')
    expect(translate('fil', 'profiles.choose', { name: 'Pip' })).toBe('Maglaro bilang si Pip')
  })

  it('leaves unknown placeholders untouched', () => {
    expect(translate('en', 'profiles.choose', { other: 1 })).toBe('Play as {name}')
  })

  it('has a non-empty Filipino entry for every English key', () => {
    for (const key of Object.keys(en) as TextKey[]) {
      expect(fil[key]?.trim().length, key).toBeGreaterThan(0)
    }
  })

  it('uses the same placeholders in both languages', () => {
    const names = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
    for (const key of Object.keys(en) as TextKey[]) {
      expect(names(fil[key]), key).toEqual(names(en[key]))
    }
  })
})
