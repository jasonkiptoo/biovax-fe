import axiosInstance from '@/core/http/axios'

/**
 * WhatsApp Service
 * Handles WhatsApp analytics, direct queries, history and escalation flows
 */
const whatsappService = {
  /**
   * Get WhatsApp analytics
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getAnalytics: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/whatsapp/analytics', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Submit a direct WhatsApp query
   * @param {Object} data - Query data containing phoneNumber, query and language
   * @returns {Promise}
   */
  submitQuery: async (data = {}) => {
    try {
      const response = await axiosInstance.post('/whatsapp/queries', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get conversation history for a phone number
   * @param {Object} params - Query parameters including phoneNumber and limit
   * @returns {Promise}
   */
  getQueryHistory: async (params = {}) => {
    try {
      const { phoneNumber, ...queryParams } = params || {}

      if (phoneNumber) {
        const response = await axiosInstance.get(`/whatsapp/history/${encodeURIComponent(phoneNumber)}`, {
          params: queryParams,
        })
        return response.data
      }

      const response = await axiosInstance.get('/whatsapp/analytics', { params: queryParams })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Escalate a WhatsApp message to a health worker
   * @param {Object} data - Escalation payload
   * @returns {Promise}
   */
  escalateMessage: async (data = {}) => {
    try {
      const response = await axiosInstance.post('/whatsapp/escalate', data)
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default whatsappService
