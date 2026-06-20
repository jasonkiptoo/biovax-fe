import axiosInstance from '@/core/http/axios'

/**
 * Research Service
 * Handles research projects and publications API calls
 */
const researchService = {
  /**
   * Get research projects
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getProjects: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/research/projects', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get research publications
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getPublications: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/research/publications', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default researchService
