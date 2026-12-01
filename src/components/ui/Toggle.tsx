import { useId } from 'react'
import { useT } from '../../i18n/useT'

interface ToggleProps {
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/** An on/off switch. State is shown by position, color and the words On/Off. */
export function Toggle({ label, description, checked, onChange }: ToggleProps) {
  const t = useT()
  const labelId = useId()
  const descId = useId()

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-card bg-surface p-4 contrast:border-[3px] contrast:border-black">
      <div className="min-w-[12rem] flex-1">
        <p id={labelId} className="text-xl font-extrabold">
          {label}
        </p>
        <p id={descId} className="text-ink-soft contrast:text-black">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={descId}
        onClick={() => onChange(!checked)}
        className={`flex min-h-12 shrink-0 items-center gap-2 rounded-full border-2 py-1 pr-4 pl-1 font-extrabold transition-colors ${
          checked
            ? 'border-primary-dark bg-primary text-white contrast:border-black contrast:bg-black'
            : 'border-line bg-paper-dark text-ink contrast:border-black contrast:bg-white contrast:text-black'
        }`}
      >
        <span
          aria-hidden="true"
          className={`size-9 rounded-full bg-white shadow transition-transform contrast:border-2 contrast:border-black ${
            checked ? 'order-last' : ''
          }`}
        />
        <span className={checked ? 'pl-3' : ''}>{checked ? t('common.on') : t('common.off')}</span>
      </button>
    </div>
  )
}
