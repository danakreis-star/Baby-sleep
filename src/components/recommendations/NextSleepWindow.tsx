import { BedDouble, AlertTriangle, Clock } from 'lucide-react'
import type { SleepRecommendation } from '@/types/sleep'
import { useCountdown } from '@/hooks/useCountdown'
import { formatTime, formatDuration, formatCountdown } from '@/utils/timeUtils'
import { Card } from '@/components/ui/Card'
import { cn } from '@/utils/cn'

interface Props {
  recommendation: SleepRecommendation
}

const RISK_CONFIG = {
  low: { bg: 'bg-green-500/20 border-green-500/30', text: 'text-green-300', label: 'Good window', icon: null },
  medium: { bg: 'bg-yellow-500/20 border-yellow-500/30', text: 'text-yellow-300', label: 'Getting tired', icon: null },
  high: { bg: 'bg-orange-500/20 border-orange-500/30', text: 'text-orange-300', label: 'Time to sleep!', icon: AlertTriangle },
  overtired: { bg: 'bg-red-500/20 border-red-500/30', text: 'text-red-300', label: 'Overtired!', icon: AlertTriangle },
}

export function NextSleepWindow({ recommendation: rec }: Props) {
  const minutesLeft = useCountdown(rec.idealSleepTime)
  const config = RISK_CONFIG[rec.overtiredRisk]

  return (
    <div className={cn('rounded-2xl border p-4 space-y-3', config.bg)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BedDouble size={20} className={config.text} />
          <span className={cn('text-sm font-semibold', config.text)}>{config.label}</span>
        </div>
        <span className={cn('text-xs px-2 py-0.5 rounded-full bg-black/20', config.text)}>
          {rec.nextNapType === 'night' ? '🌙 Night' : '☀️ Nap'}
        </span>
      </div>

      <div className="text-center py-2">
        {minutesLeft > 0 ? (
          <>
            <div className="text-5xl font-bold text-white">{formatCountdown(minutesLeft)}</div>
            <div className="text-white/50 text-sm mt-1">until ideal sleep time</div>
          </>
        ) : (
          <>
            <div className={cn('text-4xl font-bold', config.text)}>Put down now</div>
            <div className={cn('text-sm mt-1', config.text)}>
              {Math.abs(minutesLeft)} min past ideal window
            </div>
          </>
        )}
      </div>

      <div className="flex justify-between text-xs text-white/50">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          Ideal: {formatTime(rec.idealSleepTime)}
        </div>
        <div>Latest: {formatTime(rec.latestSleepTime)}</div>
      </div>

      <WakeWindowBar recommendation={rec} />
    </div>
  )
}

function WakeWindowBar({ recommendation: rec }: Props) {
  const elapsed = rec.lastSleepEnd
    ? Math.max(0, (Date.now() - new Date(rec.lastSleepEnd).getTime()) / 60000)
    : 0
  const pct = Math.min(100, (elapsed / rec.wakeWindowMinutes.max) * 100)
  const idealPct = (rec.wakeWindowMinutes.min / rec.wakeWindowMinutes.max) * 100 +
    ((rec.wakeWindowMinutes.max - rec.wakeWindowMinutes.min) / 2 / rec.wakeWindowMinutes.max) * 100

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-white/40">
        <span>Awake: {formatDuration(Math.round(elapsed))}</span>
        <span>Max: {formatDuration(rec.wakeWindowMinutes.max)}</span>
      </div>
      <div className="relative h-2 bg-black/30 rounded-full overflow-visible">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${pct}%`,
            background: pct < 70 ? '#22c55e' : pct < 90 ? '#f59e0b' : '#ef4444',
          }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 bg-white/60 rounded-full"
          style={{ left: `${idealPct}%` }}
          title="Ideal sleep time"
        />
      </div>
    </div>
  )
}
