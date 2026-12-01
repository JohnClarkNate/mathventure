type Variant = 'primary' | 'secondary'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-btn font-extrabold no-underline ' +
  'transition-colors disabled:cursor-not-allowed disabled:opacity-50 ' +
  'contrast:border-[3px] contrast:border-black'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-white shadow-[0_4px_0_var(--color-primary-dark)] hover:bg-primary-dark ' +
    'active:translate-y-0.5 active:shadow-[0_2px_0_var(--color-primary-dark)] ' +
    'contrast:bg-black contrast:text-white contrast:shadow-none',
  secondary:
    'bg-surface text-ink border-2 border-line hover:bg-paper-dark ' +
    'contrast:bg-white contrast:text-black',
}

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-5 text-lg simple:min-h-14 simple:text-xl',
  lg: 'min-h-16 px-8 text-2xl simple:min-h-20',
}

/** Shared classes so <button> and <Link> look identical. */
export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', extra = ''): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`
}
