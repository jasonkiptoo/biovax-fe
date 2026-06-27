import { defineStore } from 'pinia'
import smsService from '@/services/sms.service'

/**
 * SMS Store
 * Manages SMS analytics and message data
 */
export const useSMSStore = defineStore('sms', {
  state: () => {
    return {
      analytics: null,
      smsHistory: [],
      currentQuery: null,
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
     * Get SMS history
     */
    getSMSHistory: (state) => state.smsHistory,

    /**
     * Get current query result
     */
    getCurrentQuery: (state) => state.currentQuery,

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
     * Fetch SMS analytics
     * @param {Object} params - Query parameters
     */
    async fetchAnalytics(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await smsService.getAnalytics(params)
        this.analytics = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch SMS analytics'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Submit an SMS query
     * @param {Object} data - Query data
     */
    async submitQuery(data) {
      this.loading = true
      this.error = null

      try {
        const response = await smsService.submitQuery(data)
        this.currentQuery = response.data

        // Add to history
        if (this.smsHistory && Array.isArray(this.smsHistory)) {
          this.smsHistory.unshift(response.data)
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to submit SMS query'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Send SMS
     * @param {Object} data - SMS data
     */
    async sendSMS(data) {
      this.loading = true
      this.error = null

      try {
        const response = await smsService.sendSMS(data)
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to send SMS'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch SMS history
     * @param {Object} params - Query parameters
     */
    async fetchSMSHistory(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await smsService.getSMSHistory(params)
        const data = response.data

        // Handle pagination response
        if (Array.isArray(data?.items)) {
          this.smsHistory = data.items
        } else if (Array.isArray(data)) {
          this.smsHistory = data
        } else {
          this.smsHistory = []
        }

        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch SMS history'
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
      this.smsHistory = []
      this.currentQuery = null
      this.loading = false
      this.error = null
      this.lastUpdated = null
    },
  },
})
