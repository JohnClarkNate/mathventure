// Prompt text for each question type, chosen from i18n keys (TECHNICAL_SPEC.md §12).
import type { TextKey } from '../../i18n/en'
import type { TextVars } from '../../i18n/translate'
import { objectWord, shapeWord } from '../../i18n/words'
import { assertNever } from '../../logic/answers'
import type { Question } from '../../types/content'

type T = (key: TextKey, vars?: TextVars) => string

export function promptText(t: T, q: Question): string {
  switch (q.type) {
    case 'number-match':
      return t('prompt.number-match')
    case 'missing-number':
      return t('prompt.missing-number')
    case 'compare':
      return t(q.ask === 'bigger' ? 'prompt.compare.bigger' : 'prompt.compare.smaller')
    case 'count':
      return t('prompt.count', { object: objectWord(t, q.object, 2) })
    case 'shape-match':
      return q.cue === 'picture'
        ? t('prompt.shape-match.picture')
        : t('prompt.shape-match.name', { shape: shapeWord(t, q.target) })
    case 'shape-sort':
      return t(q.rule === 'shape' ? 'prompt.shape-sort.shape' : 'prompt.shape-sort.sides')
    case 'add':
      return t('prompt.add', { object: objectWord(t, q.object, 2) })
    case 'missing-part':
      return t('prompt.missing-part', { object: objectWord(t, q.object, 2), total: q.total })
    default:
      return assertNever(q)
  }
}
