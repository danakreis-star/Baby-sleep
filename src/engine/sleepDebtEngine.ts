import { format, subDays, startOfDay } from 'date-fns'
import { getWakeWindowBracket } from '@/constants/wakeWindows'
import type { SleepEntry } from '@/types/sleep'

export type DebtLevel = 'none' | 'mild' | 'moderate' | 'severe'

export interface SleepDebtResult {
  weeklyDebtMinutes: number
  debtLevel: DebtLevel
  dailyDebts: { date: string; actualMinutes: number; targetMinutes: number; debtMinutes: number }[]
}

export function computeSleepDebt(entries: SleepEntry[], ageInWeeks: number): SleepDebtResult {
  const bracket = getWakeWindowBracket(ageInWeeks)
  const targetMinutes = bracket.totalSleepHours.min * 60
  const dailyDebts = []

  for (let i = 6; i >= 0; i--) {
    const day = subDays(new Date(), i)
    const dateStr = format(startOfDay(day), 'yyyy-MM-dd')
    const dayStart = startOfDay(day).toISOString()
    const dayEnd = new Date(startOfDay(day).getTime() + 86400000).toISOString()

    const dayEntries = entries.filter(
      (e) => e.startTime >= dayStart && e.startTime < dayEnd && e.status !== 'active' && e.durationMinutes != null
    )
    const actualMinutes = dayEntries.reduce((sum, e) => sum + (e.durationMinutes ?? 0), 0)
    const debtMinutes = Math.max(0, targetMinutes - actualMinutes)
    dailyDebts.push({ date: dateStr, actualMinutes, targetMinutes, debtMinutes })
  }

  const weeklyDebtMinutes = dailyDebts.reduce((sum, d) => sum + d.debtMinutes, 0)
  const debtRatio = weeklyDebtMinutes / (targetMinutes * 7)

  let debtLevel: DebtLevel
  if (debtRatio < 0.05) debtLevel = 'none'
  else if (debtRatio < 0.15) debtLevel = 'mild'
  else if (debtRatio < 0.30) debtLevel = 'moderate'
  else debtLevel = 'severe'

  return { weeklyDebtMinutes, debtLevel, dailyDebts }
}
