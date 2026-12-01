import { useCallback } from 'react'
import type { TextKey } from './en'
import { translate, type Language } from './translate'

/**
 * Returns `t(key, vars)` for the current language.
 * Phase 0: always English. Phase 1 reads the language from SettingsContext.
 */
export function useT() {
  const language: Language = 'en'
  return useCallback(
    (key: TextKey, vars?: Record<string, string | number>) => translate(language, key, vars),
    [language],
  )
}
