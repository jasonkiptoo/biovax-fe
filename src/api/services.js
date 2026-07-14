import axios from 'axios'

/**
 * Services API endpoints
 * Note: The /service/services endpoint works without authentication
 */

/**
 * Get all available services
 * Uses plain axios (no auth header) since the endpoint doesn't require it
 * @returns {Promise} List of services
 */
export const getServices = () => {
  const apiUrl = import.meta.env.VITE_API_URL || 'https://biovax-be.onrender.com/api/v1'
  return axios.get(`${apiUrl}/service/services`, {
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

export default {
  getServices,
}
