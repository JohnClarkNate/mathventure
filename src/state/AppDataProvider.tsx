import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { findProfile } from '../content/profiles'
import { recordLesson as recordLessonIn } from '../logic/lessons'
import { applyAttempt, type Attempt, type AttemptOutcome } from '../logic/rewards'
import type { LevelId, SubjectId } from '../types/content'
import type { LessonStatus } from '../types/progress'
import type { Settings } from '../types/settings'
import {
  ProfileContext,
  SettingsContext,
  type ProfileContextValue,
  type SettingsContextValue,
} from './contexts'
import { emptyProgress, getBrowserStore, isWritable, load, save, type SavedData } from './storage'

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

/** Applies settings to <html> so CSS variants and screen readers pick them up. */
function applySettingsToDocument(settings: Settings) {
  const root = document.documentElement
  root.lang = settings.language
  root.classList.toggle('ll-large-text', settings.largeText)
  root.classList.toggle('ll-contrast', settings.highContrast)
  root.classList.toggle('ll-reduced-motion', settings.reducedMotion)
  root.classList.toggle('ll-simplified', settings.simplified)
}

/** Holds all saved data and provides it through SettingsContext and ProfileContext. */
export function AppDataProvider({ children }: { children: ReactNode }) {
  const [store] = useState(getBrowserStore)
  const [storageWorks] = useState(() => store !== null && isWritable(store))
  const [data, setData] = useState<SavedData>(() => load(store, prefersReducedMotion()))
  const [lastSaveOk, setLastSaveOk] = useState(true)

  // Latest data, so several updates in one event build on each other.
  const dataRef = useRef(data)

  /** Applies a change, then saves it. Called only from event handlers. */
  const commit = useCallback(
    (update: (current: SavedData) => SavedData) => {
      const next = update(dataRef.current)
      if (next === dataRef.current) return
      dataRef.current = next
      setData(next)
      if (storageWorks) setLastSaveOk(save(store, next))
    },
    [store, storageWorks],
  )

  useEffect(() => {
    applySettingsToDocument(data.settings)
  }, [data.settings])

  const updateSettings = useCallback(
    (changes: Partial<Settings>) =>
      commit((d) => ({ ...d, settings: { ...d.settings, ...changes } })),
    [commit],
  )

  const selectProfile = useCallback(
    (profileId: string) => {
      if (!findProfile(profileId)) return
      commit((d) => ({ ...d, activeProfileId: profileId }))
    },
    [commit],
  )

  const clearProfile = useCallback(
    () => commit((d) => ({ ...d, activeProfileId: null })),
    [commit],
  )

  const resetProgress = useCallback(
    () =>
      commit((d) =>
        d.activeProfileId
          ? { ...d, progress: { ...d.progress, [d.activeProfileId]: emptyProgress() } }
          : d,
      ),
    [commit],
  )

  const completeLevel = useCallback(
    (subject: SubjectId, level: LevelId, attempt: Attempt): AttemptOutcome | null => {
      const profileId = dataRef.current.activeProfileId
      if (!profileId) return null
      const before = dataRef.current.progress[profileId] ?? emptyProgress()
      const outcome = applyAttempt(before, subject, level, attempt, new Date())
      commit((d) => ({ ...d, progress: { ...d.progress, [profileId]: outcome.progress } }))
      return outcome
    },
    [commit],
  )

  const recordLesson = useCallback(
    (subject: SubjectId, level: LevelId, status: LessonStatus) => {
      commit((d) => {
        const profileId = d.activeProfileId
        if (!profileId) return d
        const before = d.progress[profileId] ?? emptyProgress()
        const after = recordLessonIn(before, subject, level, status)
        return after === before ? d : { ...d, progress: { ...d.progress, [profileId]: after } }
      })
    },
    [commit],
  )

  const progressFor = useCallback(
    (profileId: string) => data.progress[profileId] ?? emptyProgress(),
    [data.progress],
  )

  const settingsValue = useMemo<SettingsContextValue>(
    () => ({ settings: data.settings, updateSettings }),
    [data.settings, updateSettings],
  )

  const activeProfile = findProfile(data.activeProfileId)
  const profileValue = useMemo<ProfileContextValue>(
    () => ({
      activeProfile,
      progress: activeProfile ? progressFor(activeProfile.id) : emptyProgress(),
      progressFor,
      selectProfile,
      clearProfile,
      resetProgress,
      completeLevel,
      recordLesson,
      saveFailed: !storageWorks || !lastSaveOk,
    }),
    [
      activeProfile,
      progressFor,
      selectProfile,
      clearProfile,
      resetProgress,
      completeLevel,
      recordLesson,
      storageWorks,
      lastSaveOk,
    ],
  )

  return (
    <SettingsContext.Provider value={settingsValue}>
      <ProfileContext.Provider value={profileValue}>{children}</ProfileContext.Provider>
    </SettingsContext.Provider>
  )
}
