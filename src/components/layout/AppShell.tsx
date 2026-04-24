import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

export function AppShell() {
  const forceNightMode = useUIStore((s) => s.forceNightMode)

  return (
    <div className={cn('min-h-screen bg-night-900 text-white', forceNightMode && 'night-mode')}>
      <Header />
      <main className="pb-20 pt-2 px-4 max-w-lg mx-auto">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
