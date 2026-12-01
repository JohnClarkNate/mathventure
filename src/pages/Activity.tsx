import { useCallback, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { ActivityRunner } from '../components/activity/ActivityRunner'
import { LevelComplete } from '../components/activity/LevelComplete'
import { PageHeading } from '../components/ui/PageHeading'
import { getLevel } from '../content'
import { LEVEL_NAME_KEYS, findSubject } from '../content/subjects'
import { useT } from '../i18n/useT'
import { isLevelUnlocked } from '../logic/progression'
import type { Attempt, AttemptOutcome } from '../logic/rewards'
import { useProfile } from '../state/contexts'
import { LEVEL_ORDER, type LevelId } from '../types/content'

function asLevelId(value: string | undefined): LevelId | null {
  return LEVEL_ORDER.find((l) => l === value) ?? null
}

/** Plays one level, then shows the Level Complete screen. */
export function Activity() {
  const t = useT()
  const params = useParams()
  const { progress, completeLevel } = useProfile()
  const subject = findSubject(params.subjectId)
  const levelId = asLevelId(params.levelId)

  const [run, setRun] = useState(0)
  const [finished, setFinished] = useState<{ attempt: Attempt; outcome: AttemptOutcome } | null>(null)

  const onFinished = useCallback(
    (attempt: Attempt) => {
      if (!subject || !levelId) return
      const outcome = completeLevel(subject.id, levelId, attempt)
      if (outcome) setFinished({ attempt, outcome })
    },
    [completeLevel, subject, levelId],
  )

  // Reset when moving to another level (e.g. "Next level").
  const levelKey = `${params.subjectId}/${params.levelId}`
  const [shownKey, setShownKey] = useState(levelKey)
  if (shownKey !== levelKey) {
    setShownKey(levelKey)
    setFinished(null)
    setRun((r) => r + 1)
  }

  if (!subject) return <Navigate to="/map" replace />
  const level = levelId ? getLevel(subject.id, levelId) : undefined
  // Unknown, unwritten or locked levels go back to the subject page.
  // A just-finished level stays on screen even though progress changed.
  if (!levelId || !level || level.questions.length === 0) return <Navigate to={`/subject/${subject.id}`} replace />
  if (!finished && !isLevelUnlocked(progress, subject.id, levelId)) {
    return <Navigate to={`/subject/${subject.id}`} replace />
  }

  const title = `${t(subject.placeKey)}: ${t(LEVEL_NAME_KEYS[levelId])}`

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-6">
      <PageHeading key={levelKey} title={title} className="text-2xl sm:text-3xl" />
      {finished ? (
        <LevelComplete
          subject={subject.id}
          level={levelId}
          attempt={finished.attempt}
          outcome={finished.outcome}
          onPlayAgain={() => {
            setFinished(null)
            setRun((r) => r + 1)
          }}
        />
      ) : (
        <ActivityRunner key={`${levelKey}#${run}`} questions={level.questions} onFinished={onFinished} />
      )}
    </main>
  )
}
