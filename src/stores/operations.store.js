import { defineStore } from 'pinia'
import operationsService from '@/services/operations.service'

/**
 * Operations Store
 * Manages operations data (CHWs, tasks, alerts)
 */
export const useOperationsStore = defineStore('operations', {
  state: () => {
    return {
      chws: [],
      tasks: [],
      alerts: [],
      loading: false,
      error: null,
    }
  },

  getters: {
    /**
     * Get CHWs
     */
    getCHWs: (state) => state.chws,

    /**
     * Get tasks
     */
    getTasks: (state) => state.tasks,

    /**
     * Get alerts
     */
    getAlerts: (state) => state.alerts,

    /**
     * Get pending tasks
     */
    getPendingTasks: (state) => state.tasks.filter((task) => task.status === 'pending'),

    /**
     * Get completed tasks
     */
    getCompletedTasks: (state) => state.tasks.filter((task) => task.status === 'completed'),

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
     * Fetch CHWs
     * @param {Object} params - Query parameters
     */
    async fetchCHWs(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await operationsService.getCHWs(params)
        this.chws = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch CHWs'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch tasks
     * @param {Object} params - Query parameters
     */
    async fetchTasks(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await operationsService.getTasks(params)
        this.tasks = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch tasks'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch alerts
     * @param {Object} params - Query parameters
     */
    async fetchAlerts(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await operationsService.getAlerts(params)
        this.alerts = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch alerts'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch all operations data
     * @param {Object} params - Query parameters
     */
    async fetchAllOperationsData(params = {}) {
      this.loading = true
      this.error = null

      try {
        await Promise.all([
          this.fetchCHWs(params),
          this.fetchTasks(params),
          this.fetchAlerts(params),
        ])
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch operations data'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear operations data
     */
    clearOperationsData() {
      this.chws = []
      this.tasks = []
      this.alerts = []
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
