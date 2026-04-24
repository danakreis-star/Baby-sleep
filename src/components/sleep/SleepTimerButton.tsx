import { Moon, Square } from 'lucide-react'
import { useSleepStore } from '@/store/sleepStore'
import { useSleepTimer } from '@/hooks/useSleepTimer'
import { formatDuration } from '@/utils/timeUtils'
import { cn } from '@/utils/cn'

interface Props {
  babyId: string
  sleepType: 'nap' | 'night'
  onStop?: () => void
}

export function SleepTimerButton({ babyId, sleepType, onStop }: Props) {
  const { startSleep } = useSleepStore()
  const { activeSleep, elapsedMinutes } = useSleepTimer()
  const isActive = !!activeSleep

  const handlePress = async () => {
    if (isActive) {
      onStop?.()
    } else {
      await startSleep(babyId, sleepType)
    }
  }

  return (
    <button
      onClick={handlePress}
      className={cn(
        'w-full min-h-[88px] rounded-3xl flex items-center justify-center gap-4 transition-all active:scale-95 shadow-2xl',
        isActive
          ? 'bg-gradient-to-br from-red-600 to-rose-700 animate-pulse-slow'
          : 'bg-gradient-to-br from-indigo-600 to-violet-700 hover:from-indigo-500 hover:to-violet-600'
      )}
    >
      {isActive ? (
        <>
          <Square size={32} className="text-white" fill="white" />
          <div className="text-left">
            <div className="text-white/70 text-sm font-medium">Sleeping…</div>
            <div className="text-white text-3xl font-bold">{formatDuration(elapsedMinutes)}</div>
          </div>
        </>
      ) : (
        <>
          <Moon size={32} className="text-white" />
          <div className="text-white text-2xl font-bold">
            Start {sleepType === 'night' ? 'Night Sleep' : 'Nap'}
          </div>
        </>
      )}
    </button>
  )
}
