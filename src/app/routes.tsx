import { Route, Routes } from 'react-router'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'

// Phase 0: home and not-found only. Other routes arrive in Phase 1 (TECHNICAL_SPEC.md §3).
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
