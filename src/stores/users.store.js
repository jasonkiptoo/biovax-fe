import { defineStore } from 'pinia'
import usersService from '@/services/users.service'

/**
 * Users Store
 * Manages users list, pagination, and operations
 */
export const useUsersStore = defineStore('users', {
  state: () => {
    return {
      users: [],
      currentUser: null,
      pagination: {
        currentPage: 1,
        totalPages: 1,
        limit: 10,
        total: 0,
      },
      filters: {
        search: '',
        status: null,
      },
      loading: false,
      error: null,
    }
  },

  getters: {
    getAllUsers: (state) => state.users,

    getUserCount: (state) => state.users.length,

    getPaginationInfo: (state) => state.pagination,

    isLoading: (state) => state.loading,

    errorMessage: (state) => state.error,

    getCurrentUser: (state) => state.currentUser,
  },

  actions: {
    /**
     * Fetch users list with pagination
     */
    async fetchUsers(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await usersService.getUsers({
          page: this.pagination.currentPage,
          limit: this.pagination.limit,
          ...params,
        })

        this.users = response.data || []
        if (response.pagination) {
          this.pagination = response.pagination
        }
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch users'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Get user by ID
     */
    async getUserById(userId) {
      this.loading = true
      this.error = null

      try {
        const response = await usersService.getUserById(userId)
        this.currentUser = response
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
     */
    async createUser(userData) {
      this.loading = true
      this.error = null

      try {
        const response = await usersService.createUser(userData)
        this.users.unshift(response)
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
     */
    async updateUser(userId, userData) {
      this.loading = true
      this.error = null

      try {
        const response = await usersService.updateUser(userId, userData)
        const index = this.users.findIndex((u) => u.id === userId)
        if (index > -1) {
          this.users[index] = response
        }
        if (this.currentUser?.id === userId) {
          this.currentUser = response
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
     */
    async deleteUser(userId) {
      this.loading = true
      this.error = null

      try {
        await usersService.deleteUser(userId)
        this.users = this.users.filter((u) => u.id !== userId)
        return true
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to delete user'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Set pagination
     */
    setCurrentPage(page) {
      this.pagination.currentPage = page
    },

    /**
     * Set limit
     */
    setLimit(limit) {
      this.pagination.limit = limit
    },

    /**
     * Set search filter
     */
    setSearchFilter(search) {
      this.filters.search = search
      this.pagination.currentPage = 1
    },

    /**
     * Clear error
     */
    clearError() {
      this.error = null
    },
  },
})
