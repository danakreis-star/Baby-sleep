import { useEffect, useState } from 'react'
import { useSleepStore } from '@/store/sleepStore'

export function useSleepTimer() {
  const { activeSleep, loadActive } = useSleepStore()
  const [elapsedMinutes, setElapsedMinutes] = useState(0)

  // Rehydrate active sleep from DB on mount
  useEffect(() => {
    loadActive()
  }, [loadActive])

  // Update elapsed time every 30 seconds
  useEffect(() => {
    if (!activeSleep) { setElapsedMinutes(0); return }
    const update = () => {
      const elapsed = Math.floor((Date.now() - new Date(activeSleep.startTime).getTime()) / 60000)
      setElapsedMinutes(elapsed)
    }
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [activeSleep])

  return { activeSleep, elapsedMinutes }
}
