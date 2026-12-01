import { describe, expect, it } from 'vitest'
import { en } from '../i18n/en'
import { fil } from '../i18n/fil'
import { checkQuestion, numbersShown } from '../logic/answers'
import { SUBJECT_IDS } from '../types/content'
import { ACHIEVEMENTS } from './achievements'
import { SUBJECTS } from './index'
import { LEVEL_NAME_KEYS, SUBJECT_INFO } from './subjects'

const allLevels = SUBJECT_IDS.flatMap((s) => SUBJECTS[s].levels.map((level) => ({ subject: s, level })))
const allQuestions = allLevels.flatMap(({ level }) => level.questions)

describe('content', () => {
  it('has content for every subject', () => {
    for (const s of SUBJECT_IDS) expect(SUBJECTS[s].id).toBe(s)
  })

  it('has 5 questions in every written level', () => {
    for (const { subject, level } of allLevels) {
      expect(level.questions.length, `${subject}/${level.id}`).toBe(5)
    }
  })

  it('uses unique question ids', () => {
    const ids = allQuestions.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has no consistency errors', () => {
    for (const q of allQuestions) expect(checkQuestion(q), q.id).toEqual([])
  })

  it("keeps every number inside its level's range", () => {
    for (const { level } of allLevels) {
      const [min, max] = level.numberRange
      for (const q of level.questions) {
        for (const n of numbersShown(q)) {
          expect(n, `${q.id} shows ${n}`).toBeGreaterThanOrEqual(min)
          expect(n, `${q.id} shows ${n}`).toBeLessThanOrEqual(max)
        }
      }
    }
  })

  it('has every text key it refers to in both languages', () => {
    const keys = [
      ...SUBJECT_INFO.flatMap((s) => [s.nameKey, s.placeKey, ...Object.values(s.levelKeys)]),
      ...Object.values(LEVEL_NAME_KEYS),
      ...ACHIEVEMENTS.flatMap((a) => [a.nameKey, a.descKey]),
    ]
    for (const key of keys) {
      expect(en[key], key).toBeTruthy()
      expect(fil[key], key).toBeTruthy()
    }
  })
})
