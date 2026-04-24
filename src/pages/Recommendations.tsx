import { useBabyStore } from '@/store/babyStore'
import { useBabyAge } from '@/hooks/useBabyAge'
import { useWakeWindow } from '@/hooks/useWakeWindow'
import { NextSleepWindow } from '@/components/recommendations/NextSleepWindow'
import { SleepNeedsSummary } from '@/components/recommendations/SleepNeedsSummary'
import { Card } from '@/components/ui/Card'
import { getWakeWindowBracket } from '@/constants/wakeWindows'
import { formatDuration } from '@/utils/timeUtils'

export function Recommendations() {
  const { activeBabyId, babies } = useBabyStore()
  const baby = babies.find((b) => b.id === activeBabyId)
  const age = useBabyAge(baby?.dateOfBirth)
  const recommendation = useWakeWindow(activeBabyId, baby?.dateOfBirth)

  if (!baby || !age) return (
    <div className="text-center py-20 text-white/30">
      <p>Add a baby profile to get recommendations</p>
    </div>
  )

  const bracket = getWakeWindowBracket(age.weeks)

  return (
    <div className="space-y-4 pt-2">
      <div>
        <h2 className="text-lg font-bold text-white">{baby.name}'s Sleep Guide</h2>
        <p className="text-sm text-white/50">{age.displayString} · {age.weeks} weeks</p>
      </div>

      {recommendation && <NextSleepWindow recommendation={recommendation} />}
      {recommendation && <SleepNeedsSummary recommendation={recommendation} />}

      <Card className="space-y-3">
        <h3 className="text-sm font-semibold text-white/80">Age-based expectations</h3>
        <div className="space-y-2">
          {[
            { label: 'Wake window', value: `${formatDuration(bracket.minMinutes)} – ${formatDuration(bracket.maxMinutes)}` },
            { label: 'Ideal wake window', value: formatDuration(bracket.idealMinutes) },
            { label: 'Naps per day', value: `${bracket.expectedNaps}–${bracket.maxNaps}` },
            { label: 'Night sleep', value: `${bracket.minNightSleepHours}–${bracket.maxNightSleepHours}h` },
            { label: 'Total sleep needed', value: `${bracket.totalSleepHours.min}–${bracket.totalSleepHours.max}h` },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-1 border-b border-white/5 last:border-0">
              <span className="text-sm text-white/60">{label}</span>
              <span className="text-sm font-semibold text-white">{value}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-2">
        <h3 className="text-sm font-semibold text-white/80">Research notes</h3>
        <ul className="text-sm text-white/50 space-y-2 list-disc list-inside">
          <li>Wake windows are individual — watch for sleepy cues alongside the timer</li>
          <li>Short naps (&lt;30 min) often indicate the wake window was too long</li>
          <li>Overtiredness causes cortisol spikes that make it harder to fall asleep</li>
          <li>A consistent bedtime routine signals the brain to release melatonin</li>
          <li>The sleep environment should be dark, cool (18–20°C), and have white noise</li>
        </ul>
      </Card>
    </div>
  )
}
