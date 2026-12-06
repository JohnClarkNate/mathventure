import { Navigate, Outlet, useLocation } from 'react-router'
import { AppHeader } from '../components/ui/AppHeader'
import { useProfile } from '../state/contexts'

/** Pages with the shared header. */
export function MainLayout() {
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      {/* Keyed by path so each page eases in. */}
      <div key={pathname} className="flex flex-1 flex-col animate-page-in">
        <Outlet />
      </div>
    </div>
  )
}

/** Sends the learner to profile selection if no profile is active. */
export function RequireProfile() {
  const { activeProfile } = useProfile()
  if (!activeProfile) return <Navigate to="/profiles" replace />
  return <Outlet />
}
