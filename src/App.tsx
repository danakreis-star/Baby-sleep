import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { Onboarding } from '@/pages/Onboarding'
import { Dashboard } from '@/pages/Dashboard'
import { Logger } from '@/pages/Logger'
import { Recommendations } from '@/pages/Recommendations'
import { History } from '@/pages/History'
import { Training } from '@/pages/Training'
import { Settings } from '@/pages/Settings'
import { useBabyStore } from '@/store/babyStore'
import { ROUTES } from '@/constants/routes'

function RequiresBaby({ children }: { children: React.ReactNode }) {
  const { babies } = useBabyStore()
  if (babies.length === 0) return <Navigate to={ROUTES.ONBOARDING} replace />
  return <>{children}</>
}

export default function App() {
  const { loadBabies } = useBabyStore()

  useEffect(() => {
    loadBabies()
  }, [loadBabies])

  return (
    <Routes>
      <Route path={ROUTES.ONBOARDING} element={<Onboarding />} />
      <Route
        element={
          <RequiresBaby>
            <AppShell />
          </RequiresBaby>
        }
      >
        <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
        <Route path={ROUTES.LOG} element={<Logger />} />
        <Route path={ROUTES.RECOMMENDATIONS} element={<Recommendations />} />
        <Route path={ROUTES.HISTORY} element={<History />} />
        <Route path={ROUTES.TRAINING} element={<Training />} />
        <Route path={ROUTES.SETTINGS} element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    </Routes>
  )
}
