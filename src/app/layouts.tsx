import { Navigate, Outlet } from 'react-router'
import { AppHeader } from '../components/ui/AppHeader'
import { useProfile } from '../state/contexts'

/** Pages with the shared header. */
export function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <Outlet />
    </div>
  )
}

/** Sends the learner to profile selection if no profile is active. */
export function RequireProfile() {
  const { activeProfile } = useProfile()
  if (!activeProfile) return <Navigate to="/profiles" replace />
  return <Outlet />
}
