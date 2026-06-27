import { defineStore } from 'pinia'
import ussdService from '@/services/ussd.service'

/**
 * USSD Store
 * Manages USSD analytics and session data
 */
export const useUSSDStore = defineStore('ussd', {
  state: () => {
    return {
      analytics: null,
      sessions: [],
      flowMenu: null,
      loading: false,
      error: null,
      lastUpdated: null,
    }
  },

  getters: {
    /**
     * Get analytics data
     */
    getAnalytics: (state) => state.analytics,

    /**
     * Get sessions data
     */
    getSessions: (state) => state.sessions,

    /**
     * Get flow menu structure
     */
    getFlowMenu: (state) => state.flowMenu,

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
     * Fetch USSD analytics
     * @param {Object} params - Query parameters
     */
    async fetchAnalytics(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await ussdService.getAnalytics(params)
        this.analytics = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch USSD analytics'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch USSD sessions
     * @param {Object} params - Query parameters
     */
    async fetchSessions(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await ussdService.getSessions(params)
        const data = response.data

        // Handle pagination response
        if (Array.isArray(data?.items)) {
          this.sessions = data.items
        } else if (Array.isArray(data)) {
          this.sessions = data
        } else {
          this.sessions = []
        }

        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch sessions'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch USSD flow menu
     */
    async fetchFlowMenu() {
      this.loading = true
      this.error = null

      try {
        const response = await ussdService.getFlowMenu()
        this.flowMenu = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch flow menu'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear error message
     */
    clearError() {
      this.error = null
    },

    /**
     * Reset store
     */
    reset() {
      this.analytics = null
      this.sessions = []
      this.flowMenu = null
      this.loading = false
      this.error = null
      this.lastUpdated = null
    },
  },
})
