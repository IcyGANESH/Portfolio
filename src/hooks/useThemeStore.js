import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  isDarkMode: true,
  isLumosActive: false,
  
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  toggleLumos: () => set((state) => ({ isLumosActive: !state.isLumosActive })),
  setLumos: (active) => set({ isLumosActive: active }),
  setDarkMode: (dark) => set({ isDarkMode: dark }),
}))
