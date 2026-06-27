import axiosInstance from '@/core/http/axios'

/**
 * SMS Service
 * Handles all SMS analytics and query endpoints
 */
const smsService = {
  /**
   * Get SMS analytics
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getAnalytics: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/sms/analytics', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Submit a SMS query
   * @param {Object} data - Query data containing keyword
   * @returns {Promise}
   */
  submitQuery: async (data) => {
    try {
      const response = await axiosInstance.post('/sms/query', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Send SMS
   * @param {Object} data - SMS data
   * @returns {Promise}
   */
  sendSMS: async (data) => {
    try {
      const response = await axiosInstance.post('/sms/send', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get SMS history
   * @param {Object} params - Query parameters for pagination
   * @returns {Promise}
   */
  getSMSHistory: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/sms/messages', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default smsService
