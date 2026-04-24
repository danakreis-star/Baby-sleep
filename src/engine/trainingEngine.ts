import { FERBER_SCHEDULES } from '@/constants/trainingMethods'
import type { FerberSchedule, CheckIn, ReductionStep } from '@/types/training'

export function getFerberSchedule(nightNumber: number): FerberSchedule {
  const index = Math.min(nightNumber - 1, FERBER_SCHEDULES.length - 1)
  return FERBER_SCHEDULES[index]
}

export function generateFerberCheckIns(nightNumber: number, maxCheckIns = 10): CheckIn[] {
  const schedule = getFerberSchedule(nightNumber)
  const intervals = schedule.intervals
  const checkIns: CheckIn[] = []

  for (let i = 0; i < maxCheckIns; i++) {
    const minutes = i < intervals.length ? intervals[i] : intervals[intervals.length - 1]
    checkIns.push({
      scheduledMinutes: minutes,
      actualMinutes: null,
      completed: false,
      timestamp: null,
    })
  }
  return checkIns
}

export function generateNightFeedingSchedule(
  currentFeedings: number,
  targetFeedings: number,
  pace: 'gradual' | 'moderate' | 'fast'
): ReductionStep[] {
  const paceNights = { gradual: 3, moderate: 2, fast: 1 }[pace]
  const totalNights = (currentFeedings - targetFeedings) * paceNights
  const steps: ReductionStep[] = []

  for (let night = 1; night <= totalNights; night++) {
    const maxFeedings = currentFeedings - Math.floor((night - 1) / paceNights)
    steps.push({ nightNumber: night, maxFeedings })
  }
  return steps
}

export function getNightlyFeedingGoal(
  startDate: string,
  currentFeedings: number,
  targetFeedings: number,
  pace: 'gradual' | 'moderate' | 'fast'
): number {
  const schedule = generateNightFeedingSchedule(currentFeedings, targetFeedings, pace)
  const start = new Date(startDate)
  const today = new Date()
  const nightNumber = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  const step = schedule.find((s) => s.nightNumber === nightNumber)
  return step?.maxFeedings ?? targetFeedings
}
