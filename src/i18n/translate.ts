import type { Language } from '../types/settings'
import { en, type TextKey } from './en'
import { fil } from './fil'

const dictionaries: Record<Language, Record<TextKey, string>> = { en, fil }

export type TextVars = Record<string, string | number>

/** Looks up a text key and fills `{name}` placeholders. Falls back to English. */
export function translate(language: Language, key: TextKey, vars?: TextVars): string {
  const text = dictionaries[language][key] ?? en[key]
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  )
}
