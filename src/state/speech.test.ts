import { describe, expect, it } from 'vitest'
import { pickVoice, type VoiceInfo } from './speech'

const voice = (name: string, lang: string, localService = true): VoiceInfo => ({ name, lang, localService })

describe('pickVoice', () => {
  const david = voice('Microsoft David - English (United States)', 'en-US')
  const aria = voice('Microsoft Aria Online (Natural) - English (United States)', 'en-US', false)
  const uk = voice('Google UK English Female', 'en-GB', false)
  const blessica = voice('Microsoft Blessica Online (Natural) - Filipino (Philippines)', 'fil-PH', false)
  const tagalog = voice('Tagalog', 'tl_PH')
  const spanish = voice('Google español', 'es-ES', false)

  it('returns null when there is no voice for the language', () => {
    expect(pickVoice([], 'en')).toBeNull()
    expect(pickVoice([david, uk, spanish], 'fil')).toBeNull()
  })

  it('never reads Filipino with an English voice, or English with a Filipino one', () => {
    expect(pickVoice([david], 'fil')).toBeNull()
    expect(pickVoice([blessica], 'en')).toBeNull()
  })

  it('prefers natural-sounding voices', () => {
    expect(pickVoice([david, uk, aria], 'en')).toBe(aria)
  })

  it('prefers the usual region when voices are otherwise alike', () => {
    expect(pickVoice([voice('A', 'en-GB'), david], 'en')).toBe(david)
  })

  it('accepts Filipino tagged as fil or as Tagalog (tl)', () => {
    expect(pickVoice([spanish, blessica], 'fil')).toBe(blessica)
    expect(pickVoice([spanish, tagalog], 'fil')).toBe(tagalog)
  })

  it('does not mistake other languages that start with the same letters', () => {
    expect(pickVoice([voice('Tlingit?', 'tli-US'), voice('Fijian', 'fj-FJ')], 'fil')).toBeNull()
  })
})
