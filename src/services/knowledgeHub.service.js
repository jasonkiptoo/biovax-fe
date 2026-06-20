import axiosInstance from '@/core/http/axios'

/**
 * Knowledge Hub Service
 * Handles knowledge hub articles API calls
 */
const knowledgeHubService = {
  /**
   * Get all articles
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getArticles: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/knowledge/articles', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get article by ID
   * @param {string} id - Article ID
   * @returns {Promise}
   */
  getArticleById: async (id) => {
    try {
      const response = await axiosInstance.get(`/knowledge/articles/${id}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Create new article
   * @param {Object} payload - Article data
   * @returns {Promise}
   */
  createArticle: async (payload) => {
    try {
      const response = await axiosInstance.post('/knowledge/articles', payload)
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default knowledgeHubService
