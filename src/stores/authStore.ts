/**
 * Authentication Store
 * Manages user authentication state
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface User {
  username: string
  role: string
}

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const isAuthenticated = ref(false)
  const loading = ref(false)
  const errorMsg = ref<string | null>(null)

  // Computed
  const isLoggedIn = computed(() => isAuthenticated.value && user.value !== null)
  const error = computed({
    get: () => errorMsg.value,
    set: (val) => {
      errorMsg.value = val
    },
  })

  // Actions
  function login(username: string, password: string): boolean {
    loading.value = true
    errorMsg.value = null

    try {
      // Simple auth check - admin/admin
      if (username === 'admin' && password === 'admin') {
        user.value = {
          username: 'admin',
          role: 'administrator',
        }
        isAuthenticated.value = true
        // Store in localStorage
        localStorage.setItem('user', JSON.stringify(user.value))
        localStorage.setItem('isAuthenticated', 'true')
        return true
      } else {
        errorMsg.value = 'Invalid username or password'
        return false
      }
    } catch (err) {
      errorMsg.value = err instanceof Error ? err.message : 'Login failed'
      return false
    } finally {
      loading.value = false
    }
  }

  function logout() {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
  }

  function restoreSession() {
    try {
      const storedUser = localStorage.getItem('user')
      const isAuth = localStorage.getItem('isAuthenticated')

      if (storedUser && isAuth === 'true') {
        user.value = JSON.parse(storedUser)
        isAuthenticated.value = true
      }
    } catch (err) {
      console.error('Failed to restore session:', err)
      localStorage.removeItem('user')
      localStorage.removeItem('isAuthenticated')
    }
  }

  function clearError() {
    errorMsg.value = null
  }

  return {
    // State
    user,
    isAuthenticated,
    loading,
    error,

    // Computed
    isLoggedIn,

    // Actions
    login,
    logout,
    restoreSession,
    clearError,
  }
})
