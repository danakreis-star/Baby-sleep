import type { SleepRecommendation } from '@/types/sleep'
import { formatDuration } from '@/utils/timeUtils'
import { Card } from '@/components/ui/Card'
import { getWakeWindowBracket } from '@/constants/wakeWindows'

interface Props {
  recommendation: SleepRecommendation
}

export function SleepNeedsSummary({ recommendation: rec }: Props) {
  const bracket = getWakeWindowBracket(rec.ageInWeeks)
  const targetMinutes = bracket.totalSleepHours.min * 60
  const pct = Math.min(100, (rec.totalSleepTodayMinutes / targetMinutes) * 100)

  return (
    <Card className="space-y-3">
      <h3 className="text-sm font-semibold text-white/80">Today's Sleep Needs</h3>
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-white/50">
          <span>Slept: {formatDuration(rec.totalSleepTodayMinutes)}</span>
          <span>Goal: {bracket.totalSleepHours.min}–{bracket.totalSleepHours.max}h</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-white/5 rounded-xl p-2">
          <div className="text-lg font-bold text-white">{rec.napCountToday}</div>
          <div className="text-xs text-white/40">Naps today</div>
        </div>
        <div className="bg-white/5 rounded-xl p-2">
          <div className="text-lg font-bold text-white">{rec.expectedNapCount}</div>
          <div className="text-xs text-white/40">Expected</div>
        </div>
        <div className="bg-white/5 rounded-xl p-2">
          <div className="text-lg font-bold text-white">{formatDuration(rec.remainingSleepNeedMinutes)}</div>
          <div className="text-xs text-white/40">Remaining</div>
        </div>
      </div>
    </Card>
  )
}
