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

  it('has a non-empty Filipino entry for every English key', () => {
    for (const key of Object.keys(en) as TextKey[]) {
      expect(fil[key]?.trim().length, key).toBeGreaterThan(0)
    }
  })
})
