import { defineStore } from 'pinia'
import publicHealthService from '@/services/publicHealth.service'

/**
 * Public Health Store
 * Manages public health data
 */
export const usePublicHealthStore = defineStore('publicHealth', {
  state: () => {
    return {
      facilities: [],
      coverage: [],
      vaccines: [],
      regional: null,
      loading: false,
      error: null,
    }
  },

  getters: {
    /**
     * Get facilities
     */
    getFacilities: (state) => state.facilities,

    /**
     * Get coverage data
     */
    getCoverage: (state) => state.coverage,

    /**
     * Get vaccines
     */
    getVaccines: (state) => state.vaccines,

    /**
     * Get regional data
     */
    getRegional: (state) => state.regional,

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
     * Fetch facilities
     * @param {Object} params - Query parameters
     */
    async fetchFacilities(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await publicHealthService.getFacilities(params)
        this.facilities = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch facilities'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch coverage data
     * @param {Object} params - Query parameters
     */
    async fetchCoverage(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await publicHealthService.getCoverage(params)
        this.coverage = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch coverage'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch vaccines
     * @param {Object} params - Query parameters
     */
    async fetchVaccines(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await publicHealthService.getVaccines(params)
        this.vaccines = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch vaccines'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch regional data
     * @param {Object} params - Query parameters
     */
    async fetchRegional(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await publicHealthService.getRegional(params)
        this.regional = response.data.items
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch regional data'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear public health data
     */
    clearPublicHealthData() {
      this.facilities = []
      this.coverage = null
      this.vaccines = []
      this.regional = null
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
