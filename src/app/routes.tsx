import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { Achievements } from '../pages/Achievements'
import { Activity } from '../pages/Activity'
import { AdventureMap } from '../pages/AdventureMap'
import { Home } from '../pages/Home'
import { Learn } from '../pages/Learn'
import { NotFound } from '../pages/NotFound'
import { Profiles } from '../pages/Profiles'
import { Progress } from '../pages/Progress'
import { Settings } from '../pages/Settings'
import { SubjectLevels } from '../pages/SubjectLevels'
import { MainLayout, RequireProfile } from './layouts'

// Development-only art review page; removed from production builds.
const ArtGallery = import.meta.env.DEV ? lazy(() => import('../pages/dev/ArtGallery')) : null

// Routes: TECHNICAL_SPEC.md §3.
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
          <Route path="/learn/:subjectId/:levelId" element={<Learn />} />
          <Route path="/play/:subjectId/:levelId" element={<Activity />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/progress" element={<Progress />} />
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
