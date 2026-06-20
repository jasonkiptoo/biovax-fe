import axios from 'axios'
import { API_BASE_URL, REQUEST_TIMEOUT, HTTP_STATUS, TOKEN_KEYS } from './constants'

/**
 * Request queue for handling concurrent refresh token calls
 */
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })

  isRefreshing = false
  failedQueue = []
}

/**
 * Create axios instance with production configuration
 */
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Request interceptor
 * - Attach access token to all requests
 * - Skip auth endpoints
 */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN)

    // Skip auth endpoints for token injection
    const skipAuthEndpoints = ['/auth/register', '/auth/login', '/auth/refresh']
    const shouldSkipAuth = skipAuthEndpoints.some((endpoint) =>
      config.url?.includes(endpoint)
    )

    if (token && !shouldSkipAuth) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

/**
 * Response interceptor
 * - Handle 401 errors with token refresh
 * - Queue requests during refresh
 * - Retry after token refresh
 * - Logout on refresh failure
 */
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // Skip refresh logic for auth endpoints
    if (originalRequest.url?.includes('/auth/')) {
      return Promise.reject(error)
    }

    // Handle 401 Unauthorized
    if (error.response?.status === HTTP_STATUS.UNAUTHORIZED && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request while refresh is in progress
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return axiosInstance(originalRequest)
          })
          .catch((err) => Promise.reject(err))
      }

      isRefreshing = true
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN)

        if (!refreshToken) {
          throw new Error('No refresh token available')
        }

        // Call refresh endpoint
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        })

        const { accessToken, refreshToken: newRefreshToken } = response.data.data

        // Update tokens
        localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, accessToken)
        if (newRefreshToken) {
          localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, newRefreshToken)
        }

        // Update authorization header
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`
        originalRequest.headers.Authorization = `Bearer ${accessToken}`

        // Process queued requests
        processQueue(null, accessToken)

        // Retry original request
        return axiosInstance(originalRequest)
      } catch (refreshError) {
        // Refresh failed - logout user
        localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN)
        localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN)
        localStorage.removeItem(TOKEN_KEYS.USER)

        // Process queued requests with error
        processQueue(refreshError, null)

        // Dispatch logout event
        window.dispatchEvent(
          new CustomEvent('auth:logout', {
            detail: { reason: 'Token refresh failed' },
          })
        )

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
