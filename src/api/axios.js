import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

/**
 * Base API instance configuration
 * Configured for FinTech subscription platform
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://biovax-be.onrender.com/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Request interceptor - Add token to requests
 */
api.interceptors.request.use(
  (config) => {
    let token = null

    try {
      // Try to get token from store first
      const authStore = useAuthStore()
      token = authStore.accessToken
      
      // Fallback to localStorage if store token is not set
      if (!token) {
        token = localStorage.getItem('accessToken')
      }
    } catch (e) {
      // If store not available, try localStorage directly
      try {
        token = localStorage.getItem('accessToken')
      } catch (storageErr) {
        // localStorage might not be available
      }
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

/**
 * Response interceptor - Handle token expiry
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Only handle 401 for actual authentication failures
    if (error.response?.status === 401) {
      const isAuthEndpoint = 
        error.config?.url?.includes('/access/') || 
        error.config?.url?.includes('/user/register') ||
        error.config?.url?.includes('/user/login')
      
      // Only redirect if it's an auth endpoint (login/register)
      // Protected endpoints stay on current page and let component handle the error
      if (isAuthEndpoint) {
        const authStore = useAuthStore()
        authStore.logout()
        
        try {
          const router = (await import('vue-router')).useRouter?.() || null
          if (router) {
            router.push('/login')
          } else {
            window.location.href = '/login'
          }
        } catch (e) {
          window.location.href = '/login'
        }
      }
    }

    return Promise.reject(error)
  }
)

export default api
