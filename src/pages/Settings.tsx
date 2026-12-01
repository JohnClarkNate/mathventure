import { Toggle } from '../components/ui/Toggle'
import { PageHeading } from '../components/ui/PageHeading'
import type { TextKey } from '../i18n/en'
import { useT } from '../i18n/useT'
import { useSettings } from '../state/contexts'
import { TOGGLE_SETTINGS, type Language, type ToggleSetting } from '../types/settings'

const LANGUAGES: { id: Language; labelKey: TextKey }[] = [
  { id: 'en', labelKey: 'settings.language.en' },
  { id: 'fil', labelKey: 'settings.language.fil' },
]

const TOGGLE_TEXT: Record<ToggleSetting, { label: TextKey; desc: TextKey }> = {
  largeText: { label: 'settings.largeText', desc: 'settings.largeText.desc' },
  highContrast: { label: 'settings.highContrast', desc: 'settings.highContrast.desc' },
  sound: { label: 'settings.sound', desc: 'settings.sound.desc' },
  reducedMotion: { label: 'settings.reducedMotion', desc: 'settings.reducedMotion.desc' },
  simplified: { label: 'settings.simplified', desc: 'settings.simplified.desc' },
}

export function Settings() {
  const t = useT()
  const { settings, updateSettings } = useSettings()

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <PageHeading title={t('settings.title')} />

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-2xl font-black">{t('settings.language')}</legend>
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map((lang) => (
            <label
              key={lang.id}
              className="flex min-h-16 cursor-pointer items-center justify-center gap-3 rounded-card border-4 border-transparent bg-surface px-4 text-xl font-extrabold has-checked:border-primary has-checked:bg-primary-soft has-focus-visible:outline-4 has-focus-visible:outline-focus contrast:border-black contrast:has-checked:bg-black contrast:has-checked:text-white"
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
        <h2 id="settings-options" className="text-2xl font-black">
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
    </main>
  )
}
