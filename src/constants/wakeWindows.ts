import type { WakeWindowBracket } from '@/types/recommendations'

export const WAKE_WINDOW_BRACKETS: WakeWindowBracket[] = [
  {
    minAgeWeeks: 0, maxAgeWeeks: 6,
    minMinutes: 45, maxMinutes: 60, idealMinutes: 50,
    maxNaps: 8, expectedNaps: 6,
    minNightSleepHours: 8, maxNightSleepHours: 10,
    totalSleepHours: { min: 14, max: 17 },
  },
  {
    minAgeWeeks: 6, maxAgeWeeks: 12,
    minMinutes: 60, maxMinutes: 90, idealMinutes: 75,
    maxNaps: 6, expectedNaps: 4,
    minNightSleepHours: 8, maxNightSleepHours: 10,
    totalSleepHours: { min: 14, max: 17 },
  },
  {
    minAgeWeeks: 12, maxAgeWeeks: 16,
    minMinutes: 75, maxMinutes: 120, idealMinutes: 90,
    maxNaps: 4, expectedNaps: 4,
    minNightSleepHours: 9, maxNightSleepHours: 11,
    totalSleepHours: { min: 12, max: 16 },
  },
  {
    minAgeWeeks: 16, maxAgeWeeks: 24,
    minMinutes: 90, maxMinutes: 150, idealMinutes: 120,
    maxNaps: 3, expectedNaps: 3,
    minNightSleepHours: 10, maxNightSleepHours: 12,
    totalSleepHours: { min: 12, max: 15 },
  },
  {
    minAgeWeeks: 24, maxAgeWeeks: 32,
    minMinutes: 120, maxMinutes: 180, idealMinutes: 150,
    maxNaps: 2, expectedNaps: 2,
    minNightSleepHours: 10, maxNightSleepHours: 12,
    totalSleepHours: { min: 12, max: 15 },
  },
  {
    minAgeWeeks: 32, maxAgeWeeks: 40,
    minMinutes: 150, maxMinutes: 210, idealMinutes: 180,
    maxNaps: 2, expectedNaps: 2,
    minNightSleepHours: 10, maxNightSleepHours: 12,
    totalSleepHours: { min: 12, max: 14 },
  },
  {
    minAgeWeeks: 40, maxAgeWeeks: 48,
    minMinutes: 180, maxMinutes: 240, idealMinutes: 210,
    maxNaps: 2, expectedNaps: 2,
    minNightSleepHours: 10, maxNightSleepHours: 12,
    totalSleepHours: { min: 12, max: 14 },
  },
  {
    minAgeWeeks: 48, maxAgeWeeks: 72,
    minMinutes: 180, maxMinutes: 300, idealMinutes: 240,
    maxNaps: 1, expectedNaps: 1,
    minNightSleepHours: 10, maxNightSleepHours: 12,
    totalSleepHours: { min: 11, max: 14 },
  },
  {
    minAgeWeeks: 72, maxAgeWeeks: 104,
    minMinutes: 300, maxMinutes: 360, idealMinutes: 330,
    maxNaps: 1, expectedNaps: 1,
    minNightSleepHours: 10, maxNightSleepHours: 12,
    totalSleepHours: { min: 11, max: 14 },
  },
  {
    minAgeWeeks: 104, maxAgeWeeks: 999,
    minMinutes: 360, maxMinutes: 480, idealMinutes: 420,
    maxNaps: 0, expectedNaps: 0,
    minNightSleepHours: 10, maxNightSleepHours: 13,
    totalSleepHours: { min: 10, max: 13 },
  },
]

export function getWakeWindowBracket(ageWeeks: number): WakeWindowBracket {
  const bracket = WAKE_WINDOW_BRACKETS.find(
    (b) => ageWeeks >= b.minAgeWeeks && ageWeeks < b.maxAgeWeeks
  )
  return bracket ?? WAKE_WINDOW_BRACKETS[WAKE_WINDOW_BRACKETS.length - 1]
}
