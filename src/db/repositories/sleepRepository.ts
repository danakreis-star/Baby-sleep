import { db } from '@/db/database'
import type { SleepEntry } from '@/types/sleep'
import { nanoid } from 'nanoid'
import { startOfDay, endOfDay, subDays } from 'date-fns'

export const sleepRepository = {
  async create(data: Omit<SleepEntry, 'id' | 'createdAt' | 'updatedAt'>): Promise<SleepEntry> {
    const now = new Date().toISOString()
    const entry: SleepEntry = { ...data, id: nanoid(), createdAt: now, updatedAt: now }
    await db.sleepEntries.add(entry)
    return entry
  },

  async update(id: string, data: Partial<SleepEntry>): Promise<void> {
    await db.sleepEntries.update(id, { ...data, updatedAt: new Date().toISOString() })
  },

  async delete(id: string): Promise<void> {
    await db.sleepEntries.delete(id)
  },

  async getById(id: string): Promise<SleepEntry | undefined> {
    return db.sleepEntries.get(id)
  },

  async getActive(babyId: string): Promise<SleepEntry | undefined> {
    return db.sleepEntries
      .where('babyId').equals(babyId)
      .filter((e) => e.status === 'active')
      .first()
  },

  async getForToday(babyId: string): Promise<SleepEntry[]> {
    const start = startOfDay(new Date()).toISOString()
    const end = endOfDay(new Date()).toISOString()
    return db.sleepEntries
      .where('[babyId+startTime]')
      .between([babyId, start], [babyId, end], true, true)
      .filter((e) => e.status !== 'active')
      .toArray()
  },

  async getForDateRange(babyId: string, from: Date, to: Date): Promise<SleepEntry[]> {
    return db.sleepEntries
      .where('[babyId+startTime]')
      .between([babyId, from.toISOString()], [babyId, to.toISOString()], true, true)
      .toArray()
  },

  async getLastCompleted(babyId: string): Promise<SleepEntry | undefined> {
    const entries = await db.sleepEntries
      .where('babyId').equals(babyId)
      .filter((e) => e.status === 'completed' || e.status === 'manual')
      .toArray()
    return entries.sort((a, b) => new Date(b.endTime!).getTime() - new Date(a.endTime!).getTime())[0]
  },

  async getForLast7Days(babyId: string): Promise<SleepEntry[]> {
    const from = subDays(startOfDay(new Date()), 6)
    const to = endOfDay(new Date())
    return this.getForDateRange(babyId, from, to)
  },

  async getAll(babyId: string): Promise<SleepEntry[]> {
    return db.sleepEntries
      .where('babyId').equals(babyId)
      .toArray()
  },
}
