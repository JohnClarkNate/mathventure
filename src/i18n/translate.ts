import { en, type TextKey } from './en'
import { fil } from './fil'

export type Language = 'en' | 'fil'

const dictionaries: Record<Language, Record<TextKey, string>> = { en, fil }

/** Looks up a text key and fills `{name}` placeholders. Falls back to English. */
export function translate(
  language: Language,
  key: TextKey,
  vars?: Record<string, string | number>,
): string {
  const text = dictionaries[language][key] ?? en[key]
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  )
}
