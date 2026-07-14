import { defineStore } from 'pinia'
import whatsappService from '@/services/whatsapp.service'

/**
 * WhatsApp Store
 * Manages WhatsApp analytics and query data
 */
export const useWhatsAppStore = defineStore('whatsapp', {
  state: () => {
    return {
      analytics: null,
      queryHistory: [],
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
     * Get query history
     */
    getQueryHistory: (state) => state.queryHistory,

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
     * Fetch WhatsApp analytics
     * @param {Object} params - Query parameters
     */
    async fetchAnalytics(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await whatsappService.getAnalytics(params)
        const payload = response?.data ?? response
        this.analytics = payload?.data ?? payload
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch WhatsApp analytics'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Submit a WhatsApp query
     * @param {Object} data - Query data
     */
    async submitQuery(data) {
      this.loading = true
      this.error = null

      try {
        const response = await whatsappService.submitQuery(data)
        const payload = response?.data ?? response
        this.currentQuery = payload?.data ?? payload

        if (this.queryHistory && Array.isArray(this.queryHistory)) {
          this.queryHistory.unshift(this.currentQuery)
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to submit query'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch query history
     * @param {Object} params - Query parameters
     */
    async fetchQueryHistory(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await whatsappService.getQueryHistory(params)
        const payload = response?.data ?? response
        const data = payload?.data ?? payload

        if (Array.isArray(data?.items)) {
          this.queryHistory = data.items
        } else if (Array.isArray(data?.messages)) {
          this.queryHistory = data.messages
        } else if (Array.isArray(data?.history)) {
          this.queryHistory = data.history
        } else if (Array.isArray(data)) {
          this.queryHistory = data
        } else {
          this.queryHistory = []
        }

        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch query history'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Escalate a WhatsApp conversation to a health worker
     * @param {Object} data - Escalation payload
     */
    async escalateMessage(data = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await whatsappService.escalateMessage(data)
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to escalate conversation'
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
      this.queryHistory = []
      this.currentQuery = null
      this.loading = false
      this.error = null
      this.lastUpdated = null
    },
  },
})
