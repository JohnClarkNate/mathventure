import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'

interface NavItemProps {
  to: string
  icon: LucideIcon
  label: string
}

/**
 * Header link: icon with a visible text label.
 * On phones the label sits under the icon so all links fit on one row.
 */
export function NavItem({ to, icon: Icon, label }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `inline-flex min-h-12 min-w-12 flex-col items-center justify-center gap-0.5 rounded-btn px-2 py-1 text-sm font-extrabold sm:flex-row sm:gap-2 sm:px-3 sm:text-base ${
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
