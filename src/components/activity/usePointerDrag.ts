import { useEffect, useRef, useState, type PointerEvent } from 'react'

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
/** Distance (px) from the top or bottom of the window where dragging scrolls the page. */
const SCROLL_EDGE = 80

const targetAt = (x: number, y: number) =>
  document.elementFromPoint(x, y)?.closest('[data-drop-value]')?.getAttribute('data-drop-value') ?? null

/**
 * Drag with Pointer Events, so it works with mouse, touch and pen, without a library.
 * Drop targets are elements with a `data-drop-value` attribute.
 * A press that doesn't move counts as a normal click, so tapping still works.
 * Holding a dragged item near the top or bottom edge scrolls the page, so
 * targets below the fold can be reached on small screens.
 */
export function usePointerDrag({ canDrag, onDrop }: Options) {
  const [drag, setDrag] = useState<DragState | null>(null)
  const press = useRef<{ value: string; x: number; y: number; id: number; moved: boolean } | null>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const frame = useRef<number | null>(null)
  const suppressClick = useRef(false)

  const stopScrolling = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = null
    pointer.current = null
  }

  // Auto-scroll loop: runs while dragging, scrolls faster closer to the edge.
  const scrollTick = () => {
    const pos = pointer.current
    if (!pos) {
      frame.current = null
      return
    }
    let dy = 0
    if (pos.y > window.innerHeight - SCROLL_EDGE) dy = Math.ceil((pos.y - (window.innerHeight - SCROLL_EDGE)) / 5) + 2
    else if (pos.y < SCROLL_EDGE) dy = -(Math.ceil((SCROLL_EDGE - pos.y) / 5) + 2)
    if (dy !== 0) {
      window.scrollBy(0, dy)
      // The page moved under the pointer, so the target under it may have changed.
      setDrag((d) => (d ? { ...d, over: targetAt(pos.x, pos.y) } : d))
    }
    frame.current = requestAnimationFrame(scrollTick)
  }

  useEffect(() => stopScrolling, [])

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
      pointer.current = { x: e.clientX, y: e.clientY }
      if (frame.current === null) frame.current = requestAnimationFrame(scrollTick)
      setDrag({ value, x: e.clientX, y: e.clientY, over: targetAt(e.clientX, e.clientY) })
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      const p = press.current
      press.current = null
      stopScrolling()
      if (!p || p.id !== e.pointerId || !p.moved) return
      // A drag ended: don't also treat it as a tap.
      suppressClick.current = true
      setDrag(null)
      const target = targetAt(e.clientX, e.clientY)
      if (target !== null) onDrop(value, target)
    },
    onPointerCancel() {
      press.current = null
      stopScrolling()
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
