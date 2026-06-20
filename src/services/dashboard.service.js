import axiosInstance from '@/core/http/axios'

/**
 * Dashboard Service
 * Handles all dashboard-related API calls
 */
const dashboardService = {
  /**
   * Get dashboard metrics
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getMetrics: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/dashboard/metrics', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get dashboard charts data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getCharts: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/dashboard/charts', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get regional data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getRegional: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/dashboard/regional', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get activity summary
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getActivitySummary: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/dashboard/activity-summary', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default dashboardService
