import { Route, Routes } from 'react-router'
import { AdventureMap } from '../pages/AdventureMap'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Profiles } from '../pages/Profiles'
import { Settings } from '../pages/Settings'
import { MainLayout, RequireProfile } from './layouts'

// Routes are added in the phase that builds each page (TECHNICAL_SPEC.md §3):
// Phase 2 adds /subject/:subjectId; Phase 3 adds /play/:subjectId/:levelId and /achievements;
// Phase 5 adds /progress.
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/profiles" element={<Profiles />} />
      <Route element={<MainLayout />}>
        <Route path="/settings" element={<Settings />} />
        <Route element={<RequireProfile />}>
          <Route path="/map" element={<AdventureMap />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
