import axiosInstance from '@/core/http/axios'

/**
 * Profile Service
 * Handles user profile operations
 */
const profileService = {
  /**
   * Get user profile
   * @returns {Promise}
   */
  getProfile: async () => {
    try {
      const response = await axiosInstance.get('/profile')
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Update user profile
   * @param {Object} data - Profile data
   * @returns {Promise}
   */
  updateProfile: async (data) => {
    try {
      const response = await axiosInstance.put('/profile', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Change password
   * @param {Object} data - Password change data (currentPassword, newPassword, confirmPassword)
   * @returns {Promise}
   */
  changePassword: async (data) => {
    try {
      const response = await axiosInstance.put('/profile/password', data)
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default profileService
