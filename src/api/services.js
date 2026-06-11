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
  return axios.get('https://mawingu.cbaloop.com/cba/api/v1/service/services', {
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

export default {
  getServices,
}
