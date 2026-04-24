export type TrainingMethod = 'ferber' | 'extinction' | 'chair' | 'fading'

export interface TrainingPlan {
  id: string
  babyId: string
  method: TrainingMethod
  startDate: string
  isActive: boolean
  nightFeedingGoal: NightFeedingGoal
  createdAt: string
  updatedAt: string
}

export interface NightFeedingGoal {
  currentFeedings: number
  targetFeedings: number
  reductionPace: 'gradual' | 'moderate' | 'fast'
  nightCutoffTime: string // "HH:MM"
}

export interface ReductionStep {
  nightNumber: number
  maxFeedings: number
}

export interface NightlySession {
  id: string
  planId: string
  babyId: string
  date: string
  checkIns: CheckIn[]
  feedings: Feeding[]
  totalCryMinutes: number
  notes: string
  success: boolean
  createdAt: string
}

export interface CheckIn {
  scheduledMinutes: number
  actualMinutes: number | null
  completed: boolean
  timestamp: string | null
}

export interface Feeding {
  time: string
  durationMinutes: number
}

export interface FerberSchedule {
  night: number
  intervals: number[]
}

export interface ChairPosition {
  week: number
  label: string
  description: string
}
