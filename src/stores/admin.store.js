import { defineStore } from 'pinia'
import adminService from '@/services/admin.service'

/**
 * Admin Store
 * Manages admin operations including user management
 */
export const useAdminStore = defineStore('admin', {
  state: () => {
    return {
      users: [],
      selectedUser: null,
      pagination: {
        page: 1,
        limit: 10,
        total: 0,
      },
      loading: false,
      error: null,
      lastUpdated: null,
    }
  },

  getters: {
    /**
     * Get users list
     */
    getUsers: (state) => state.users,

    /**
     * Get selected user
     */
    getSelectedUser: (state) => state.selectedUser,

    /**
     * Get pagination info
     */
    getPagination: (state) => state.pagination,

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
     * Fetch users with pagination
     * @param {Object} params - Query parameters
     */
    async fetchUsers(params = {}) {
      this.loading = true
      this.error = null

      try {
        // Update pagination from params
        if (params.page) this.pagination.page = params.page
        if (params.limit) this.pagination.limit = params.limit

        const response = await adminService.getUsers(params)
        const data = response.data

        // Handle pagination response
        if (data?.items) {
          this.users = data.items
          this.pagination.total = data.total || data.items.length
          this.pagination.page = data.page || params.page || 1
          this.pagination.limit = data.limit || params.limit || 10
        } else if (Array.isArray(data)) {
          this.users = data
          this.pagination.total = data.length
        } else {
          this.users = []
        }

        this.lastUpdated = new Date()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch users'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch user by ID
     * @param {string} userId - User ID
     */
    async fetchUserById(userId) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.getUserById(userId)
        this.selectedUser = response.data
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Create new user
     * @param {Object} data - User data
     */
    async createUser(data) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.createUser(data)
        this.users.unshift(response.data)
        this.pagination.total += 1
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Update user
     * @param {string} userId - User ID
     * @param {Object} data - Updated user data
     */
    async updateUser(userId, data) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.updateUser(userId, data)
        
        // Update user in list
        const index = this.users.findIndex((u) => u.id === userId)
        if (index !== -1) {
          this.users[index] = response.data
        }

        // Update selected user if it matches
        if (this.selectedUser?.id === userId) {
          this.selectedUser = response.data
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to update user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Delete user
     * @param {string} userId - User ID
     */
    async deleteUser(userId) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.deleteUser(userId)
        
        // Remove from list
        this.users = this.users.filter((u) => u.id !== userId)
        this.pagination.total -= 1

        // Clear selected if deleted
        if (this.selectedUser?.id === userId) {
          this.selectedUser = null
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to delete user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Activate user
     * @param {string} userId - User ID
     */
    async activateUser(userId) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.activateUser(userId)
        
        // Update user in list
        const index = this.users.findIndex((u) => u.id === userId)
        if (index !== -1) {
          this.users[index].status = 'active'
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to activate user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Deactivate user
     * @param {string} userId - User ID
     */
    async deactivateUser(userId) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.deactivateUser(userId)
        
        // Update user in list
        const index = this.users.findIndex((u) => u.id === userId)
        if (index !== -1) {
          this.users[index].status = 'inactive'
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to deactivate user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Change user role
     * @param {string} userId - User ID
     * @param {string} role - New role
     */
    async changeUserRole(userId, role) {
      this.loading = true
      this.error = null

      try {
        const response = await adminService.changeUserRole(userId, role)
        
        // Update user in list
        const index = this.users.findIndex((u) => u.id === userId)
        if (index !== -1) {
          this.users[index].role = role
        }

        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to change user role'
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
      this.users = []
      this.selectedUser = null
      this.pagination = {
        page: 1,
        limit: 10,
        total: 0,
      }
      this.loading = false
      this.error = null
      this.lastUpdated = null
    },
  },
})
