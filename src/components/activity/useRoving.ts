import { useCallback, useRef, useState, type KeyboardEvent } from 'react'

/**
 * Roving tab index for a group of buttons: Tab enters and leaves the group,
 * arrow keys (and Home/End) move between enabled buttons inside it.
 */
export function useRoving(count: number, isEnabled: (index: number) => boolean) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)

  const enabled = Array.from({ length: count }, (_, i) => i).filter(isEnabled)
  const current = enabled.includes(active) ? active : (enabled[0] ?? -1)

  const focusAt = useCallback((index: number) => {
    setActive(index)
    refs.current[index]?.focus()
  }, [])

  /** Moves focus to the next enabled button after `from` (wrapping). */
  const focusNextFrom = (from: number) => {
    if (enabled.length === 0) return
    const next = enabled.find((i) => i > from) ?? enabled[0]
    focusAt(next)
  }

  const onKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const pos = enabled.indexOf(index)
    if (pos < 0 || enabled.length === 0) return
    let target: number | undefined
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = enabled[(pos + 1) % enabled.length]
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      target = enabled[(pos - 1 + enabled.length) % enabled.length]
    else if (event.key === 'Home') target = enabled[0]
    else if (event.key === 'End') target = enabled[enabled.length - 1]
    if (target === undefined) return
    event.preventDefault()
    focusAt(target)
  }

  return {
    ref: (index: number) => (el: HTMLButtonElement | null) => {
      refs.current[index] = el
    },
    tabIndex: (index: number) => (index === current ? 0 : -1),
    onKeyDown,
    onFocus: (index: number) => () => setActive(index),
    focusNextFrom,
  }
}
