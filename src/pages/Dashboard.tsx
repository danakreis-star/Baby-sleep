import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/database'
import { useBabyStore } from '@/store/babyStore'
import { useWakeWindow } from '@/hooks/useWakeWindow'
import { useBabyAge } from '@/hooks/useBabyAge'
import { NextSleepWindow } from '@/components/recommendations/NextSleepWindow'
import { SleepNeedsSummary } from '@/components/recommendations/SleepNeedsSummary'
import { ActiveSleepBanner } from '@/components/sleep/ActiveSleepBanner'
import { WeeklySleepChart } from '@/components/charts/WeeklySleepChart'
import { Card } from '@/components/ui/Card'
import { computeSleepDebt } from '@/engine/sleepDebtEngine'
import { subDays, startOfDay } from 'date-fns'
import { Badge } from '@/components/ui/Badge'
import type { SleepEntry } from '@/types/sleep'

export function Dashboard() {
  const { activeBabyId, babies } = useBabyStore()
  const baby = babies.find((b) => b.id === activeBabyId)
  const age = useBabyAge(baby?.dateOfBirth)
  const recommendation = useWakeWindow(activeBabyId, baby?.dateOfBirth)

  const from = subDays(startOfDay(new Date()), 6).toISOString()
  const to = new Date().toISOString()

  const entries: SleepEntry[] | undefined = useLiveQuery(
    () => {
      if (!activeBabyId) return Promise.resolve([] as SleepEntry[])
      return db.sleepEntries
        .where('[babyId+startTime]')
        .between([activeBabyId, from], [activeBabyId, to], true, true)
        .toArray()
    },
    [activeBabyId]
  )

  const debtResult = entries && age
    ? computeSleepDebt(entries, age.weeks)
    : null

  const debtVariant = debtResult
    ? ({ none: 'green', mild: 'yellow', moderate: 'orange', severe: 'red' } as const)[debtResult.debtLevel]
    : 'green' as const

  return (
    <div className="space-y-4 pt-2">
      <ActiveSleepBanner />

      {baby && age && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">{baby.name}</h2>
            <p className="text-sm text-white/50">{age.displayString} old</p>
          </div>
          {debtResult && debtResult.debtLevel !== 'none' && (
            <Badge label={`Sleep debt: ${debtResult.debtLevel}`} variant={debtVariant} />
          )}
        </div>
      )}

      {recommendation && (
        <NextSleepWindow recommendation={recommendation} />
      )}

      {recommendation && (
        <SleepNeedsSummary recommendation={recommendation} />
      )}

      {entries && entries.length > 0 && (
        <Card>
          <h3 className="text-sm font-semibold text-white/70 mb-3">Last 7 days</h3>
          <WeeklySleepChart entries={entries} />
          <div className="flex gap-4 mt-2 text-xs text-white/40">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" /> Night</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-indigo-300 inline-block" /> Nap</span>
          </div>
        </Card>
      )}

      {(!entries || entries.length === 0) && !recommendation && (
        <div className="text-center py-12 text-white/30">
          <div className="text-5xl mb-3">😴</div>
          <p>Log your baby's first sleep to get started</p>
        </div>
      )}
    </div>
  )
}
