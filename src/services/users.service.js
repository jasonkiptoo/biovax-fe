import axiosInstance from '@/core/http/axios'

/**
 * Users Service
 * Handles user management API calls
 */
const usersService = {
  /**
   * Get all users with pagination
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Items per page
   * @returns {Promise}
   */
  getUsers: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/users', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get user by ID
   * @param {string} id - User ID
   * @returns {Promise}
   */
  getUserById: async (id) => {
    try {
      const response = await axiosInstance.get(`/users/${id}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Create new user
   * @param {Object} payload - User data
   * @returns {Promise}
   */
  createUser: async (payload) => {
    try {
      const response = await axiosInstance.post('/users', payload)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Update user
   * @param {string} id - User ID
   * @param {Object} payload - Update data
   * @returns {Promise}
   */
  updateUser: async (id, payload) => {
    try {
      const response = await axiosInstance.put(`/users/${id}`, payload)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Delete user
   * @param {string} id - User ID
   * @returns {Promise}
   */
  deleteUser: async (id) => {
    try {
      const response = await axiosInstance.delete(`/users/${id}`)
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default usersService
