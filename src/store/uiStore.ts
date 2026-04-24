import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'dark' | 'light' | 'auto'

interface UIState {
  theme: Theme
  forceNightMode: boolean
  activeModal: string | null
  voiceLang: string
  setTheme: (theme: Theme) => void
  toggleNightMode: () => void
  openModal: (id: string) => void
  closeModal: () => void
  setVoiceLang: (lang: string) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'dark',
      forceNightMode: false,
      activeModal: null,
      voiceLang: 'en-US',

      setTheme: (theme) => {
        applyTheme(theme)
        set({ theme })
      },

      toggleNightMode: () =>
        set((s) => ({ forceNightMode: !s.forceNightMode })),

      openModal: (id) => set({ activeModal: id }),
      closeModal: () => set({ activeModal: null }),
      setVoiceLang: (lang) => set({ voiceLang: lang }),
    }),
    {
      name: 'ui-store',
      partialize: (s) => ({ theme: s.theme, forceNightMode: s.forceNightMode, voiceLang: s.voiceLang }),
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme)
      },
    }
  )
)

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else if (theme === 'light') {
    root.classList.remove('dark')
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    prefersDark ? root.classList.add('dark') : root.classList.remove('dark')
  }
}
