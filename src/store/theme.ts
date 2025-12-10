import { create } from 'zustand'
import { darkColors, lightColors, ThemeColors } from '../theme/colors'

export type ThemeName = 'light' | 'dark'

type ThemeState = {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'dark',
  setTheme: (theme: ThemeName) => set({ theme }),
  toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
}))

export function useThemedColors(): ThemeColors {
  const theme = useThemeStore(state => state.theme)
  return theme === 'dark' ? darkColors : lightColors
}


