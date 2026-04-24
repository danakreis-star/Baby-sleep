import { addMinutes, differenceInMinutes } from 'date-fns'
import { getWakeWindowBracket } from '@/constants/wakeWindows'
import type { SleepRecommendation, SleepEntry, SleepType } from '@/types/sleep'

interface WakeWindowInput {
  babyId: string
  ageInWeeks: number
  lastSleep: SleepEntry | null
  todayEntries: SleepEntry[]
  currentTime: Date
}

export function computeRecommendation(input: WakeWindowInput): SleepRecommendation {
  const { babyId, ageInWeeks, lastSleep, todayEntries, currentTime } = input
  const bracket = getWakeWindowBracket(ageInWeeks)

  const completedToday = todayEntries.filter((e) => e.status !== 'active' && e.durationMinutes != null)
  const napCountToday = completedToday.filter((e) => e.type === 'nap').length
  const totalSleepTodayMinutes = completedToday.reduce((sum, e) => sum + (e.durationMinutes ?? 0), 0)
  const totalSleepNeededMinutes = bracket.totalSleepHours.min * 60
  const remainingSleepNeedMinutes = Math.max(0, totalSleepNeededMinutes - totalSleepTodayMinutes)

  // Determine last sleep end time
  const lastSleepEnd = lastSleep?.endTime ? new Date(lastSleep.endTime) : null

  // Calculate adjusted wake window
  let adjustedWindowMinutes = bracket.idealMinutes
  if (lastSleep?.durationMinutes != null) {
    const expectedDuration = lastSleep.type === 'night'
      ? bracket.minNightSleepHours * 60
      : 45 // typical nap target
    if (lastSleep.durationMinutes < expectedDuration * 0.6) {
      adjustedWindowMinutes = bracket.minMinutes
    } else if (lastSleep.durationMinutes > expectedDuration * 1.3) {
      adjustedWindowMinutes = bracket.maxMinutes
    }
  }

  // If baby has nearly met sleep needs, extend window slightly
  if (remainingSleepNeedMinutes < 60) {
    adjustedWindowMinutes = Math.min(bracket.maxMinutes, Math.round(adjustedWindowMinutes * 1.1))
  }

  const referenceTime = lastSleepEnd ?? currentTime
  const idealSleepTime = addMinutes(referenceTime, lastSleepEnd ? adjustedWindowMinutes : 0)
  const latestSleepTime = addMinutes(referenceTime, lastSleepEnd ? bracket.maxMinutes : bracket.maxMinutes)

  const minutesUntilIdeal = differenceInMinutes(idealSleepTime, currentTime)
  const minutesUntilLatest = differenceInMinutes(latestSleepTime, currentTime)

  let overtiredRisk: SleepRecommendation['overtiredRisk']
  if (minutesUntilIdeal > 30) overtiredRisk = 'low'
  else if (minutesUntilIdeal > 15) overtiredRisk = 'medium'
  else if (minutesUntilIdeal > 0) overtiredRisk = 'high'
  else overtiredRisk = 'overtired'

  const nextNapType: SleepType = new Date().getHours() >= 19 || new Date().getHours() < 6 ? 'night' : 'nap'

  return {
    babyId,
    generatedAt: currentTime.toISOString(),
    lastSleepEnd: lastSleepEnd?.toISOString() ?? null,
    ageInWeeks,
    wakeWindowMinutes: { min: bracket.minMinutes, max: bracket.maxMinutes },
    idealSleepTime: idealSleepTime.toISOString(),
    latestSleepTime: latestSleepTime.toISOString(),
    minutesUntilIdeal,
    minutesUntilLatest,
    overtiredRisk,
    nextNapType,
    totalSleepTodayMinutes,
    remainingSleepNeedMinutes,
    napCountToday,
    expectedNapCount: bracket.expectedNaps,
  }
}
