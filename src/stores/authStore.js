import { defineStore } from 'pinia'
import * as authApi from '../api/auth'
import { getStorageItem, setStorageItem, removeStorageItem } from '../utils/storage'

/**
 * Authentication Store
 * Manages user authentication state and login/logout actions
 */
export const useAuthStore = defineStore('auth', {
  state: () => {
    // Try to restore from localStorage on initialization
    let initialToken = null
    let initialUser = null
    let initialAuth = false

    try {
      initialToken = getStorageItem('accessToken')
      const userStr = getStorageItem('user')
      if (userStr) {
        initialUser = JSON.parse(userStr)
        initialAuth = !!initialToken
      }
    } catch (e) {
      // Ignore localStorage errors
    }

    return {
      user: initialUser,
      accessToken: initialToken,
      loading: false,
      error: null,
      isAuthenticated: initialAuth,
    }
  },

  getters: {
    /**
     * Check if user is authenticated
     */
    isLoggedIn: (state) => state.isAuthenticated && !!state.accessToken,

    /**
     * Get current user
     */
    getCurrentUser: (state) => state.user,

    /**
     * Get current loading state
     */
    isLoading: (state) => state.loading,

    /**
     * Get current error
     */
    getError: (state) => state.error,
  },

  actions: {
    /**
     * Login user with email and password
     */
    async login(credentials) {
      this.loading = true
      this.error = null

      try {
        const response = await authApi.loginUser(credentials)
        
        // Extract data from response - API returns { data: {...}, message: "..." }
        const userData = response.data?.data || response.data
        
        // Extract token from response
        const token = userData.token || userData.accessToken
        
        if (!token) {
          throw new Error('No token received from server')
        }

        // Store the user data (excluding token)
        const userObject = {
          id: userData.id,
          name: userData.fullName || userData.name,
          email: userData.email,
          phone: userData.msisdn || userData.phoneNumber,
        }

        // Update state
        this.accessToken = token
        this.user = userObject
        this.isAuthenticated = true

        // Store token and user in localStorage
        setStorageItem('accessToken', token)
        setStorageItem('user', JSON.stringify(userObject))

        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Login failed'
        this.isAuthenticated = false
        this.accessToken = null
        this.user = null
        throw err
      } finally {
        this.loading = false
      }
    },

    /**
     * Register new user
     */
    async register(userData) {
      this.loading = true
      this.error = null

      try {
        const response = await authApi.registerUser(userData)
        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Registration failed'
        throw err
      } finally {
        this.loading = false
      }
    },

    /**
     * Logout user
     */
    logout() {
      this.user = null
      this.accessToken = null
      this.isAuthenticated = false
      this.error = null

      // Remove from localStorage
      removeStorageItem('accessToken')
      removeStorageItem('user')
    },

    /**
     * Restore session from localStorage
     */
    restoreSession() {
      const token = getStorageItem('accessToken')
      const user = getStorageItem('user')

      if (token && user) {
        this.accessToken = token
        this.user = JSON.parse(user)
        this.isAuthenticated = true
      }
    },

    /**
     * Clear error message
     */
    clearError() {
      this.error = null
    },
  },
})
