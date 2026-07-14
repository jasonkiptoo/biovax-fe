import { defineStore } from 'pinia'

const THEME_KEY = 'biovax_theme'

export const useThemeStore = defineStore('theme', {
  state: () => {
    let savedTheme = 'light'
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(THEME_KEY)
      if (stored === 'dark' || stored === 'light') {
        savedTheme = stored
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        savedTheme = 'dark'
      }
    }

    return {
      mode: savedTheme,
    }
  },

  getters: {
    isDark: (state) => state.mode === 'dark',
    isLight: (state) => state.mode === 'light',
    themeLabel: (state) => (state.mode === 'dark' ? 'Light mode' : 'Dark mode'),
  },

  actions: {
    initTheme() {
      if (typeof window === 'undefined') {
        return
      }

      const storedTheme = localStorage.getItem(THEME_KEY)
      if (storedTheme === 'dark' || storedTheme === 'light') {
        this.setTheme(storedTheme)
        return
      }

      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      this.setTheme(systemTheme)
    },

    setTheme(theme) {
      this.mode = theme === 'dark' ? 'dark' : 'light'
      if (typeof window !== 'undefined') {
        localStorage.setItem(THEME_KEY, this.mode)
        document.documentElement.classList.toggle('dark', this.mode === 'dark')
      }
    },

    toggleTheme() {
      this.setTheme(this.isDark ? 'light' : 'dark')
    },
  },
})
