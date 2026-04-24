import { create } from 'zustand'
import { trainingRepository } from '@/db/repositories/trainingRepository'
import { generateFerberCheckIns } from '@/engine/trainingEngine'
import type { TrainingPlan, NightlySession, Feeding } from '@/types/training'
import { todayDateString } from '@/utils/timeUtils'

interface TrainingState {
  activePlan: TrainingPlan | null
  activeSession: NightlySession | null
  loadActivePlan: (babyId: string) => Promise<void>
  startPlan: (data: Omit<TrainingPlan, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  deactivatePlan: () => Promise<void>
  startNight: (babyId: string) => Promise<void>
  recordCheckIn: (index: number) => Promise<void>
  recordFeeding: (feeding: Feeding) => Promise<void>
  endNight: (notes: string, success: boolean) => Promise<void>
}

export const useTrainingStore = create<TrainingState>()((set, get) => ({
  activePlan: null,
  activeSession: null,

  loadActivePlan: async (babyId) => {
    const plan = await trainingRepository.getActivePlan(babyId)
    if (!plan) { set({ activePlan: null, activeSession: null }); return }
    const today = todayDateString()
    const session = await trainingRepository.getSessionForDate(plan.id, today)
    set({ activePlan: plan, activeSession: session ?? null })
  },

  startPlan: async (data) => {
    // Deactivate any existing plan
    const existing = await trainingRepository.getActivePlan(data.babyId)
    if (existing) await trainingRepository.updatePlan(existing.id, { isActive: false })
    const plan = await trainingRepository.createPlan(data)
    set({ activePlan: plan, activeSession: null })
  },

  deactivatePlan: async () => {
    const { activePlan } = get()
    if (!activePlan) return
    await trainingRepository.updatePlan(activePlan.id, { isActive: false })
    set({ activePlan: null, activeSession: null })
  },

  startNight: async (babyId) => {
    const { activePlan } = get()
    if (!activePlan) return
    const today = todayDateString()
    const existing = await trainingRepository.getSessionForDate(activePlan.id, today)
    if (existing) { set({ activeSession: existing }); return }

    const sessions = await trainingRepository.getSessionsForPlan(activePlan.id)
    const nightNumber = sessions.length + 1
    const checkIns = activePlan.method === 'ferber' ? generateFerberCheckIns(nightNumber) : []
    const session = await trainingRepository.createNightlySession({
      planId: activePlan.id,
      babyId,
      date: today,
      checkIns,
      feedings: [],
      totalCryMinutes: 0,
      notes: '',
      success: false,
    })
    set({ activeSession: session })
  },

  recordCheckIn: async (index) => {
    const { activeSession } = get()
    if (!activeSession) return
    const checkIns = [...activeSession.checkIns]
    checkIns[index] = { ...checkIns[index], completed: true, actualMinutes: checkIns[index].scheduledMinutes, timestamp: new Date().toISOString() }
    const updated = { ...activeSession, checkIns }
    await trainingRepository.updateNightlySession(activeSession.id, { checkIns })
    set({ activeSession: updated })
  },

  recordFeeding: async (feeding) => {
    const { activeSession } = get()
    if (!activeSession) return
    const feedings = [...activeSession.feedings, feeding]
    const updated = { ...activeSession, feedings }
    await trainingRepository.updateNightlySession(activeSession.id, { feedings })
    set({ activeSession: updated })
  },

  endNight: async (notes, success) => {
    const { activeSession } = get()
    if (!activeSession) return
    const updated = { ...activeSession, notes, success }
    await trainingRepository.updateNightlySession(activeSession.id, { notes, success })
    set({ activeSession: updated })
  },
}))
