import axiosInstance from '@/core/http/axios'

/**
 * Admin Service
 * Handles admin operations including user management
 */
const adminService = {
  /**
   * Get all users with pagination
   * @param {Object} params - Query parameters (page, limit, search, role, status)
   * @returns {Promise}
   */
  getUsers: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/admin/users', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get user by ID
   * @param {string} userId - User ID
   * @returns {Promise}
   */
  getUserById: async (userId) => {
    try {
      const response = await axiosInstance.get(`/admin/users/${userId}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Create a new user
   * @param {Object} data - User data
   * @returns {Promise}
   */
  createUser: async (data) => {
    try {
      const response = await axiosInstance.post('/admin/users', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Update user
   * @param {string} userId - User ID
   * @param {Object} data - Updated user data
   * @returns {Promise}
   */
  updateUser: async (userId, data) => {
    try {
      const response = await axiosInstance.put(`/admin/users/${userId}`, data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Delete user
   * @param {string} userId - User ID
   * @returns {Promise}
   */
  deleteUser: async (userId) => {
    try {
      const response = await axiosInstance.delete(`/admin/users/${userId}`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Activate user
   * @param {string} userId - User ID
   * @returns {Promise}
   */
  activateUser: async (userId) => {
    try {
      const response = await axiosInstance.patch(`/admin/users/${userId}/activate`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Deactivate user
   * @param {string} userId - User ID
   * @returns {Promise}
   */
  deactivateUser: async (userId) => {
    try {
      const response = await axiosInstance.patch(`/admin/users/${userId}/deactivate`)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Change user role
   * @param {string} userId - User ID
   * @param {string} role - New role
   * @returns {Promise}
   */
  changeUserRole: async (userId, role) => {
    try {
      const response = await axiosInstance.patch(`/admin/users/${userId}/role`, { role })
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default adminService
