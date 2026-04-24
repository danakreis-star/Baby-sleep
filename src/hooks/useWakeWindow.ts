import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo } from 'react'
import { db } from '@/db/database'
import { computeRecommendation } from '@/engine/wakeWindowEngine'
import { computeAge } from '@/utils/ageUtils'
import type { SleepRecommendation, SleepEntry } from '@/types/sleep'
import { startOfDay, endOfDay } from 'date-fns'

export function useWakeWindow(babyId: string | null, dateOfBirth: string | undefined): SleepRecommendation | null {
  const todayStart = startOfDay(new Date()).toISOString()
  const todayEnd = endOfDay(new Date()).toISOString()

  const lastSleep: SleepEntry | null | undefined = useLiveQuery(
    async () => {
      if (!babyId) return null
      const entries = await db.sleepEntries
        .where('babyId').equals(babyId)
        .filter((e) => (e.status === 'completed' || e.status === 'manual') && !!e.endTime)
        .toArray()
      const sorted = entries.sort((a, b) => new Date(b.endTime!).getTime() - new Date(a.endTime!).getTime())
      return sorted[0] ?? null
    },
    [babyId]
  )

  const todayEntries: SleepEntry[] | undefined = useLiveQuery(
    () => {
      if (!babyId) return Promise.resolve([] as SleepEntry[])
      return db.sleepEntries
        .where('[babyId+startTime]')
        .between([babyId, todayStart], [babyId, todayEnd], true, true)
        .toArray()
    },
    [babyId, todayStart, todayEnd]
  )

  return useMemo(() => {
    if (!babyId || !dateOfBirth || lastSleep === undefined || todayEntries === undefined) return null
    const age = computeAge(dateOfBirth)
    return computeRecommendation({
      babyId,
      ageInWeeks: age.weeks,
      lastSleep: lastSleep ?? null,
      todayEntries: todayEntries ?? [],
      currentTime: new Date(),
    })
  }, [babyId, dateOfBirth, lastSleep, todayEntries])
}
