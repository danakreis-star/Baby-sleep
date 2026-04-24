import { db } from '@/db/database'
import type { TrainingPlan, NightlySession } from '@/types/training'
import { nanoid } from 'nanoid'

export const trainingRepository = {
  async createPlan(data: Omit<TrainingPlan, 'id' | 'createdAt' | 'updatedAt'>): Promise<TrainingPlan> {
    const now = new Date().toISOString()
    const plan: TrainingPlan = { ...data, id: nanoid(), createdAt: now, updatedAt: now }
    await db.trainingPlans.add(plan)
    return plan
  },

  async updatePlan(id: string, data: Partial<TrainingPlan>): Promise<void> {
    await db.trainingPlans.update(id, { ...data, updatedAt: new Date().toISOString() })
  },

  async getActivePlan(babyId: string): Promise<TrainingPlan | undefined> {
    return db.trainingPlans
      .where('babyId').equals(babyId)
      .filter((p) => p.isActive)
      .first()
  },

  async getAllPlans(babyId: string): Promise<TrainingPlan[]> {
    return db.trainingPlans.where('babyId').equals(babyId).toArray()
  },

  async createNightlySession(data: Omit<NightlySession, 'id' | 'createdAt'>): Promise<NightlySession> {
    const session: NightlySession = { ...data, id: nanoid(), createdAt: new Date().toISOString() }
    await db.nightlySessions.add(session)
    return session
  },

  async updateNightlySession(id: string, data: Partial<NightlySession>): Promise<void> {
    await db.nightlySessions.update(id, data)
  },

  async getSessionsForPlan(planId: string): Promise<NightlySession[]> {
    return db.nightlySessions.where('planId').equals(planId).sortBy('date')
  },

  async getSessionForDate(planId: string, date: string): Promise<NightlySession | undefined> {
    return db.nightlySessions
      .where('planId').equals(planId)
      .filter((s) => s.date === date)
      .first()
  },
}
