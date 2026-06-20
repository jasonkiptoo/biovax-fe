import axiosInstance from '@/core/http/axios'

/**
 * Alerts Service
 * Handles alert management API calls
 */
const alertsService = {
  /**
   * Get alerts with pagination and filtering
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Items per page
   * @param {string} params.severity - Filter by severity
   * @returns {Promise}
   */
  getAlerts: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/alerts', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Dismiss alert
   * @param {string} id - Alert ID
   * @returns {Promise}
   */
  dismissAlert: async (id) => {
    try {
      const response = await axiosInstance.post(`/alerts/${id}/dismiss`)
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default alertsService
