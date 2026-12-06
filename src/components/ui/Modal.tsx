import { useEffect, useId, useRef, type ReactNode } from 'react'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

/**
 * A modal dialog built on the native <dialog> element: the rest of the page
 * becomes inert, focus stays inside, Esc closes it, and focus returns to the
 * button that opened it.
 */
export function Modal({ open, title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const returnFocusTo = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      returnFocusTo.current = document.activeElement as HTMLElement | null
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
      returnFocusTo.current?.focus()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        // Esc: let React state decide, so the dialog and state never disagree.
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-card bg-surface p-6 text-ink shadow-2xl backdrop:bg-ink/50 contrast:border-[3px] contrast:border-black contrast:text-black sm:p-8"
    >
      <h2 id={titleId} className="mb-3 text-2xl font-display font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  )
}
