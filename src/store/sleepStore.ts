import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { sleepRepository } from '@/db/repositories/sleepRepository'
import type { SleepEntry, SleepType } from '@/types/sleep'

interface SleepState {
  activeSleepId: string | null
  activeSleep: SleepEntry | null
  lastCompletedSleep: SleepEntry | null
  startSleep: (babyId: string, type: SleepType) => Promise<void>
  stopSleep: (notes?: string, transcript?: string, quality?: 1 | 2 | 3) => Promise<SleepEntry | null>
  discardActive: () => Promise<void>
  logManual: (entry: Omit<SleepEntry, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  loadActive: () => Promise<void>
  setLastCompleted: (entry: SleepEntry | null) => void
}

export const useSleepStore = create<SleepState>()(
  persist(
    (set, get) => ({
      activeSleepId: null,
      activeSleep: null,
      lastCompletedSleep: null,

      startSleep: async (babyId, type) => {
        const now = new Date().toISOString()
        const entry = await sleepRepository.create({
          babyId,
          startTime: now,
          endTime: null,
          durationMinutes: null,
          type,
          status: 'active',
          notes: '',
          voiceNoteTranscript: '',
          quality: null,
        })
        if (navigator.vibrate) navigator.vibrate(200)
        set({ activeSleepId: entry.id, activeSleep: entry })
      },

      stopSleep: async (notes = '', transcript = '', quality) => {
        const { activeSleepId, activeSleep } = get()
        if (!activeSleepId || !activeSleep) return null

        const endTime = new Date().toISOString()
        const durationMinutes = Math.round(
          (new Date(endTime).getTime() - new Date(activeSleep.startTime).getTime()) / 60000
        )
        const updates: Partial<SleepEntry> = {
          endTime,
          durationMinutes,
          status: 'completed',
          notes,
          voiceNoteTranscript: transcript,
          quality: quality ?? null,
        }
        await sleepRepository.update(activeSleepId, updates)
        if (navigator.vibrate) navigator.vibrate([100, 50, 100])
        const completed = { ...activeSleep, ...updates }
        set({ activeSleepId: null, activeSleep: null, lastCompletedSleep: completed })
        return completed
      },

      discardActive: async () => {
        const { activeSleepId } = get()
        if (activeSleepId) await sleepRepository.delete(activeSleepId)
        set({ activeSleepId: null, activeSleep: null })
      },

      logManual: async (entry) => {
        const saved = await sleepRepository.create(entry)
        set({ lastCompletedSleep: saved })
      },

      loadActive: async () => {
        const { activeSleepId } = get()
        if (!activeSleepId) return
        const entry = await sleepRepository.getById(activeSleepId)
        if (entry && entry.status === 'active') {
          set({ activeSleep: entry })
        } else {
          set({ activeSleepId: null, activeSleep: null })
        }
      },

      setLastCompleted: (entry) => set({ lastCompletedSleep: entry }),
    }),
    {
      name: 'sleep-store',
      partialize: (s) => ({ activeSleepId: s.activeSleepId }),
    }
  )
)
