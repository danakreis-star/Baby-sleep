import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { babyRepository } from '@/db/repositories/babyRepository'
import type { BabyProfile } from '@/types/baby'

interface BabyState {
  babies: BabyProfile[]
  activeBabyId: string | null
  setActiveBaby: (id: string) => void
  loadBabies: () => Promise<void>
  addBaby: (data: Omit<BabyProfile, 'id' | 'createdAt' | 'updatedAt'>) => Promise<BabyProfile>
  updateBaby: (id: string, data: Partial<BabyProfile>) => Promise<void>
  deleteBaby: (id: string) => Promise<void>
}

export const useBabyStore = create<BabyState>()(
  persist(
    (set, get) => ({
      babies: [],
      activeBabyId: null,

      setActiveBaby: (id) => set({ activeBabyId: id }),

      loadBabies: async () => {
        const babies = await babyRepository.getAll()
        set((s) => ({
          babies,
          activeBabyId: s.activeBabyId ?? (babies[0]?.id ?? null),
        }))
      },

      addBaby: async (data) => {
        const profile = await babyRepository.create(data)
        set((s) => ({
          babies: [...s.babies, profile],
          activeBabyId: s.activeBabyId ?? profile.id,
        }))
        return profile
      },

      updateBaby: async (id, data) => {
        await babyRepository.update(id, data)
        set((s) => ({
          babies: s.babies.map((b) => (b.id === id ? { ...b, ...data } : b)),
        }))
      },

      deleteBaby: async (id) => {
        await babyRepository.delete(id)
        set((s) => {
          const remaining = s.babies.filter((b) => b.id !== id)
          return {
            babies: remaining,
            activeBabyId: s.activeBabyId === id ? (remaining[0]?.id ?? null) : s.activeBabyId,
          }
        })
      },
    }),
    {
      name: 'baby-store',
      partialize: (s) => ({ activeBabyId: s.activeBabyId }),
    }
  )
)
