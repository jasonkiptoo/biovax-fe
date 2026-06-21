import { defineStore } from 'pinia'
import aiService from '@/services/ai.service'

/**
 * AI Store
 * Manages AI classifications and misinformation data
 */
export const useAIStore = defineStore('ai', {
  state: () => {
    return {
      classifications: [],
      misinformation: [],
      classificationResult: null,
      loading: false,
      error: null,
    }
  },

  getters: {
    /**
     * Get classifications
     */
    getClassifications: (state) => state.classifications,

    /**
     * Get misinformation data
     */
    getMisinformation: (state) => state.misinformation,

    /**
     * Get classification result
     */
    getClassificationResult: (state) => state.classificationResult,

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
     * Fetch classifications
     * @param {Object} params - Query parameters
     */
    async fetchClassifications(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await aiService.getClassifications(params)
        this.classifications = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch classifications'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch misinformation data
     * @param {Object} params - Query parameters
     */
    async fetchMisinformation(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await aiService.getMisinformation(params)
        this.misinformation = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch misinformation data'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Classify content
     * @param {Object} payload - Content to classify
     */
    async classifyContent(payload) {
      this.loading = true
      this.error = null

      try {
        const response = await aiService.classify(payload)
        this.classificationResult = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to classify content'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear AI data
     */
    clearAIData() {
      this.classifications = []
      this.misinformation = []
      this.classificationResult = null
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
