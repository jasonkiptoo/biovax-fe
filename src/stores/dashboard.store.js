import { defineStore } from 'pinia'
import dashboardService from '@/services/dashboard.service'

/**
 * Dashboard Store
 * Manages dashboard metrics, charts, and regional data
 */
export const useDashboardStore = defineStore('dashboard', {
  state: () => {
    return {
      metrics: null,
      charts: null,
      regional: null,
      activitySummary: null,
      loading: false,
      error: null,
      lastUpdated: null,
    }
  },

  getters: {
    /**
     * Get metrics
     */
    getDashboardMetrics: (state) => state.metrics,

    /**
     * Get charts data
     */
    getDashboardCharts: (state) => state.charts,

    /**
     * Get regional data
     */
    getRegionalData: (state) => state.regional,

    /**
     * Get activity summary
     */
    getActivitySummary: (state) => state.activitySummary,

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
     * Fetch dashboard metrics
     * @param {Object} params - Query parameters
     */
    async fetchMetrics(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await dashboardService.getMetrics(params)
        this.metrics = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch metrics'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch dashboard charts
     * @param {Object} params - Query parameters
     */
    async fetchCharts(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await dashboardService.getCharts(params)
        this.charts = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch charts'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch regional data
     * @param {Object} params - Query parameters
     */
    async fetchRegional(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await dashboardService.getRegional(params)
        this.regional = response.data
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
     * Fetch activity summary
     * @param {Object} params - Query parameters
     */
    async fetchActivitySummary(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await dashboardService.getActivitySummary(params)
        this.activitySummary = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch activity summary'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch all dashboard data
     * @param {Object} params - Query parameters
     */
    async fetchAllDashboardData(params = {}) {
      this.loading = true
      this.error = null

      try {
        await Promise.all([
          this.fetchMetrics(params),
          this.fetchCharts(params),
          this.fetchRegional(params),
          this.fetchActivitySummary(params),
        ])
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch dashboard data'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Refresh dashboard data
     * @param {Object} params - Query parameters
     */
    async refreshDashboard(params = {}) {
      return this.fetchAllDashboardData(params)
    },

    /**
     * Clear dashboard data
     */
    clearDashboard() {
      this.metrics = null
      this.charts = null
      this.regional = null
      this.activitySummary = null
      this.error = null
      this.lastUpdated = null
    },

    /**
     * Set error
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
