import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { Achievements } from '../pages/Achievements'
import { Activity } from '../pages/Activity'
import { AdventureMap } from '../pages/AdventureMap'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Profiles } from '../pages/Profiles'
import { Settings } from '../pages/Settings'
import { SubjectLevels } from '../pages/SubjectLevels'
import { MainLayout, RequireProfile } from './layouts'

// Development-only art review page; removed from production builds.
const ArtGallery = import.meta.env.DEV ? lazy(() => import('../pages/dev/ArtGallery')) : null

// Routes are added in the phase that builds each page (TECHNICAL_SPEC.md §3):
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
          <Route path="/subject/:subjectId" element={<SubjectLevels />} />
          <Route path="/play/:subjectId/:levelId" element={<Activity />} />
          <Route path="/achievements" element={<Achievements />} />
        </Route>
      </Route>
      {ArtGallery && (
        <Route
          path="/dev/art"
          element={
            <Suspense>
              <ArtGallery />
            </Suspense>
          }
        />
      )}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
