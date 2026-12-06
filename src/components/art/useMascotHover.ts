import { useEffect } from 'react'

const HOP = 'is-hopping'

/** Start one hop on every character inside the hovered element, unless it is already hopping. */
function hop(container: Element) {
  container.querySelectorAll('.mascot-move').forEach((el) => {
    if (el.classList.contains(HOP)) return
    el.classList.add(HOP, 'has-hopped')
  })
}

/**
 * Makes characters hop while a mouse rests on an element marked `.mascot-hover`.
 * Each hop plays to the end before the next starts or the character settles,
 * so moving the pointer away never cuts a hop short.
 * Listens once on the document, so it covers every page.
 */
export function useMascotHover() {
  useEffect(() => {
    const onOver = (e: PointerEvent) => {
      // Touch has no hover; a tap should not leave a character hopping.
      if (e.pointerType === 'touch') return
      const container = (e.target as Element | null)?.closest?.('.mascot-hover')
      if (container) hop(container)
    }

    const onEnd = (e: AnimationEvent) => {
      if (e.animationName !== 'mascot-hover-hop') return
      const el = e.target as Element
      el.classList.remove(HOP)
      const container = el.closest('.mascot-hover')
      if (container?.matches(':hover')) {
        // Still hovered: hop again. Reading layout restarts the animation.
        void (el as HTMLElement | SVGElement).getBoundingClientRect()
        el.classList.add(HOP)
      }
    }

    document.addEventListener('pointerover', onOver)
    document.addEventListener('animationend', onEnd)
    return () => {
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('animationend', onEnd)
    }
  }, [])
}
