// src/stores/useThemeStore.ts
import { createBaseStore } from './baseStore'

type ThemeStore = {
  theme: 'light' | 'dark'
  toggle: () => void
}

export const useThemeStore = createBaseStore<ThemeStore>(
  (set, get) => ({
    theme: 'light',
    toggle: () => {
      set({ theme: get().theme === 'light' ? 'dark' : 'light' })
    },
  }),
  'theme-store'
)
