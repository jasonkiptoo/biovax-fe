import axiosInstance from '@/core/http/axios'

/**
 * Public Health Service
 * Handles public health data API calls
 */
const publicHealthService = {
  /**
   * Get facilities
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getFacilities: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/public-health/facilities', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get coverage data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getCoverage: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/public-health/coverage', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get vaccines data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getVaccines: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/public-health/vaccines', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get regional data
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getRegional: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/public-health/regional', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default publicHealthService
