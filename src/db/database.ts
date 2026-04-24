import Dexie, { type Table } from 'dexie'
import type { BabyProfile } from '@/types/baby'
import type { SleepEntry } from '@/types/sleep'
import type { TrainingPlan, NightlySession } from '@/types/training'

class BabySleepDB extends Dexie {
  babies!: Table<BabyProfile, string>
  sleepEntries!: Table<SleepEntry, string>
  trainingPlans!: Table<TrainingPlan, string>
  nightlySessions!: Table<NightlySession, string>

  constructor() {
    super('BabySleepDB')
    this.version(1).stores({
      babies: 'id, name, createdAt',
      sleepEntries: 'id, babyId, startTime, endTime, type, status, [babyId+startTime]',
      trainingPlans: 'id, babyId, isActive, startDate',
      nightlySessions: 'id, planId, babyId, date',
    })
  }
}

export const db = new BabySleepDB()
