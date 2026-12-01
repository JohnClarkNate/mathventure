import type { ObjectId } from '../../types/content'
import { CountableObject } from './CountableObject'
import { TensFrame } from './TensFrame'

interface ObjectGroupProps {
  object: ObjectId
  count: number
  /** Text alternative, e.g. "7 apples". Omit inside a labelled button. */
  label?: string
  /** Size classes for each object. */
  size?: string
}

/** Up to 10 objects in rows of 5; more than 10 are shown in tens frames. */
export function ObjectGroup({ object, count, label, size = 'size-10 sm:size-12' }: ObjectGroupProps) {
  if (count > 10) return <TensFrame object={object} count={count} label={label ?? String(count)} />
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const }
  return (
    <div
      {...a11y}
      className={`grid justify-center gap-1 ${count > 5 ? 'grid-cols-5' : ''}`}
      style={count <= 5 ? { gridTemplateColumns: `repeat(${Math.max(count, 1)}, auto)` } : undefined}
    >
      {Array.from({ length: count }, (_, i) => (
        <CountableObject key={i} object={object} className={size} />
      ))}
    </div>
  )
}
