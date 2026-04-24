export interface WakeWindowBracket {
  minAgeWeeks: number
  maxAgeWeeks: number
  minMinutes: number
  maxMinutes: number
  idealMinutes: number
  maxNaps: number
  expectedNaps: number
  minNightSleepHours: number
  maxNightSleepHours: number
  totalSleepHours: { min: number; max: number }
}

export interface NapScheduleSlot {
  index: number
  estimatedStart: string // ISO datetime
  estimatedEnd: string
  durationMinutes: number
}
