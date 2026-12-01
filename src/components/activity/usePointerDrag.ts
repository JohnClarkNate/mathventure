import { useRef, useState, type PointerEvent } from 'react'

export interface DragState {
  value: string
  x: number
  y: number
  /** The drop target under the pointer, if any. */
  over: string | null
}

interface Options {
  canDrag: (value: string) => boolean
  onDrop: (value: string, target: string) => void
}

/** Movement (px) before a press counts as a drag rather than a tap. */
const DRAG_THRESHOLD = 8

/**
 * Drag with Pointer Events, so it works with mouse, touch and pen, without a library.
 * Drop targets are elements with a `data-drop-value` attribute.
 * A press that doesn't move counts as a normal click, so tapping still works.
 */
export function usePointerDrag({ canDrag, onDrop }: Options) {
  const [drag, setDrag] = useState<DragState | null>(null)
  const press = useRef<{ value: string; x: number; y: number; id: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)

  const targetAt = (x: number, y: number) =>
    document.elementFromPoint(x, y)?.closest('[data-drop-value]')?.getAttribute('data-drop-value') ?? null

  const handlers = (value: string) => ({
    onPointerDown(e: PointerEvent<HTMLElement>) {
      suppressClick.current = false
      if (!canDrag(value) || (e.pointerType === 'mouse' && e.button !== 0)) return
      press.current = { value, x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const p = press.current
      if (!p || p.id !== e.pointerId) return
      if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < DRAG_THRESHOLD) return
      p.moved = true
      setDrag({ value, x: e.clientX, y: e.clientY, over: targetAt(e.clientX, e.clientY) })
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      const p = press.current
      press.current = null
      if (!p || p.id !== e.pointerId || !p.moved) return
      // A drag ended: don't also treat it as a tap.
      suppressClick.current = true
      setDrag(null)
      const target = targetAt(e.clientX, e.clientY)
      if (target !== null) onDrop(value, target)
    },
    onPointerCancel() {
      press.current = null
      setDrag(null)
    },
  })

  /** True (once) if the click that follows a drag should be ignored. */
  const isDragClick = () => {
    const was = suppressClick.current
    suppressClick.current = false
    return was
  }

  return { drag, handlers, isDragClick }
}
