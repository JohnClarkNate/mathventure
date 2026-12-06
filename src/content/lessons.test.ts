import { describe, expect, it } from 'vitest'
import { en } from '../i18n/en'
import { fil } from '../i18n/fil'
import { SUBJECT_IDS } from '../types/content'
import { LESSONS, getLesson } from './lessons'

const allBeats = LESSONS.flatMap((lesson) =>
  lesson.beats.map((beat, i) => ({ beat, where: `${lesson.subject}/${lesson.level} beat ${i + 1}` })),
)

describe('lessons', () => {
  it('has a lesson for every Beginner level', () => {
    for (const s of SUBJECT_IDS) expect(getLesson(s, 'beginner'), s).toBeDefined()
  })

  it('has one lesson per level at most', () => {
    const keys = LESSONS.map((l) => `${l.subject}/${l.level}`)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('keeps every lesson short: 4 to 8 beats', () => {
    for (const l of LESSONS) {
      expect(l.beats.length, l.subject).toBeGreaterThanOrEqual(4)
      expect(l.beats.length, l.subject).toBeLessThanOrEqual(8)
    }
  })

  it('ends every lesson by handing over to the quiz', () => {
    for (const l of LESSONS) expect(l.beats.at(-1)?.line, l.subject).toBe('lesson.ready')
  })

  it('has at least one practice question in every lesson', () => {
    for (const l of LESSONS) expect(l.beats.some((b) => b.type === 'pick'), l.subject).toBe(true)
  })

  it('gives every practice question 2–4 different options and a valid answer', () => {
    for (const { beat, where } of allBeats) {
      if (beat.type !== 'pick') continue
      expect(beat.options.length, where).toBeGreaterThanOrEqual(2)
      expect(beat.options.length, where).toBeLessThanOrEqual(4)
      expect(beat.answer, where).toBeGreaterThanOrEqual(0)
      expect(beat.answer, where).toBeLessThan(beat.options.length)
      const asText = beat.options.map((o) => JSON.stringify(o))
      expect(new Set(asText).size, where).toBe(asText.length)
    }
  })

  it('makes counting and adding answers match their pictures', () => {
    for (const { beat, where } of allBeats) {
      if (beat.type !== 'pick') continue
      const answer = beat.options[beat.answer]
      if (answer.kind !== 'number') continue
      const p = beat.picture
      if (p?.kind === 'group') expect(answer.n, where).toBe(p.count)
      if (p?.kind === 'sum') expect(answer.n, where).toBe(p.a + p.b)
      if (p?.kind === 'sequence' && p.hidden !== undefined) expect(answer.n, where).toBe(p.numbers[p.hidden])
    }
  })

  it('never has two "just listen" beats in a row, so the child acts at least every other beat', () => {
    for (const l of LESSONS) {
      l.beats.forEach((b, i) => {
        if (i > 0) expect(b.type === 'say' && l.beats[i - 1].type === 'say', `${l.subject} beat ${i + 1}`).toBe(false)
      })
    }
  })

  it('has at least one hands-on beat (counting, building, tapping) in every lesson', () => {
    for (const l of LESSONS) {
      expect(l.beats.some((b) => b.type !== 'say' && b.type !== 'pick'), l.subject).toBe(true)
    }
  })

  it('keeps hands-on beats small enough to tap (2–10 things) and well formed', () => {
    for (const { beat, where } of allBeats) {
      switch (beat.type) {
        case 'count-along':
          expect(beat.count, where).toBeGreaterThanOrEqual(2)
          expect(beat.count, where).toBeLessThanOrEqual(10)
          break
        case 'build':
          expect(beat.upTo, where).toBeGreaterThanOrEqual(2)
          expect(beat.upTo, where).toBeLessThanOrEqual(10)
          break
        case 'combine':
          expect(Math.min(beat.a, beat.b), where).toBeGreaterThanOrEqual(1)
          expect(beat.a + beat.b, where).toBeLessThanOrEqual(10)
          break
        case 'add-more':
          expect(beat.have, where).toBeGreaterThanOrEqual(1)
          expect(beat.want, where).toBeGreaterThan(beat.have)
          expect(beat.want, where).toBeLessThanOrEqual(10)
          break
        default:
          break
      }
      if (beat.type !== 'say' && beat.type !== 'pick') expect(beat.doneLine, where).not.toBe(beat.line)
    }
  })

  describe('lesson lines in English and Filipino', () => {
    const keys = [
      ...new Set(
        allBeats.flatMap(({ beat }) => [
          beat.line,
          ...('doneLine' in beat ? [beat.doneLine] : []),
          ...('countLine' in beat ? [beat.countLine] : []),
        ]),
      ),
    ]
    const digits = (s: string) => s.match(/\d+/g) ?? []
    const words = (s: string) => s.split(/\s+/).filter(Boolean).length

    it('is translated: no Filipino line is left in English', () => {
      for (const key of keys) expect(fil[key], key).not.toBe(en[key])
    })

    it('says the same numbers, in the same order, in both languages', () => {
      for (const key of keys) expect(digits(fil[key]), key).toEqual(digits(en[key]))
    })

    it('keeps every line short enough to hold attention (12 words at most)', () => {
      for (const key of keys) {
        expect(words(en[key]), `en ${key}`).toBeLessThanOrEqual(12)
        expect(words(fil[key]), `fil ${key}`).toBeLessThanOrEqual(12)
      }
    })
  })

  it('makes "which is bigger" answers the biggest option', () => {
    for (const { beat, where } of allBeats) {
      if (beat.type !== 'pick' || beat.line !== 'lesson.numbers.b.6') continue
      const sizes = beat.options.map((o) => (o.kind === 'tower' ? o.n : 0))
      expect(sizes[beat.answer], where).toBe(Math.max(...sizes))
    }
  })
})
