import { Moon } from 'lucide-react'
import { useSleepTimer } from '@/hooks/useSleepTimer'
import { formatDuration, formatTime } from '@/utils/timeUtils'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'

export function ActiveSleepBanner() {
  const { activeSleep, elapsedMinutes } = useSleepTimer()
  const navigate = useNavigate()

  if (!activeSleep) return null

  return (
    <button
      onClick={() => navigate(ROUTES.LOG)}
      className="w-full bg-indigo-600/30 border border-indigo-500/40 rounded-2xl p-3 flex items-center gap-3 mb-4"
    >
      <div className="w-8 h-8 bg-indigo-500/30 rounded-full flex items-center justify-center flex-shrink-0">
        <Moon size={16} className="text-indigo-300 animate-pulse" />
      </div>
      <div className="flex-1 text-left">
        <div className="text-xs text-indigo-300/70">Sleeping since {formatTime(activeSleep.startTime)}</div>
        <div className="text-sm font-semibold text-indigo-200">
          {activeSleep.type === 'night' ? 'Night sleep' : 'Nap'} · {formatDuration(elapsedMinutes)}
        </div>
      </div>
      <span className="text-xs text-indigo-300/60">Tap to stop →</span>
    </button>
  )
}
