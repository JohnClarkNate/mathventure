import { createContext, useContext } from 'react'
import type { MascotShape } from '../content/mascots'
import type { Profile } from '../content/profiles'
import type { Attempt, AttemptOutcome } from '../logic/rewards'
import type { LevelId, SubjectId } from '../types/content'
import type { LessonStatus, ProfileProgress } from '../types/progress'
import type { Settings } from '../types/settings'

export interface SettingsContextValue {
  settings: Settings
  updateSettings: (changes: Partial<Settings>) => void
}

export interface ProfileContextValue {
  activeProfile: Profile | null
  /** Progress of the active profile (empty if none is selected). */
  progress: ProfileProgress
  progressFor: (profileId: string) => ProfileProgress
  selectProfile: (profileId: string) => void
  clearProfile: () => void
  resetProgress: () => void
  /** Records a finished level for the active profile, saves, and returns what changed. */
  completeLevel: (subject: SubjectId, level: LevelId, attempt: Attempt) => AttemptOutcome | null
  /** Records that the active profile skipped ("seen") or finished ("learned") a level's lesson, and saves. */
  recordLesson: (subject: SubjectId, level: LevelId, status: LessonStatus) => void
  /** True once any save has failed or storage is unavailable. */
  saveFailed: boolean
}

export const SettingsContext = createContext<SettingsContextValue | null>(null)
export const ProfileContext = createContext<ProfileContextValue | null>(null)

export function useSettings(): SettingsContextValue {
  const value = useContext(SettingsContext)
  if (!value) throw new Error('useSettings must be used inside <AppDataProvider>')
  return value
}

export function useProfile(): ProfileContextValue {
  const value = useContext(ProfileContext)
  if (!value) throw new Error('useProfile must be used inside <AppDataProvider>')
  return value
}

/** The active learner's shape character, their buddy in lessons. */
export function useBuddy(): MascotShape {
  return useProfile().activeProfile?.character ?? 'circle'
}
