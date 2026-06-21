import { defineStore } from 'pinia'
import knowledgeHubService from '@/services/knowledgeHub.service'

/**
 * Knowledge Hub Store
 * Manages knowledge hub articles
 */
export const useKnowledgeHubStore = defineStore('knowledgeHub', {
  state: () => {
    return {
      articles: [],
      currentArticle: null,
      loading: false,
      error: null,
    }
  },

  getters: {
    /**
     * Get all articles
     */
    getAllArticles: (state) => state.articles,

    /**
     * Get current article
     */
    getCurrentArticle: (state) => state.currentArticle,

    /**
     * Check if loading
     */
    isLoading: (state) => state.loading,

    /**
     * Get error message
     */
    errorMessage: (state) => state.error,
  },

  actions: {
    /**
     * Fetch articles
     * @param {Object} params - Query parameters
     */
    async fetchArticles(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await knowledgeHubService.getArticles(params)
        this.articles = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch articles'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch article by ID
     * @param {string} id - Article ID
     */
    async fetchArticle(id) {
      this.loading = true
      this.error = null

      try {
        const response = await knowledgeHubService.getArticleById(id)
        this.currentArticle = response.data
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch article'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Create article
     * @param {Object} payload - Article data
     */
    async createArticle(payload) {
      this.loading = true
      this.error = null

      try {
        const response = await knowledgeHubService.createArticle(payload)
        this.articles.push(response.data)
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create article'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear knowledge hub data
     */
    clearKnowledgeHubData() {
      this.articles = []
      this.currentArticle = null
      this.error = null
    },

    /**
     * Set error
     * @param {string} message
     */
    setError(message) {
      this.error = message
    },

    /**
     * Clear error
     */
    clearError() {
      this.error = null
    },
  },
})
