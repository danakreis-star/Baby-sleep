import { useState, useEffect } from 'react'
import { useTrainingStore } from '@/store/trainingStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Bell, CheckCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

export function FerberTimer() {
  const { activeSession, recordCheckIn } = useTrainingStore()
  const [cryingStarted, setCryingStarted] = useState<Date | null>(null)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  useEffect(() => {
    if (!cryingStarted) return
    const id = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - cryingStarted.getTime()) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [cryingStarted])

  if (!activeSession) return null

  const checkIns = activeSession.checkIns
  const nextIndex = checkIns.findIndex((c) => !c.completed)
  const nextCheckIn = nextIndex >= 0 ? checkIns[nextIndex] : null
  const elapsedMinutes = elapsedSeconds / 60
  const nextDue = nextCheckIn ? elapsedMinutes >= nextCheckIn.scheduledMinutes : false

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-4">
      <Card className="text-center space-y-3">
        <h3 className="text-sm font-semibold text-white/70">Crying Timer</h3>
        {!cryingStarted ? (
          <Button onClick={() => { setCryingStarted(new Date()); setElapsedSeconds(0) }} size="lg" className="w-full">
            Baby Started Crying
          </Button>
        ) : (
          <>
            <div className="text-5xl font-bold text-white font-mono">{formatTime(elapsedSeconds)}</div>
            {nextCheckIn && (
              <div className={cn(
                'text-sm font-medium transition-colors',
                nextDue ? 'text-red-400 animate-pulse' : 'text-white/60'
              )}>
                {nextDue ? '⚠️ Time to check in!' : `Check-in ${nextIndex + 1} in ${Math.max(0, Math.ceil(nextCheckIn.scheduledMinutes - elapsedMinutes))} min`}
              </div>
            )}
            {nextDue && nextCheckIn && (
              <Button onClick={() => recordCheckIn(nextIndex)} variant="danger" size="lg" className="w-full">
                <Bell size={18} className="mr-2" /> Check In Now
              </Button>
            )}
          </>
        )}
      </Card>

      <Card className="space-y-2">
        <h3 className="text-sm font-semibold text-white/70">Check-in Schedule</h3>
        {checkIns.slice(0, 6).map((c, i) => (
          <div key={i} className="flex items-center justify-between py-1">
            <span className="text-sm text-white/60">Check-in {i + 1}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-white">{c.scheduledMinutes} min</span>
              {c.completed
                ? <CheckCircle size={16} className="text-green-400" />
                : <div className="w-4 h-4 rounded-full border border-white/20" />}
            </div>
          </div>
        ))}
      </Card>
    </div>
  )
}
