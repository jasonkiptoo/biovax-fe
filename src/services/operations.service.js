import axiosInstance from '@/core/http/axios'

/**
 * Operations Service
 * Handles operations management API calls
 */
const operationsService = {
  /**
   * Get CHWs (Community Health Workers)
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getCHWs: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/operations/chws', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get tasks
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getTasks: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/operations/tasks', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get alerts
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getAlerts: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/operations/alerts', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default operationsService
