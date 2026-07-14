import { defineStore } from 'pinia'
import authService from '@/services/auth.service'
import { TOKEN_KEYS } from '@/core/http/constants'

/**
 * Authentication Store
 * Manages user authentication state, tokens, and profile
 */
export const useAuthStore = defineStore('auth', {
  state: () => {
    let initialUser = null
    try {
      const storedUser = localStorage.getItem(TOKEN_KEYS.USER)
      if (storedUser) {
        initialUser = JSON.parse(storedUser)
      }
    } catch (error) {
      console.warn('Failed to parse stored user data', error)
      initialUser = null
    }

    return {
      user: initialUser,
      accessToken: localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN),
      refreshToken: localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN),
      isAuthenticated: !!localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN),
      loading: false,
      error: null,
    }
  },

  getters: {
    /**
     * Check if user is authenticated
     */
    isLoggedIn: (state) => state.isAuthenticated && !!state.accessToken,

    /**
     * Get current user
     */
    currentUser: (state) => state.user,

    /**
     * Check if loading
     */
    isLoading: (state) => state.loading,

    /**
     * Get error message
     */
    errorMessage: (state) => state.error,
  },

  actions: {
    /**
     * Register new user
     * @param {Object} payload - Registration data
     */
    async register(payload) {
      this.loading = true
      this.error = null

      try {
        const response = await authService.register(payload)
        this.setTokens(response.accessToken, response.refreshToken)
        this.user = response.user
        if (response.user) {
          localStorage.setItem(TOKEN_KEYS.USER, JSON.stringify(response.user))
        }
        this.isAuthenticated = true
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Registration failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Login user
     * @param {string} email
     * @param {string} password
     */
    async login(email, password) {
      this.loading = true
      this.error = null

      try {
        const res = await authService.login(email, password)
        let response = res.data
        console.log("res", response)
        this.setTokens(response.accessToken, response.refreshToken)
        this.user = response.user
        if (response.user) {
          localStorage.setItem(TOKEN_KEYS.USER, JSON.stringify(response.user))
        }
        this.isAuthenticated = true
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Login failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Refresh access token
     */
    async refreshToken() {
      try {
        if (!this.refreshToken) {
          throw new Error('No refresh token available')
        }

        const response = await authService.refresh(this.refreshToken)
        this.setTokens(response.accessToken, response.refreshToken)
        return response
      } catch (error) {
        this.logout()
        throw error
      }
    },

    /**
     * Load user profile
     */
    async loadProfile() {
      if (!this.isAuthenticated) {
        return
      }

      this.loading = true
      this.error = null

      try {
        const response = await authService.getProfile()
        this.user = response.data
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load profile'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Logout user
     */
    async logout() {
      this.loading = true
      this.error = null

      try {
        await authService.logout()
      } catch (error) {
        // Logout anyway even if API call fails
        console.warn('Logout API failed:', error)
      } finally {
        this.clearAuth()
        this.loading = false
      }
    },

    /**
     * Set tokens and persist to localStorage
     * @param {string} accessToken
     * @param {string} refreshToken
     */
    setTokens(accessToken, refreshToken) {
      this.accessToken = accessToken
      this.refreshToken = refreshToken

      if (accessToken) {
        localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, accessToken)
      }

      if (refreshToken) {
        localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, refreshToken)
      }
    },

    /**
     * Clear authentication
     */
    clearAuth() {
      this.user = null
      this.accessToken = null
      this.refreshToken = null
      this.isAuthenticated = false
      this.error = null

      localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN)
      localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN)
      localStorage.removeItem(TOKEN_KEYS.USER)
    },

    /**
     * Set error message
     * @param {string} message
     */
    setError(message) {
      this.error = message
    },

    /**
     * Clear error
     */
    clearError() {
      this.error = null
    },
  },
})
