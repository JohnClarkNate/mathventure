import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { buttonClasses } from '../components/ui/buttonStyles'
import { Modal } from '../components/ui/Modal'
import { PageHeading } from '../components/ui/PageHeading'
import { Toggle } from '../components/ui/Toggle'
import type { TextKey } from '../i18n/en'
import { useT } from '../i18n/useT'
import { useProfile, useSettings } from '../state/contexts'
import { TOGGLE_SETTINGS, type Language, type ToggleSetting } from '../types/settings'

const LANGUAGES: { id: Language; labelKey: TextKey }[] = [
  { id: 'en', labelKey: 'settings.language.en' },
  { id: 'fil', labelKey: 'settings.language.fil' },
]

const TOGGLE_TEXT: Record<ToggleSetting, { label: TextKey; desc: TextKey }> = {
  largeText: { label: 'settings.largeText', desc: 'settings.largeText.desc' },
  highContrast: { label: 'settings.highContrast', desc: 'settings.highContrast.desc' },
  sound: { label: 'settings.sound', desc: 'settings.sound.desc' },
  readAloud: { label: 'settings.readAloud', desc: 'settings.readAloud.desc' },
  reducedMotion: { label: 'settings.reducedMotion', desc: 'settings.reducedMotion.desc' },
  simplified: { label: 'settings.simplified', desc: 'settings.simplified.desc' },
}

export function Settings() {
  const t = useT()
  const { settings, updateSettings } = useSettings()
  const { activeProfile, resetProgress } = useProfile()

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <PageHeading title={t('settings.title')} />

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-2xl font-display font-semibold">{t('settings.language')}</legend>
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map((lang) => (
            <label
              key={lang.id}
              className="flex min-h-16 cursor-pointer items-center justify-center gap-3 rounded-card border-4 border-transparent bg-surface px-4 text-xl font-bold has-checked:border-primary has-checked:bg-primary-soft has-focus-visible:outline-4 has-focus-visible:outline-focus contrast:border-black contrast:has-checked:bg-black contrast:has-checked:text-white"
            >
              <input
                type="radio"
                name="language"
                value={lang.id}
                checked={settings.language === lang.id}
                onChange={() => updateSettings({ language: lang.id })}
                className="size-6 accent-primary"
              />
              {/* Each language name is shown in its own language. */}
              <span lang={lang.id}>{t(lang.labelKey)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="settings-options" className="flex flex-col gap-3">
        <h2 id="settings-options" className="text-2xl font-display font-semibold">
          {t('settings.options')}
        </h2>
        {TOGGLE_SETTINGS.map((key) => (
          <Toggle
            key={key}
            label={t(TOGGLE_TEXT[key].label)}
            description={t(TOGGLE_TEXT[key].desc)}
            checked={settings[key]}
            onChange={(value) => updateSettings({ [key]: value })}
          />
        ))}
      </section>

      {activeProfile && <ResetProgress name={activeProfile.name} onReset={resetProgress} />}
    </main>
  )
}

/** "Start over" for the active player, behind a confirmation dialog. */
function ResetProgress({ name, onReset }: { name: string; onReset: () => void }) {
  const t = useT()
  const [confirming, setConfirming] = useState(false)
  const [done, setDone] = useState(false)

  return (
    <section aria-labelledby="settings-reset" className="flex flex-col gap-3">
      <h2 id="settings-reset" className="text-2xl font-display font-semibold">
        {t('settings.reset.heading')}
      </h2>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card bg-surface p-4 contrast:border-[3px] contrast:border-black">
        <p className="min-w-[12rem] flex-1 text-ink-soft contrast:text-black">{t('settings.reset.desc', { name })}</p>
        <button
          type="button"
          onClick={() => {
            setDone(false)
            setConfirming(true)
          }}
          className={buttonClasses('secondary', 'md', 'border-wrong text-wrong contrast:text-black')}
        >
          <RotateCcw aria-hidden="true" className="size-5" />
          {t('settings.reset.button')}
        </button>
      </div>
      <p role="status" className="min-h-6 font-bold text-correct contrast:text-black">
        {done ? t('reset.done', { name }) : ''}
      </p>

      <Modal open={confirming} title={t('reset.title', { name })} onClose={() => setConfirming(false)}>
        <p className="mb-6 text-lg">{t('reset.body', { name })}</p>
        <div className="flex flex-wrap justify-end gap-3">
          {/* Cancel comes first, so it gets focus when the dialog opens. */}
          <button type="button" autoFocus onClick={() => setConfirming(false)} className={buttonClasses('secondary', 'md')}>
            {t('reset.cancel')}
          </button>
          <button
            type="button"
            onClick={() => {
              onReset()
              setConfirming(false)
              setDone(true)
            }}
            className={buttonClasses('danger', 'md')}
          >
            {t('reset.confirm')}
          </button>
        </div>
      </Modal>
    </section>
  )
}
