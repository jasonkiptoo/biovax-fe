import axiosInstance from '@/core/http/axios'

/**
 * Training Service
 * Handles training and certification API calls
 */
const trainingService = {
  /**
   * Get training courses
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getCourses: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/training/courses', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Enroll in course
   * @param {Object} payload - Enrollment data
   * @returns {Promise}
   */
  enroll: async (payload) => {
    try {
      const response = await axiosInstance.post('/training/enroll', payload)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get certificates
   * @param {Object} params - Query parameters
   * @returns {Promise}
   */
  getCertificates: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/training/certificates', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default trainingService
