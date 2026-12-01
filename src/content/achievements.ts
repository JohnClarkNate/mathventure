import type { TextKey } from '../i18n/en'
import type { AchievementId } from '../types/progress'

export interface AchievementInfo {
  id: AchievementId
  nameKey: TextKey
  descKey: TextKey
}

/** Badge list, in display order. Conditions live in logic/achievements.ts. */
export const ACHIEVEMENTS: readonly AchievementInfo[] = [
  { id: 'first-steps', nameKey: 'badge.first-steps', descKey: 'badge.first-steps.desc' },
  { id: 'perfect', nameKey: 'badge.perfect', descKey: 'badge.perfect.desc' },
  { id: 'explorer', nameKey: 'badge.explorer', descKey: 'badge.explorer.desc' },
  { id: 'numbers-champion', nameKey: 'badge.numbers-champion', descKey: 'badge.numbers-champion.desc' },
  { id: 'counting-champion', nameKey: 'badge.counting-champion', descKey: 'badge.counting-champion.desc' },
  { id: 'shapes-champion', nameKey: 'badge.shapes-champion', descKey: 'badge.shapes-champion.desc' },
  { id: 'addition-champion', nameKey: 'badge.addition-champion', descKey: 'badge.addition-champion.desc' },
  { id: 'star-collector', nameKey: 'badge.star-collector', descKey: 'badge.star-collector.desc' },
]

export function findAchievement(id: AchievementId): AchievementInfo {
  const found = ACHIEVEMENTS.find((a) => a.id === id)
  if (!found) throw new Error(`Unknown achievement ${id}`)
  return found
}
