import axiosInstance from '@/core/http/axios'

/**
 * Authentication Service
 * Handles all authentication-related API calls
 */
const authService = {
  /**
   * Register new user
   * @param {Object} payload - User registration data
   * @returns {Promise}
   */
  register: async (payload) => {
    try {
      const response = await axiosInstance.post('/auth/register', payload)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Login user
   * @param {string} email
   * @param {string} password
   * @returns {Promise}
   */
  login: async (email, password) => {
    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password,
      })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Refresh access token
   * @param {string} refreshToken
   * @returns {Promise}
   */
  refresh: async (refreshToken) => {
    try {
      const response = await axiosInstance.post('/auth/refresh', {
        refreshToken,
      })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Logout user
   * @returns {Promise}
   */
  logout: async () => {
    try {
      const response = await axiosInstance.post('/auth/logout')
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get current user profile
   * @returns {Promise}
   */
  getProfile: async () => {
    try {
      const response = await axiosInstance.get('/auth/profile')
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default authService
