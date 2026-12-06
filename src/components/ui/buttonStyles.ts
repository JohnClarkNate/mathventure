type Variant = 'primary' | 'secondary' | 'danger'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-extrabold no-underline ' +
  'shadow-button transition-[background-color,transform] active:scale-[0.98] ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 ' +
  'contrast:border-[3px] contrast:border-black contrast:shadow-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-dark ' +
    'contrast:bg-black contrast:text-white',
  secondary:
    'bg-surface text-ink border border-line hover:bg-paper-dark ' +
    'contrast:bg-white contrast:text-black',
  danger:
    'bg-wrong text-white hover:bg-wrong-dark ' +
    'contrast:bg-black contrast:text-white',
}

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-lg simple:min-h-14 simple:text-xl',
  lg: 'min-h-16 px-10 text-2xl simple:min-h-20',
}

/** Shared classes so <button> and <Link> look identical. */
export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', extra = ''): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`
}
