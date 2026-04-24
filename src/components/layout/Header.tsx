import { Link } from 'react-router-dom'
import { Settings, MoonStar } from 'lucide-react'
import { useBabyStore } from '@/store/babyStore'
import { ROUTES } from '@/constants/routes'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

export function Header() {
  const { babies, activeBabyId } = useBabyStore()
  const { forceNightMode, toggleNightMode } = useUIStore()
  const activeBaby = babies.find((b) => b.id === activeBabyId)

  return (
    <header className="sticky top-0 z-30 bg-night-900/95 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌙</span>
          <div>
            <h1 className="text-sm font-semibold text-white leading-none">SleepTrack</h1>
            {activeBaby && <p className="text-xs text-white/50">{activeBaby.name}</p>}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={toggleNightMode}
            className={cn(
              'p-2 rounded-xl transition-all',
              forceNightMode ? 'bg-red-900/50 text-red-400' : 'hover:bg-white/10 text-white/50 hover:text-white'
            )}
            title="Night mode (preserve night vision)"
          >
            <MoonStar size={20} />
          </button>
          <Link to={ROUTES.SETTINGS} className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all">
            <Settings size={20} />
          </Link>
        </div>
      </div>
    </header>
  )
}
