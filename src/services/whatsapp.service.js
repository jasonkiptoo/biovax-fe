import axiosInstance from '@/core/http/axios'

/**
 * WhatsApp Service
 * Handles all WhatsApp analytics and query endpoints
 */
const whatsappService = {
  /**
   * Get WhatsApp analytics
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getAnalytics: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/citizen-engagement/whatsapp/analytics', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Submit a WhatsApp query
   * @param {Object} data - Query data containing question
   * @returns {Promise}
   */
  submitQuery: async (data) => {
    try {
      const response = await axiosInstance.post('/citizen-engagement/whatsapp/query', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get query history
   * @param {Object} params - Query parameters for pagination
   * @returns {Promise}
   */
  getQueryHistory: async (params = {}) => {
    try {
      const response = await axiosInstance.post('/citizen-engagement/whatsapp/queries', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default whatsappService
