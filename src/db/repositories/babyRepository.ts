import { db } from '@/db/database'
import type { BabyProfile } from '@/types/baby'
import { nanoid } from 'nanoid'

export const babyRepository = {
  async getAll(): Promise<BabyProfile[]> {
    return db.babies.orderBy('createdAt').toArray()
  },

  async getById(id: string): Promise<BabyProfile | undefined> {
    return db.babies.get(id)
  },

  async create(data: Omit<BabyProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<BabyProfile> {
    const now = new Date().toISOString()
    const profile: BabyProfile = { ...data, id: nanoid(), createdAt: now, updatedAt: now }
    await db.babies.add(profile)
    return profile
  },

  async update(id: string, data: Partial<BabyProfile>): Promise<void> {
    await db.babies.update(id, { ...data, updatedAt: new Date().toISOString() })
  },

  async delete(id: string): Promise<void> {
    await db.transaction('rw', [db.babies, db.sleepEntries, db.trainingPlans, db.nightlySessions], async () => {
      await db.babies.delete(id)
      await db.sleepEntries.where('babyId').equals(id).delete()
      await db.trainingPlans.where('babyId').equals(id).delete()
      await db.nightlySessions.where('babyId').equals(id).delete()
    })
  },
}
