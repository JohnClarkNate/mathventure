import type { ObjectId } from '../../types/content'
import { CountableObject } from './CountableObject'

interface TensFrameProps {
  object: ObjectId
  count: number
  /** Accessible description, e.g. "14 apples". */
  label: string
}

/**
 * Shows any count as full frames of 10 (2 rows of 5) plus a partly filled frame.
 * Works for larger numbers too: 37 is three full frames and one with 7.
 */
export function TensFrame({ object, count, label }: TensFrameProps) {
  const frames = Math.max(1, Math.ceil(count / 10))
  return (
    <div role="img" aria-label={label} className="flex flex-wrap justify-center gap-3">
      {Array.from({ length: frames }, (_, f) => {
        const filled = Math.min(10, count - f * 10)
        return (
          <div
            key={f}
            className="grid grid-cols-5 gap-1 rounded-btn border-4 border-frame bg-surface p-1.5 contrast:border-black"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className="grid size-10 place-items-center rounded-md bg-paper sm:size-12 contrast:border-2 contrast:border-black"
              >
                {i < filled && <CountableObject object={object} className="size-8 sm:size-10" />}
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}
