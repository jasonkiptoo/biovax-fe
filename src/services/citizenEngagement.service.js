import axiosInstance from '@/core/http/axios'

/**
 * Citizen Engagement Service
 * Handles citizen engagement overview and analytics
 */
const citizenEngagementService = {
  /**
   * Get citizen engagement overview
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getOverview: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/citizen-engagement/overview', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get engagement trend data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getTrends: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/citizen-engagement/trends', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get top questions/topics
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getTopQuestions: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/citizen-engagement/top-questions', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get regional engagement data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getRegionalData: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/citizen-engagement/regional', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default citizenEngagementService
