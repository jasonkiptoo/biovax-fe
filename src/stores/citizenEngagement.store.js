import { defineStore } from 'pinia'
import citizenEngagementService from '@/services/citizenEngagement.service'

/**
 * Citizen Engagement Store
 * Manages citizen engagement overview and analytics
 */
export const useCitizenEngagementStore = defineStore('citizenEngagement', {
  state: () => {
    return {
      overview: null,
      trends: null,
      topQuestions: [],
      regionalData: null,
      loading: false,
      error: null,
      lastUpdated: null,
    }
  },

  getters: {
    /**
     * Get overview data
     */
    getOverview: (state) => state.overview,

    /**
     * Get trends data
     */
    getTrends: (state) => state.trends,

    /**
     * Get top questions
     */
    getTopQuestions: (state) => state.topQuestions,

    /**
     * Get regional data
     */
    getRegionalData: (state) => state.regionalData,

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
     * Fetch citizen engagement overview
     * @param {Object} params - Query parameters
     */
    async fetchOverview(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await citizenEngagementService.getOverview(params)
        this.overview = response.data.items
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch overview'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch engagement trends
     * @param {Object} params - Query parameters
     */
    async fetchTrends(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await citizenEngagementService.getTrends(params)
        this.trends = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch trends'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch top questions
     * @param {Object} params - Query parameters
     */
    async fetchTopQuestions(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await citizenEngagementService.getTopQuestions(params)
        const data = response.data

        // Handle pagination response
        if (Array.isArray(data?.items)) {
          this.topQuestions = data.items
        } else if (Array.isArray(data)) {
          this.topQuestions = data
        } else {
          this.topQuestions = []
        }

        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch top questions'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch regional data
     * @param {Object} params - Query parameters
     */
    async fetchRegionalData(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await citizenEngagementService.getRegionalData(params)
        this.regionalData = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch regional data'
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
      this.overview = null
      this.trends = null
      this.topQuestions = []
      this.regionalData = null
      this.loading = false
      this.error = null
      this.lastUpdated = null
    },
  },
})
