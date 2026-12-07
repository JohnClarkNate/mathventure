// Read-aloud with the browser's own voices (Web Speech API); no audio files.
// Voices differ by device: Filipino voices are often missing, and then
// Filipino lines are not read at all (an English voice would mispronounce them).

import type { Language } from '../types/settings'

/** The parts of a SpeechSynthesisVoice used to choose one. */
export interface VoiceInfo {
  name: string
  lang: string
  localService: boolean
}

const LANG_PREFIXES: Record<Language, readonly string[]> = {
  en: ['en'],
  // Filipino is tagged "fil" or, on some systems, "tl" (Tagalog).
  fil: ['fil', 'tl'],
}

const PREFERRED_REGION: Record<Language, string> = { en: 'en-us', fil: 'fil-ph' }

/** The best voice for a language, or null if the device has none. */
export function pickVoice<V extends VoiceInfo>(voices: readonly V[], language: Language): V | null {
  const tag = (v: V) => v.lang.toLowerCase().replace('_', '-')
  const matching = voices.filter((v) => LANG_PREFIXES[language].some((p) => tag(v) === p || tag(v).startsWith(`${p}-`)))
  if (matching.length === 0) return null
  const score = (v: V) =>
    // Natural-sounding voices first (Edge's "Online (Natural)", then Google's), then the usual region.
    (/natural/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (tag(v) === PREFERRED_REGION[language] ? 1 : 0)
  return matching.reduce((best, v) => (score(v) > score(best) ? v : best))
}

function synth(): SpeechSynthesis | null {
  return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
}

export function speechAvailable(): boolean {
  return synth() !== null && typeof SpeechSynthesisUtterance !== 'undefined'
}

// The device's voices, cached so React sees the same list until it changes.
const NO_VOICES: SpeechSynthesisVoice[] = []
let voices: SpeechSynthesisVoice[] | null = null

function readVoices(): SpeechSynthesisVoice[] {
  const list = synth()?.getVoices() ?? []
  return list.length ? list : NO_VOICES
}

/** For useSyncExternalStore: the voices now. */
export function voicesSnapshot(): SpeechSynthesisVoice[] {
  voices ??= readVoices()
  return voices
}

/** For useSyncExternalStore: voices usually arrive a moment after the page loads. */
export function subscribeVoices(onChange: () => void): () => void {
  const s = synth()
  if (!s) return () => {}
  const update = () => {
    voices = readVoices()
    onChange()
  }
  s.addEventListener('voiceschanged', update)
  // They may have arrived before this subscription.
  if (readVoices().length !== voicesSnapshot().length) update()
  return () => s.removeEventListener('voiceschanged', update)
}

// Holds the utterance so it isn't garbage-collected mid-sentence (a Chrome bug).
const keep: { utterance: SpeechSynthesisUtterance | null } = { utterance: null }
let pending: ReturnType<typeof setTimeout> | undefined

/** Says `text`, cutting off anything still being said. */
export function speak(text: string, voice: SpeechSynthesisVoice): void {
  const s = synth()
  if (!s || !speechAvailable()) return
  stopSpeaking()
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  u.rate = 0.9 // a little slower, for young listeners
  u.pitch = 1.05
  keep.utterance = u
  // Some browsers drop a speak() that comes straight after cancel().
  pending = setTimeout(() => {
    try {
      s.speak(u)
    } catch {
      // Speech is a nice extra; never break the lesson over it.
    }
  }, 60)
}

export function stopSpeaking(): void {
  clearTimeout(pending)
  keep.utterance = null
  synth()?.cancel()
}
