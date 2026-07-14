import axios from 'axios'

/**
 * Subscriptions API endpoints
 * Note: These endpoints do not require authentication
 */

/**
 * Subscribe to a service
 * @param {Object} data - Subscription data
 * @returns {Promise} Subscription response
 */
export const subscribeToService = (data) => {
  const apiUrl = import.meta.env.VITE_API_URL || 'https://biovax-be.onrender.com/api/v1'
  return axios.post(`${apiUrl}/subscription/subscribe`, data, {
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

/**
 * Get user subscriptions
 * @param {string} subscriberEmail - User email
 * @returns {Promise} List of user subscriptions
 */
export const getUserSubscriptions = (subscriberEmail) => {
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'
  return axios.get(`${apiUrl}/subscription/subscriptions/${subscriberEmail}`, {
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
    // Accept 400 response since API returns data even with 400 status
    validateStatus: (status) => status < 500,
  })
}

export default {
  subscribeToService,
  getUserSubscriptions,
}
