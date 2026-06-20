import { defineStore } from 'pinia'
import alertsService from '@/services/alerts.service'

/**
 * Alerts Store
 * Manages alerts state and operations
 */
export const useAlertsStore = defineStore('alerts', {
  state: () => {
    return {
      alerts: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        limit: 10,
        total: 0,
      },
      filters: {
        severity: null,
      },
      loading: false,
      error: null,
    }
  },

  getters: {
    /**
     * Get all alerts
     */
    getAllAlerts: (state) => state.alerts,

    /**
     * Get high severity alerts
     */
    getHighSeverityAlerts: (state) =>
      state.alerts.filter((alert) => alert.severity === 'high'),

    /**
     * Get alerts by severity
     */
    getAlertsBySeverity: (state) => (severity) =>
      state.alerts.filter((alert) => alert.severity === severity),

    /**
     * Get pagination info
     */
    getPagination: (state) => state.pagination,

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
     * Fetch alerts with pagination and filters
     * @param {Object} params - Query parameters
     */
    async fetchAlerts(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await alertsService.getAlerts({
          page: this.pagination.currentPage,
          limit: this.pagination.limit,
          severity: this.filters.severity,
          ...params,
        })

        this.alerts = response.data.items || response.data
        this.pagination = response.pagination || {
          currentPage: 1,
          totalPages: 1,
          limit: 10,
          total: this.alerts.length,
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch alerts'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Dismiss an alert
     * @param {string} id - Alert ID
     */
    async dismissAlert(id) {
      this.loading = true
      this.error = null

      try {
        const response = await alertsService.dismissAlert(id)
        // Remove dismissed alert from list
        this.alerts = this.alerts.filter((alert) => alert.id !== id)
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to dismiss alert'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Set severity filter
     * @param {string} severity
     */
    setSeverityFilter(severity) {
      this.filters.severity = severity
    },

    /**
     * Set current page
     * @param {number} page
     */
    setCurrentPage(page) {
      this.pagination.currentPage = page
    },

    /**
     * Set items per page
     * @param {number} limit
     */
    setLimit(limit) {
      this.pagination.limit = limit
      this.pagination.currentPage = 1
    },

    /**
     * Clear alerts
     */
    clearAlerts() {
      this.alerts = []
      this.pagination = {
        currentPage: 1,
        totalPages: 1,
        limit: 10,
        total: 0,
      }
      this.error = null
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
