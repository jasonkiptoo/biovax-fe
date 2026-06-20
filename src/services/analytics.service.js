import axiosInstance from '@/core/http/axios'

/**
 * Analytics Service
 * Handles data export and analytics API calls
 */
const analyticsService = {
  /**
   * Export dashboard data
   * @param {string} format - Export format (pdf, csv, xlsx)
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  exportDashboard: async (format = 'pdf', params = {}) => {
    try {
      const response = await axiosInstance.get(`/analytics/export`, {
        params: { format, ...params },
        responseType: 'blob',
      })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get user queries
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getUserQueries: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/analytics/queries', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get misinformation data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getMisinformationData: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/analytics/misinformation', {
        params,
      })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default analyticsService
