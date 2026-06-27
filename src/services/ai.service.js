import axiosInstance from '@/core/http/axios'

/**
 * AI Service
 * Handles AI classification and misinformation detection API calls
 */
const aiService = {
  /**
   * Get AI classifications
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getClassifications: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/ai/classifications', { params })
      return response.data.items
    } catch (error) {
      throw error
    }
  },

  /**
   * Get misinformation data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getMisinformation: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/ai/misinformation', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Classify content
   * @param {Object} payload - Content to classify
   * @returns {Promise}
   */
  classify: async (payload) => {
    try {
      const response = await axiosInstance.post('/ai/classify', payload)
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default aiService
