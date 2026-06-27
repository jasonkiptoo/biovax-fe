import { defineStore } from 'pinia'
import profileService from '@/services/profile.service'

/**
 * Profile Store
 * Manages user profile data
 */
export const useProfileStore = defineStore('profile', {
  state: () => {
    return {
      profile: null,
      loading: false,
      error: null,
      lastUpdated: null,
    }
  },

  getters: {
    /**
     * Get profile data
     */
    getProfile: (state) => state.profile,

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
     * Fetch user profile
     */
    async fetchProfile() {
      this.loading = true
      this.error = null

      try {
        const response = await profileService.getProfile()
        this.profile = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch profile'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Update profile
     * @param {Object} data - Profile data
     */
    async updateProfile(data) {
      this.loading = true
      this.error = null

      try {
        const response = await profileService.updateProfile(data)
        this.profile = response.data
        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to update profile'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Change password
     * @param {Object} data - Password change data
     */
    async changePassword(data) {
      this.loading = true
      this.error = null

      try {
        const response = await profileService.changePassword(data)
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to change password'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear error message
     */
    clearError() {
      this.error = null
    },

    /**
     * Reset store
     */
    reset() {
      this.profile = null
      this.loading = false
      this.error = null
      this.lastUpdated = null
    },
  },
})
