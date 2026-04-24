export type SleepType = 'nap' | 'night'
export type SleepStatus = 'active' | 'completed' | 'manual'

export interface SleepEntry {
  id: string
  babyId: string
  startTime: string // ISO datetime
  endTime: string | null
  durationMinutes: number | null
  type: SleepType
  status: SleepStatus
  notes: string
  voiceNoteTranscript: string
  quality: 1 | 2 | 3 | null
  createdAt: string
  updatedAt: string
}

export interface SleepRecommendation {
  babyId: string
  generatedAt: string
  lastSleepEnd: string | null
  ageInWeeks: number
  wakeWindowMinutes: { min: number; max: number }
  idealSleepTime: string
  latestSleepTime: string
  minutesUntilIdeal: number
  minutesUntilLatest: number
  overtiredRisk: 'low' | 'medium' | 'high' | 'overtired'
  nextNapType: SleepType
  totalSleepTodayMinutes: number
  remainingSleepNeedMinutes: number
  napCountToday: number
  expectedNapCount: number
}

export interface DailySleepSummary {
  date: string
  totalMinutes: number
  napMinutes: number
  nightMinutes: number
  napCount: number
  longestStretchMinutes: number
}
