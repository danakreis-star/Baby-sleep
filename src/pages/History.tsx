import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/database'
import { useBabyStore } from '@/store/babyStore'
import { SleepEntryCard } from '@/components/sleep/SleepEntryCard'
import { WeeklySleepChart } from '@/components/charts/WeeklySleepChart'
import { Card } from '@/components/ui/Card'
import { formatDuration } from '@/utils/timeUtils'
import { format, subDays, startOfDay } from 'date-fns'
import type { SleepEntry } from '@/types/sleep'

export function History() {
  const { activeBabyId } = useBabyStore()

  const entries: SleepEntry[] | undefined = useLiveQuery(
    async () => {
      if (!activeBabyId) return [] as SleepEntry[]
      const all = await db.sleepEntries.where('babyId').equals(activeBabyId).toArray()
      return all.sort((a, b) => b.startTime.localeCompare(a.startTime))
    },
    [activeBabyId]
  )

  const recentEntries: SleepEntry[] | undefined = useLiveQuery(
    () => {
      if (!activeBabyId) return Promise.resolve([] as SleepEntry[])
      const from = subDays(startOfDay(new Date()), 6).toISOString()
      const to = new Date().toISOString()
      return db.sleepEntries
        .where('[babyId+startTime]')
        .between([activeBabyId, from], [activeBabyId, to], true, true)
        .toArray()
    },
    [activeBabyId]
  )

  if (!activeBabyId) return <div className="text-center py-20 text-white/30"><p>No baby profile</p></div>

  // Group by date
  const grouped: Record<string, SleepEntry[]> = {}
  entries?.forEach((e) => {
    const day = e.startTime.slice(0, 10)
    if (!grouped[day]) grouped[day] = []
    grouped[day].push(e)
  })

  return (
    <div className="space-y-4 pt-2">
      <h2 className="text-lg font-bold text-white">Sleep History</h2>

      {recentEntries && recentEntries.length > 0 && (
        <Card>
          <h3 className="text-sm font-semibold text-white/70 mb-3">Last 7 days</h3>
          <WeeklySleepChart entries={recentEntries} />
        </Card>
      )}

      {Object.keys(grouped).sort((a, b) => b.localeCompare(a)).map((date) => {
        const dayEntries = grouped[date]!
        const total = dayEntries.filter((e) => e.durationMinutes).reduce((s, e) => s + (e.durationMinutes ?? 0), 0)
        return (
          <div key={date} className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white/60">{format(new Date(date), 'EEEE, MMM d')}</h3>
              <span className="text-xs text-white/40">Total: {formatDuration(total)}</span>
            </div>
            {dayEntries.map((entry) => (
              <SleepEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        )
      })}

      {entries?.length === 0 && (
        <div className="text-center py-12 text-white/30">
          <div className="text-4xl mb-3">📋</div>
          <p>No sleep entries yet</p>
        </div>
      )}
    </div>
  )
}
