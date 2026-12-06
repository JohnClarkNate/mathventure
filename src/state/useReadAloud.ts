import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'
import { useSettings } from './contexts'
import { pickVoice, speak, speechAvailable, stopSpeaking, subscribeVoices, voicesSnapshot } from './speech'

/**
 * Read-aloud for the current language. `canSpeak` is false when the setting
 * is off, the browser has no speech, or there is no voice for the language.
 * Anything still being said stops when the component using this unmounts.
 */
export function useReadAloud() {
  const { settings } = useSettings()
  const voices = useSyncExternalStore(subscribeVoices, voicesSnapshot)
  const voice = useMemo(() => pickVoice(voices, settings.language), [voices, settings.language])
  const canSpeak = settings.readAloud && speechAvailable() && voice !== null

  const say = useCallback(
    (text: string) => {
      if (canSpeak && voice) speak(text, voice)
    },
    [canSpeak, voice],
  )

  // Stop at once when read-aloud is turned off, and when leaving the page.
  useEffect(() => {
    if (!canSpeak) stopSpeaking()
  }, [canSpeak])
  useEffect(() => stopSpeaking, [])

  return { canSpeak, say }
}
