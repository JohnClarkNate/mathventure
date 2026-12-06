import { Navigate, useNavigate, useParams } from 'react-router'
import { LessonPlayer } from '../components/lesson/LessonPlayer'
import { PageHeading } from '../components/ui/PageHeading'
import { getLesson } from '../content/lessons'
import { findLevelId, findSubject } from '../content/subjects'
import { useT } from '../i18n/useT'
import { isLevelUnlocked } from '../logic/progression'
import { useProfile } from '../state/contexts'

/** Plays a level's lesson, then goes on to the level's quiz. */
export function Learn() {
  const t = useT()
  const params = useParams()
  const navigate = useNavigate()
  const { progress, recordLesson } = useProfile()
  const subject = findSubject(params.subjectId)
  const levelId = findLevelId(params.levelId)

  if (!subject) return <Navigate to="/map" replace />
  if (!levelId || !isLevelUnlocked(progress, subject.id, levelId)) {
    return <Navigate to={`/subject/${subject.id}`} replace />
  }
  const playPath = `/play/${subject.id}/${levelId}`
  const lesson = getLesson(subject.id, levelId)
  // A level without a lesson goes straight to its quiz.
  if (!lesson) return <Navigate to={playPath} replace />

  const levelKey = `${subject.id}/${levelId}`

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-6">
      <PageHeading key={levelKey} title={t('lesson.title', { place: t(subject.placeKey) })} className="text-2xl sm:text-3xl" />
      <LessonPlayer
        key={`lesson-${levelKey}`}
        lesson={lesson}
        onDone={(finished) => {
          // Either way it won't play by itself again; finishing also marks it "Learned".
          recordLesson(subject.id, levelId, finished ? 'learned' : 'seen')
          navigate(playPath)
        }}
      />
    </main>
  )
}
