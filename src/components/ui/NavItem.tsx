import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'

interface NavItemProps {
  to: string
  icon: LucideIcon
  label: string
}

/** Header link: icon with a visible text label. */
export function NavItem({ to, icon: Icon, label }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-btn px-3 font-extrabold ${
          isActive
            ? 'bg-primary-soft text-primary-dark contrast:bg-black contrast:text-white'
            : 'text-ink hover:bg-paper-dark contrast:text-black'
        }`
      }
    >
      <Icon aria-hidden="true" className="size-6" />
      <span>{label}</span>
    </NavLink>
  )
}
