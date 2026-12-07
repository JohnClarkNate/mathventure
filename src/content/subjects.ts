import type { TextKey } from '../i18n/en'
import { LEVEL_ORDER, type LevelId, type SubjectId } from '../types/content'

/** Display info for each subject's place on the adventure map. */
export interface SubjectInfo {
  id: SubjectId
  nameKey: TextKey
  placeKey: TextKey
  /** Short description of each level's content. */
  levelKeys: Record<LevelId, TextKey>
  /** Where the place's button sits on the map, as % of the map's size. */
  mapPosition: { x: number; y: number }
}

export const SUBJECT_INFO: readonly SubjectInfo[] = [
  {
    id: 'numbers',
    nameKey: 'subject.numbers',
    placeKey: 'place.numbers',
    levelKeys: {
      beginner: 'levelDesc.numbers.beginner',
      intermediate: 'levelDesc.numbers.intermediate',
      advanced: 'levelDesc.numbers.advanced',
    },
    mapPosition: { x: 16, y: 74 },
  },
  {
    id: 'counting',
    nameKey: 'subject.counting',
    placeKey: 'place.counting',
    levelKeys: {
      beginner: 'levelDesc.counting.beginner',
      intermediate: 'levelDesc.counting.intermediate',
      advanced: 'levelDesc.counting.advanced',
    },
    mapPosition: { x: 40, y: 49 },
  },
  {
    id: 'shapes',
    nameKey: 'subject.shapes',
    placeKey: 'place.shapes',
    levelKeys: {
      beginner: 'levelDesc.shapes.beginner',
      intermediate: 'levelDesc.shapes.intermediate',
      advanced: 'levelDesc.shapes.advanced',
    },
    mapPosition: { x: 64, y: 77 },
  },
  {
    id: 'addition',
    nameKey: 'subject.addition',
    placeKey: 'place.addition',
    levelKeys: {
      beginner: 'levelDesc.addition.beginner',
      intermediate: 'levelDesc.addition.intermediate',
      advanced: 'levelDesc.addition.advanced',
    },
    mapPosition: { x: 84, y: 54 },
  },
]

export function findSubject(id: string | undefined): SubjectInfo | null {
  return SUBJECT_INFO.find((s) => s.id === id) ?? null
}

/** The level id in a URL, or null if it isn't one. */
export function findLevelId(value: string | undefined): LevelId | null {
  return LEVEL_ORDER.find((l) => l === value) ?? null
}

export const LEVEL_NAME_KEYS: Record<LevelId, TextKey> = {
  beginner: 'level.beginner',
  intermediate: 'level.intermediate',
  advanced: 'level.advanced',
}
