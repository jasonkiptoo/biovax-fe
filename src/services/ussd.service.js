import axiosInstance from '@/core/http/axios'

/**
 * USSD Service
 * Handles all USSD analytics endpoints
 */
const ussdService = {
  /**
   * Get USSD analytics
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getAnalytics: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/ussd/analytics', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get USSD session details
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getSessions: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/ussd/sessions', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get USSD flow menu structure
   * @returns {Promise}
   */
  getFlowMenu: async () => {
    try {
      const response = await axiosInstance.get('/ussd/menu')
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default ussdService
