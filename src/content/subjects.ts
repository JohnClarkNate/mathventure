import type { TextKey } from '../i18n/en'
import type { SubjectId } from '../types/content'

/** Display info for each subject's place on the adventure map. */
export interface SubjectInfo {
  id: SubjectId
  nameKey: TextKey
  placeKey: TextKey
}

export const SUBJECT_INFO: readonly SubjectInfo[] = [
  { id: 'numbers', nameKey: 'subject.numbers', placeKey: 'place.numbers' },
  { id: 'counting', nameKey: 'subject.counting', placeKey: 'place.counting' },
  { id: 'shapes', nameKey: 'subject.shapes', placeKey: 'place.shapes' },
  { id: 'addition', nameKey: 'subject.addition', placeKey: 'place.addition' },
]
