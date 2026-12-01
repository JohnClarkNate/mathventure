import { useCallback } from 'react'
import { useSettings } from '../state/contexts'
import type { TextKey } from './en'
import { translate, type TextVars } from './translate'

/** Returns `t(key, vars)` for the current language. */
export function useT() {
  const { settings } = useSettings()
  const { language } = settings
  return useCallback(
    (key: TextKey, vars?: TextVars) => translate(language, key, vars),
    [language],
  )
}
