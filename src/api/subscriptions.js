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
  return axios.post('https://mawingu.cbaloop.com/cba/api/v1/subscription/subscribe', data, {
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
  return axios.get(`https://mawingu.cbaloop.com/cba/api/v1/subscription/subscriptions/${subscriberEmail}`, {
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
