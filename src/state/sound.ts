// Short sound effects made with the Web Audio API; no audio files (TECHNICAL_SPEC.md §13).
export type SoundKind = 'correct' | 'wrong' | 'complete'

/** [frequency Hz, start offset s] for each note. */
const NOTES: Record<SoundKind, [number, number][]> = {
  correct: [
    [523, 0],
    [659, 0.09],
    [784, 0.18],
  ],
  wrong: [
    [330, 0],
    [262, 0.14],
  ],
  complete: [
    [523, 0],
    [659, 0.11],
    [784, 0.22],
    [1047, 0.33],
  ],
}

let context: AudioContext | null = null

function getContext(): AudioContext | null {
  if (context) return context
  const w = window as Window & { webkitAudioContext?: typeof AudioContext }
  const Ctor = window.AudioContext ?? w.webkitAudioContext
  if (!Ctor) return null
  context = new Ctor()
  return context
}

/**
 * Plays a sound if sound is on. Called from click handlers, so browsers allow
 * the AudioContext to start. Fails silently if audio isn't available.
 */
export function playSound(kind: SoundKind, enabled: boolean): void {
  if (!enabled) return
  try {
    const ctx = getContext()
    if (!ctx) return
    if (ctx.state === 'suspended') void ctx.resume()
    const start = ctx.currentTime + 0.02
    for (const [freq, offset] of NOTES[kind]) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = kind === 'wrong' ? 'triangle' : 'sine'
      osc.frequency.value = freq
      const t = start + offset
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.25)
    }
  } catch {
    // Sound is optional; every sound also has a visual and text signal.
  }
}
